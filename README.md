# Personal Activity Journal

A single-page journal for meetings, current and completed work, and future tasks. Built with React, TypeScript, PatternFly, Express, and MongoDB.

## Run locally

Requires Node.js `^22.12` or `>=24`. From this folder:

~~~sh
npm ci
~~~

Copy `.env.example` to `.env`, set `MONGODB_URI` to your MongoDB Atlas connection string, then start the app:

~~~powershell
Copy-Item .env.example .env
~~~

~~~sh
npm run dev
~~~

Open http://127.0.0.1:5173. Keep `.env` private; the server uses it to connect to Atlas.

## Checks

| Command | Purpose |
| --- | --- |
| `npm run test --workspace client` | Client unit tests |
| `npm run test:component` | Cypress component tests |
| `npm run test:e2e` | Cypress API and browser tests |
| `npm run typecheck` | TypeScript checks |
| `npm run lint` | Client lint |

Cypress E2E tests use a temporary local MongoDB and do not require Atlas credentials. The first run downloads a MongoDB binary.
