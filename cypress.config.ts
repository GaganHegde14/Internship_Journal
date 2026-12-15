import { defineConfig } from 'cypress'
import express from 'express'
import { MongoClient } from 'mongodb'
import { MongoMemoryServer } from 'mongodb-memory-server-core'
import { once } from 'node:events'
import { createRecordsRouter } from './server/src/routes/records'

export default defineConfig({
  e2e: {
    async setupNodeEvents(on, config) {
      // The URI comes only from this run's temporary mongod. Never read .env here.
      const mongo = await MongoMemoryServer.create()
      const client = new MongoClient(mongo.getUri())
      await client.connect()
      const db = client.db('journal_cypress_test')

      const app = express()
      // Force fresh list response bodies on reload, even after identical empty lists.
      app.disable('etag')
      app.use(express.json())
      app.use('/api', createRecordsRouter(() => db))
      app.use(express.static('client/dist'))
      const server = app.listen(0, '127.0.0.1')
      await once(server, 'listening')
      const address = server.address()
      if (!address || typeof address === 'string') throw new Error('Missing test server port')
      config.baseUrl = 'http://127.0.0.1:' + address.port

      on('task', {
        async resetJournal() {
          if (db.databaseName !== 'journal_cypress_test') throw new Error('Unsafe database')
          await db.collection('Internship_data').deleteMany({})
          return null
        },
      })
      on('after:run', async () => {
        server.close()
        await client.close()
        await mongo.stop()
      })
      return config
    },
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
      viteConfig: {},
    },
    specPattern: 'cypress/component/**/*.cy.tsx',
  },
})
