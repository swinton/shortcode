import pg from 'pg'

if (!process.env.DATABASE_URL) throw Error('Set DATABASE_URL')
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3000, statement_timeout: 5000
})
export function logError(e) {
  console.error(e.name, e.code || 'operation failed')
}
pool.on('error', logError)

export async function transaction(fn) {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const result = await fn(client)
    await client.query('COMMIT')
    return result
  } catch (e) {
    await client.query('ROLLBACK')
    throw e
  } finally {
    client.release()
  }
}

export async function ready() {
  const {rows} = await pool.query(`
    SELECT name, alphabet, size, low, high, requested,
      (SELECT max(observed_at) FROM observations WHERE revision IS NOT NULL)
    FROM namespaces n WHERE name IN ('demo','ticket')
    AND EXISTS (SELECT code, issued_at FROM codes WHERE namespace_id=n.id)
    AND EXISTS (SELECT FROM migrations WHERE version='002.sql')
`)
  if (rows.length !== 2) throw Error('Bootstrap incomplete')
}

export async function run(fn) {
  let stopping = false
  const stop = () => {
    stopping = true
    setTimeout(() => process.exit(1), 15000).unref()
  }
  process.once('SIGTERM', stop)
  process.once('SIGINT', stop)
  try {
    await fn(() => stopping)
  } catch (e) {
    logError(e)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

export const revision = process.env.RENDER_GIT_COMMIT || process.env.REVISION || 'local'
export function observe(db, component) {
  return db.query(`
    INSERT INTO observations VALUES ($1,$2,clock_timestamp())
    ON CONFLICT (component) DO UPDATE SET
      revision=excluded.revision, observed_at=excluded.observed_at`, [component, revision])
}
