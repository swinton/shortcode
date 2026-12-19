import { setTimeout as sleep } from 'node:timers/promises'
import { run, transaction, observe, logError } from './db.js'

await run(async stopping => {
  for (let attempt = 0; !stopping(); attempt++) {
    try {
      const result = await transaction(async db => {
        const requested = await db.query(`
          UPDATE namespaces n SET requested=true WHERE NOT requested
          AND (SELECT count(*) FROM codes WHERE namespace_id=n.id AND issued_at IS NULL) < low`)
        await observe(db, 'cron')
        return requested
      })
      console.log('Requested', result.rowCount)
      return
    } catch (e) {
      if (attempt >= 8) throw e
      logError(e)
      await sleep(3000)
    }
  }
})
