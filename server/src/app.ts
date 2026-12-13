import express from 'express'
import { getDatabase } from './db.js'
import { createRecordsRouter } from './routes/records.js'

const app = express()

// Parse JSON bodies before resource routes validate them.
app.use(express.json())

// This endpoint checks that the API process is reachable.
app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

// Resource routes receive the shared Atlas database on each request.
app.use('/api', createRecordsRouter(getDatabase))

export default app
