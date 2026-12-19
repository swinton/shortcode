import express from 'express'
import { pool, ready, revision, logError } from './db.js'

const app = express()
app.use(express.static('public'))
app.get('/healthz', async (req, res) => {
  await ready()
  res.json({ok:true})
})

async function namespaces() {
  return (await pool.query(`
    SELECT name, alphabet, size, low, high,
      count(code) FILTER (WHERE issued_at IS NULL)::int AS available,
      count(issued_at)::int AS issued
    FROM namespaces LEFT JOIN codes ON namespace_id=id GROUP BY id ORDER BY id`)).rows
}
app.get('/namespaces', async (req, res) => res.json(await namespaces()))

app.get('/status', async (req, res) => {
  const {rows} = await pool.query('SELECT * FROM observations')
  const {rows:[migration]} = await pool.query('SELECT max(version) AS schema FROM migrations')
  res.set('Cache-Control','no-store').json({
    environment: process.env.APP_ENV || 'local', web: revision, schema: migration.schema,
    observations: Object.fromEntries(rows.map(r => [r.component, r])),
    namespaces: await namespaces()
  })
})

app.post('/namespaces/:namespace/codes', async (req, res) => {
  const token = process.env.LAB_TOKEN
  if (token && req.get('Authorization') !== 'Bearer ' + token)
    return res.status(401).json({error:'Token required'})
  const {namespace} = req.params
  const {rows:[n]} = await pool.query('SELECT id FROM namespaces WHERE name=$1', [namespace])
  if (!n) return res.status(404).json({error:'Unknown namespace'})
  const {rows:[issued]} = await pool.query(`
    UPDATE codes SET issued_at=now()
    WHERE namespace_id=$1 AND code=(
      SELECT code FROM codes WHERE namespace_id=$1 AND issued_at IS NULL
      LIMIT 1 FOR UPDATE SKIP LOCKED)
    RETURNING code`, [n.id])
  if (!issued) return res.status(503).json({error:'No codes available'})
  res.status(201).json({namespace, code:issued.code})
})

app.use((err, req, res, next) => {
  logError(err)
  res.status(503).json({error:'Database unavailable or initializing'})
})
const server = app.listen(process.env.PORT || 3000, () => console.log('Listening', server.address().port))
function shutdown() {
  setTimeout(() => process.exit(1), 15000).unref()
  server.close(() => pool.end())
}
process.once('SIGTERM', shutdown)
process.once('SIGINT', shutdown)
