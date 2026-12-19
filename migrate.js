import { readdir, readFile } from 'node:fs/promises'
import { run, transaction } from './db.js'

await run(() => transaction(async db => {
  await db.query('SELECT pg_advisory_xact_lock(72490)')
  await db.query('CREATE TABLE IF NOT EXISTS migrations(version text PRIMARY KEY)')
  for (const file of (await readdir('migrations')).sort()) {
    if (!file.endsWith('.sql')) continue
    if ((await db.query('SELECT FROM migrations WHERE version=$1', [file])).rowCount) continue
    await db.query(await readFile('migrations/' + file, 'utf8'))
    await db.query('INSERT INTO migrations VALUES ($1)', [file])
    console.log('Applied', file)
  }
}))
