import { config as loadEnv } from 'dotenv'

loadEnv({ path: new URL('../../.env', import.meta.url) })

// Keep the API port valid when an environment value is missing or malformed.
function readPort(value: string | undefined): number {
  const port = Number(value ?? 3001)
  return Number.isInteger(port) && port > 0 ? port : 3001
}

export const config = {
  host: process.env.HOST ?? '127.0.0.1',
  port: readPort(process.env.PORT),
  mongoUri: process.env.MONGODB_URI ?? '',
  mongoDbName: process.env.MONGODB_DB_NAME ?? 'Internship_journal',
}
