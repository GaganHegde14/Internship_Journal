# Personal Activity Journal

React + TypeScript starter using Vite and PatternFly. Currently displays only a page title. A separate Node.js + Express + TypeScript starter provides a health endpoint. Journal features, database access, and Cypress tests will be added in later milestones.

## Run locally

Use Node.js 22.12+ within the 22.x line, or a supported newer LTS release, and npm. Initial setup was checked with Node 22.19.0 and npm 10.9.3.

From `Project` (PowerShell or Bash):

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. Stop the server with Ctrl+C.

The frontend runs independently. To run the optional backend in a separate terminal from `Project`:

```sh
npm run dev:server
```

Open http://127.0.0.1:3001/api/health to see `{"status":"ok"}`. This checks only the API process, not database readiness. No database connection or frontend API calls are configured yet.

After a build, `npm run start:server` runs the compiled backend.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

`npm run preview` serves the built app locally on port 4173 after a build.

Type checking and building cover both workspaces. Linting currently covers the frontend only.

## Source

- `client/index.html`: HTML entry point with the React root element.
- `client/src/main.tsx`: mounts React and imports PatternFly's official base stylesheet.
- `client/src/App.tsx`: the initial page, made from PatternFly components.
- `client/vite.config.ts`: React tooling and local server settings.
- `client/tsconfig*.json`: strict TypeScript settings.

- `server/src/app.ts`: Express application and health route.
- `server/src/server.ts`: starts the API listener.
- `server/tsconfig.json`: strict TypeScript configuration for Node.js.

The root npm workspaces are `client` and `server`. Run npm commands from this root and retain the single root lockfile. No custom CSS is used. PatternFly setup follows its [development guide](https://www.patternfly.org/get-started/develop/).

See [PROJECT_BLUEPRINT.md](PROJECT_BLUEPRINT.md) for the planned application scope.
