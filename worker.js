import { randomInt } from 'node:crypto'
import { setTimeout as sleep } from 'node:timers/promises'
import { run, transaction, observe, logError } from './db.js'

async function refill(db) {
  const {rows: [n]} = await db.query(`
    SELECT * FROM namespaces WHERE requested ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED`)
  if (!n) return false
  const {rows: [pool]} = await db.query(
    'SELECT count(*) FROM codes WHERE namespace_id=$1 AND issued_at IS NULL', [n.id])
  let remaining = n.high - Number(pool.count)
  for (let attempt = 0; remaining > 0 && attempt < 5; attempt++) {
    const codes = Array.from({length: remaining}, () => {
      let code = ''
      for (let i = 0; i < n.size; i++) code += n.alphabet[randomInt(n.alphabet.length)]
      return code
    })
    const result = await db.query(`
      INSERT INTO codes(namespace_id,code) SELECT $1,unnest($2::text[])
      ON CONFLICT DO NOTHING`, [n.id, codes])
    remaining -= result.rowCount
  }
  if (remaining > 0) throw Error('Collision limit')
  await db.query('UPDATE namespaces SET requested=false WHERE id=$1', [n.id])
  return n.name
}

await run(async stopping => {
  const once = process.argv.includes('--bootstrap')
  while (!stopping()) {
    try {
      const name = await transaction(async db => {
        const filled = await refill(db)
        if (!once) await observe(db, 'worker')
        return filled
      })
      if (name) console.log('Replenished', name)
      else if (once) return
      else await sleep(2000)
    } catch (e) {
      if (once) throw e
      logError(e)
      await sleep(3000)
    }
  }
})
