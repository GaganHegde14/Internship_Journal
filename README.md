# Personal Activity Journal

A personal journal built with React, TypeScript, Vite, and PatternFly. Development is in progress.

Run from the `Project` folder:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173.

## Client unit tests

The client uses Vitest with jsdom and React Testing Library for component-level tests. Tests cover visible form fields, required-field behavior, draft trimming, cancel behavior, temporary storage, search, and the three-meeting display limit.

Run the client tests from the \`Project\` folder:

\`\`\`sh
npm run test --workspace client
\`\`\`

Cypress will cover browser-level component, API, and end-to-end behavior after the application flow is complete.
