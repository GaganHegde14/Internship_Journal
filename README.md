# Personal Activity Journal

A personal journal built with React, TypeScript, Vite, PatternFly, Express, and MongoDB.

Run all commands from the Project folder.

## Start the client

~~~sh
npm ci
npm run dev
~~~

Open http://127.0.0.1:5173.

## Start the backend

Create a local .env file from .env.example if needed, then add the Atlas connection values.

~~~powershell
Copy-Item .env.example .env
~~~

Start the API in watch mode:

~~~sh
npm run dev:server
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

## Client unit tests

The client uses Vitest with jsdom and React Testing Library. Run the tests with:

~~~sh
npm run test --workspace client
~~~

Cypress will cover browser-level component, API, and end-to-end behavior after the application flow is complete.
