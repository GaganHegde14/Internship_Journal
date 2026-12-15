# Personal Activity Journal

A personal journal built with React, TypeScript, Vite, PatternFly, Express, and MongoDB.

Run all commands from the Project folder.

## Start the application

~~~sh
npm ci
npm run dev
~~~

The single dev command starts both the Express API and Vite client. Open http://127.0.0.1:5173.

## Start the backend

Create a local .env file from .env.example if needed, then add the Atlas connection values.

~~~powershell
Copy-Item .env.example .env
~~~

The API starts at http://127.0.0.1:3001. Verify the health endpoint:

~~~sh
curl http://127.0.0.1:3001/api/health
~~~

Build and run the backend without watch mode:

~~~sh
npm run build --workspace server
npm run start:server
~~~

The server reads MongoDB settings from the ignored .env file. Never commit that file.

Submitted meetings, work entries, and future tasks are stored in the Internship_journal database inside the Internship_data collection. Each document includes a recordType field so the three resource types can share this collection.

## Client unit tests

The client uses Vitest with jsdom and React Testing Library. Run the tests with:

~~~sh
npm run test --workspace client
~~~

## Cypress tests

Run these commands from the project root in PowerShell or Bash after `npm ci`.

| Command | Purpose |
| --- | --- |
| `npm run test:e2e` | Build the client and run API and browser tests |
| `npm run test:component` | Mount and test React components in a browser |
| `npm run cy:open` | Build the client and open the interactive runner |
| `npm run typecheck` | Check client, server and Cypress TypeScript |

The first E2E run downloads a MongoDB binary (about 600 MB on Windows) and caches it.
No development server or Atlas credentials are needed. Cypress starts a temporary
MongoDB process and a loopback Express server on a free port. Express serves the
built client and mounts the application's records router. Restart the interactive
runner after changing application code to rebuild the client.

The Node task clears only the temporary journal collection before each test.
The browser tests check real saves and deletes across reloads. The failure test
simulates a 503 response. This setup does not exercise the Vite development proxy
or Atlas connectivity. Cypress component tests use Vite 8 at the root while the
client workspace keeps Vite 7.
