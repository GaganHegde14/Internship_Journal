import express from 'express'

const app = express()

// Checks the API process only; no database is connected yet.
app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

export default app
