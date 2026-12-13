import app from './app.js'
import { config } from './config.js'
import { closeDatabase, connectToDatabase } from './db.js'

async function startServer() {
  // Connect before listening so requests cannot arrive without a database.
  await connectToDatabase()
  const server = app.listen(config.port, config.host, () => {
    console.log('API running at http://' + config.host + ':' + config.port)
  })

  const shutdown = async () => {
    // Stop accepting requests before closing the Atlas connection.
    server.close()
    await closeDatabase()
  }

  process.once('SIGINT', shutdown)
  process.once('SIGTERM', shutdown)
}

startServer().catch((error: unknown) => {
  console.error('Unable to start the API', error)
  process.exitCode = 1
})
