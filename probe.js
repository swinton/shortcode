import {setTimeout as sleep} from 'node:timers/promises'

const {BASE_URL, LAB_TOKEN, NS='demo'} = process.env
const smoke = process.argv[2] === 'smoke'
const rate = Number(process.env.RATE ?? (smoke ? 3 : 0.5))
const concurrency = Number(process.env.CONCURRENCY ?? 1)
const seconds = Number(process.env.SECONDS_TO_RUN ?? 300)
const timeout = Number(process.env.TIMEOUT_MS ?? 5000)
const seen = new Set(), times = []
const now = () => new Date().toISOString()
const report = data => console.log(JSON.stringify({at:now(), ...data}))
const totals = {attempts:0, successes:0, errors:0, duplicates:0, timeouts:0, serverErrors:0}
let config

async function request(path, post=false) {
  const headers = post && LAB_TOKEN ? {Authorization:'Bearer '+LAB_TOKEN} : {}
  const response = await fetch(BASE_URL+path, {
    method:post?'POST':'GET', headers, signal:AbortSignal.timeout(timeout), redirect:'error'
  })
  if (response.status >= 500) totals.serverErrors++
  if (response.status !== (post ? 201 : 200)) throw Error(path+' HTTP '+response.status)
  try { return await response.json() }
  catch (e) { if (e.name === 'TimeoutError') throw e; throw Error('Invalid JSON') }
}

function failure(e) {
  totals.errors++
  if (e.name === 'TimeoutError') totals.timeouts++
  report({failure:e.message})
}

async function allocate() {
  const attempt = ++totals.attempts
  const start = performance.now()
  try {
    const {namespace,code} = await request('/namespaces/'+encodeURIComponent(NS)+'/codes',true)
    if (namespace !== NS || typeof code !== 'string' || code.length !== config.size ||
        ![...code].every(c => config.alphabet.includes(c))) throw Error('Invalid allocation')
    if (seen.has(code)) {
      totals.duplicates++
      throw Error('Duplicate code')
    }
    seen.add(code)
    totals.successes++
  } catch (e) { failure(e) }
  finally {
    const ms = Math.round(performance.now()-start)
    times.push(ms)
    report({attempt,ms})
  }
}

async function status() {
  const data = await request('/status')
  report({status:data})
  return data
}

async function run() {
  if (!(await request('/healthz')).ok) throw Error('Unhealthy')
  config = (await request('/namespaces')).find(n => n.name === NS)
  if (!config) throw Error('Namespace missing')
  await status()
  if (smoke && config.available < config.low) throw Error('Wait for pending refill before smoke')
  const pending = new Set()
  const checks = []
  let nextObservation = Date.now()+30000
  const end = Date.now()+(smoke ? 600 : seconds)*1000
  const target = Math.max(1,config.available-config.low+1)
  while (Date.now() < end && (!smoke || (totals.attempts < target && !totals.errors))) {
    if (pending.size >= concurrency) await Promise.race(pending)
    if (Date.now() >= end) break
    if (!smoke && Date.now() >= nextObservation) {
      checks.push(status().catch(failure))
      nextObservation = Date.now()+30000
    }
    const task = allocate().finally(()=>pending.delete(task))
    pending.add(task)
    await sleep(Math.min(1000/rate,Math.max(0,end-Date.now())))
  }
  await Promise.all([...pending,...checks])
  if (totals.errors) return
  if (!totals.successes) throw Error('No successful allocations')
  if (!smoke) return status()
  if (totals.successes !== target) throw Error('Incomplete smoke allocations')
  const deadline = Date.now()+140000
  while (Date.now()<deadline) {
    const {observations,namespaces} = await status()
    const n = namespaces.find(n => n.name === NS)
    const fresh = (key,limit) => {
      const age = Date.now()-Date.parse(observations[key]?.observed_at)
      return age >= -5000 && age < limit
    }
    if (n.available === config.high && n.issued === config.issued+target &&
        fresh('worker',15000) && fresh('cron',90000)) return
    await sleep(5000)
  }
  throw Error('Insufficient evidence of refill, fresh worker and successful cron')
}

try {
  if (!BASE_URL || !/^https?:$/.test(new URL(BASE_URL).protocol) ||
      new URL(BASE_URL).origin !== BASE_URL || !['smoke','traffic'].includes(process.argv[2]) ||
      !(rate>=0.01 && rate<=5 && seconds>0 && seconds<=86400) ||
      !Number.isInteger(concurrency) || concurrency<1 || concurrency>10 ||
      !Number.isInteger(timeout) || timeout<1 || timeout>60000) throw Error()
} catch {
  report({result:'RUNNER_ERROR',error:'Check mode, explicit BASE_URL origin and numeric options'})
  process.exit(2)
}
report({BASE_URL,NS,rate,concurrency,timeout,seconds})
try { await run() } catch (e) { failure(e) }
times.sort((a,b)=>a-b)
const percentile = p => times[Math.ceil(times.length*p)-1] ?? null
report({...totals,p50ms:percentile(.5),p95ms:percentile(.95),p99ms:percentile(.99),
  result:totals.errors?'FAIL':'PASS'})
process.exitCode = totals.errors ? 1 : 0
