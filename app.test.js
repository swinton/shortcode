import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn, execFile} from 'node:child_process'
import {once} from 'node:events'
import {promisify} from 'node:util'
import {setTimeout as sleep} from 'node:timers/promises'
import {pool} from './db.js'

test('allocation survives depletion and restarts', {timeout:30000}, async t => {
  const schema = 'test_' + process.pid
  const env = {...process.env, PGOPTIONS:'-c search_path='+schema, PORT:'0', LAB_TOKEN:''}
  const run = (...args) => promisify(execFile)(process.execPath,args,{env})
  const children = new Set()
  function start(script) {
    const child = spawn(process.execPath,[script],{env,stdio:['ignore','pipe','inherit']})
    children.add(child)
    child.once('exit',()=>children.delete(child))
    return child
  }
  async function stop(child) {
    const done = once(child,'exit')
    child.kill()
    assert.equal((await done)[0],0)
  }
  await pool.query('CREATE SCHEMA '+schema)
  t.after(async () => {
    await Promise.all([...children].map(stop))
    await pool.query('DROP SCHEMA '+schema+' CASCADE')
    await pool.end()
  })
  await run('migrate.js')
  await run('migrate.js')
  await run('worker.js','--bootstrap')
  let web, url
  async function listen() {
    web = start('web.js')
    url = 'http://127.0.0.1:'+String((await once(web.stdout,'data'))[0]).trim().split(' ').pop()
  }
  await listen()
  const post = (name='demo') => fetch(url+'/namespaces/'+name+'/codes',{method:'POST'})
  const counts = async () => (await (await fetch(url+'/namespaces')).json())[0]
  assert.equal((await fetch(url+'/healthz')).status,200)
  assert.equal((await post('missing')).status,404)
  const seen = new Set()
  async function allocate() {
    const response = await post()
    assert.equal(response.status,201)
    const {namespace,code} = await response.json()
    assert.equal(namespace,'demo')
    assert.match(code,/^[\w-]{11}$/)
    assert(!seen.has(code))
    seen.add(code)
  }
  for (let i=0;i<25;i++) await Promise.all(Array.from({length:20},allocate))
  assert.equal((await post()).status,503)
  await run('cron.js')
  await run('cron.js')
  await stop(web)
  await listen()
  assert.equal((await counts()).available,0)
  const status = async () => (await (await fetch(url+'/status')).json()).observations
  assert((await status()).cron.observed_at)
  assert.equal((await status()).worker,undefined)
  const worker = start('worker.js')
  for (let i=0;i<50 && !(await counts()).available;i++) await sleep(100)
  await stop(worker)
  assert((await status()).worker.observed_at)
  await run('worker.js','--bootstrap')
  await allocate()
  const n = await counts()
  assert.equal(n.available,499)
  assert.equal(n.issued,501)
})
