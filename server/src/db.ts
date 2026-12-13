import { MongoClient, type Db } from 'mongodb'
import { config } from './config.js'

let client: MongoClient | undefined
let database: Db | undefined

// Routes use this shared database handle after startup completes.
export function getDatabase(): Db {
  if (!database) throw new Error('Database is not connected')
  return database
}

export async function connectToDatabase(): Promise<Db> {
  if (database) return database
  if (!config.mongoUri) throw new Error('MONGODB_URI is not configured')

  client = new MongoClient(config.mongoUri)
  await client.connect()
  database = client.db(config.mongoDbName)
  // Ping confirms Atlas is reachable before the API begins listening.
  await database.command({ ping: 1 })
  console.log('Connected to MongoDB Atlas database: ' + config.mongoDbName)
  return database
}

export async function closeDatabase(): Promise<void> {
  // Closing the shared client releases the connection during shutdown.
  await client?.close()
  client = undefined
  database = undefined
}
