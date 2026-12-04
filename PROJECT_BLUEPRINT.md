# Personal Activity Journal

## Overview

A single-page application for one person to record meetings, current and completed work, and future tasks with deadlines. Entries persist in MongoDB Atlas and remain available after closing the browser or restarting the application.

The first version is a local personal application. It has no admin panel, accounts, sign-in, sharing, or additional dashboard pages.

## Page layout

On a wide screen, show three sections side by side:

| Left: Meetings | Middle: Work log | Right: Future tasks |
| --- | --- | --- |
| Meetings attended | Work in progress and completed work | Things to do next |
| Date and participants | What was done and how | Deadline and completion status |
| Discussion and outcome | Notes and results | Task details |
| Add and edit meetings | Add and edit work entries | Add, edit, and complete tasks |

Each section has a heading, an Add button, and a list of entry cards. Use an inline form within the relevant section for adding or editing. Cancel discards the draft without changing the saved entry. On narrow screens, stack the sections in the same order using PatternFly responsive layouts.

Use plain text fields and text areas. Provide clear empty, loading, saving, success, and error states. Preserve draft input when a save fails. Display dates and status in readable text.

## Section 1: Meetings

Record any relevant meeting, including an interview, mentoring session, or team discussion.

| Field | Requirement |
| --- | --- |
| Title | Required, 1-120 characters after trimming |
| Meeting date | Required calendar date |
| Participants | Required plain text describing who attended; maximum 500 characters |
| Discussion | Optional notes about what happened; maximum 5,000 characters |
| Outcome / next steps | Optional conclusions or actions; maximum 5,000 characters |

Allow creating and editing entries. Show most recent meeting dates first, then creation time. Meeting next steps are notes; they do not automatically create future tasks in this version.

## Section 2: Work log

Record what is currently being worked on and what has been completed, including the approach and outcome.

| Field | Requirement |
| --- | --- |
| Title | Required, 1-120 characters after trimming |
| Work date | Required calendar date for the activity/update |
| Status | Required: `in_progress` or `done`; defaults to `in_progress` |
| What I did / am doing | Required, 1-5,000 characters after trimming |
| How I did it | Optional explanation, maximum 5,000 characters |
| Result / learning | Optional outcome, maximum 5,000 characters |

Allow creating, editing, completing, and reopening entries. Show in-progress entries first; within each status group, sort by newest work date and creation time. A work entry is a current record, not an automatic revision history. Separate entries can record separate days of work.

## Section 3: Future tasks

Record upcoming work and its deadline.

| Field | Requirement |
| --- | --- |
| Title | Required, 1-120 characters after trimming |
| Details | Optional, maximum 5,000 characters |
| Deadline | Required calendar date |
| Status | Required: `planned` or `done`; defaults to `planned` |

Allow creating, editing, completing, and reopening tasks. Show planned tasks first, ordered by nearest deadline. Keep completed tasks visible afterward. Use creation time and ID to resolve ordering ties.

Derive an Overdue label when an unfinished task's deadline precedes today's local calendar date. Do not store overdue as a separate status. Past deadlines remain valid so an existing task can still be edited.

A future task and a work-log entry are independent records. Starting a task does not automatically move or duplicate it into the middle section in the first version.

## Technology

| Layer | Technology |
| --- | --- |
| Frontend | React + TypeScript, Vite |
| UI | PatternFly components and layouts, official styles only |
| API | Node.js + Express + TypeScript |
| Database | MongoDB Atlas using the official MongoDB Node.js driver |
| HTTP | Browser `fetch` calling relative `/api` URLs |
| Tests | Cypress component, API, and end-to-end tests |
| Checks | Strict TypeScript, ESLint, formatting check, production build |

No custom CSS, inline styles, Tailwind, or additional UI framework. Select compatible package versions at setup and commit the dependency lockfile. Docker packaging is deferred.

## Application structure

```text
Browser: React / PatternFly
           |
           | HTTP JSON
           v
Node.js / Express
           |
           | validated database operations
           v
MongoDB Atlas
```

During local development, Vite proxies `/api` to Express. The browser never connects directly to Atlas. The API reads `MONGODB_URI` and `MONGODB_DB_NAME` from server-side environment configuration, reuses one MongoDB client, and closes it during shutdown.

Proposed source organization:

```text
Project/
  PROJECT_BLUEPRINT.md
  README.md
  package.json
  package-lock.json
  .gitignore
  .env.example
  client/src/
    App.tsx
    features/meetings/
    features/work/
    features/tasks/
  server/src/
    app.ts
    server.ts
    config.ts
    db.ts
    meetings/
    work/
    tasks/
  cypress/
    e2e/
    support/
    tasks/
```

Use a private npm root package with client/server workspaces. Each feature needs a form, a list, typed HTTP functions, API routes, runtime validation, and a small database repository. Introduce shared components only where there is actual repeated behavior.

React keeps saved records and request states separately from unsaved form drafts. A successful save uses the API response to update the relevant list. Failures in one section must not prevent viewing the other sections.

## Storage and persistence

Use three collections: `meetings`, `work_entries`, and `tasks`. In addition to the fields above, each record has a server-generated ID, `createdAt`, and `updatedAt`. Expose MongoDB `_id` as a string `id` in API responses. Dates such as deadlines use `YYYY-MM-DD`; timestamps use ISO strings in the API.

Validate real calendar dates without converting date-only values through UTC. Reject invalid status values, malformed IDs, unknown editable fields, empty patches, and invalid field types. TypeScript annotations do not replace runtime validation.

Write to Atlas before confirming a save. Refreshing the page reloads persisted data. There is no automatic expiry or delete feature in this version. Persistence is subject to the Atlas database remaining available and retained; no application can guarantee data will exist forever. Before relying on the app as the only copy of important notes, establish an appropriate backup/export and recovery process.

Keep local environment files and database credentials out of Git. Commit only placeholder environment examples. No URI belongs in frontend code or a `VITE_` environment variable.

## API

| Resource | List | Create | Update |
| --- | --- | --- | --- |
| Meetings | `GET /api/meetings` | `POST /api/meetings` | `PATCH /api/meetings/:id` |
| Work log | `GET /api/work-entries` | `POST /api/work-entries` | `PATCH /api/work-entries/:id` |
| Future tasks | `GET /api/tasks` | `POST /api/tasks` | `PATCH /api/tasks/:id` |

List responses use `{ "items": [] }`; create/update responses use `{ "item": { ... } }`. Return `200` for reads/updates, `201` for creation, `400` for invalid input, and `404` for a valid but missing ID. Unexpected errors return a generic `500`; recognized database availability failures return `503`. Include a readiness endpoint at `GET /api/health`.

Errors use `{ "error": { "code": "...", "message": "...", "fields": {} } }`, with optional field feedback. Construct database updates only from allowed validated fields. Preserve existing fields on partial updates. Do not return credentials or internal stack traces.

## Verification requirements

- Cypress component tests cover forms, required fields, cancel, pending save, and failure feedback.
- API tests cover each resource's create/list/update contracts and invalid inputs.
- Real end-to-end tests create and update one record in each section, reload, and verify persistence.
- Verify status changes and reopening for work and future tasks.
- Verify ordering and overdue behavior with controlled dates.
- Verify an empty section and a failed request do not break the rest of the page.
- Check keyboard use, visible field labels, and stacked layout at a narrow viewport.
- Restart the API and verify records remain available.
- Use an isolated test database and guarded Node-side Cypress setup tasks; never reset development data or expose reset HTTP endpoints.

## Initial release boundary

The release consists of this one personal page, its API, persistence, and tests. No admin panel, accounts, permissions UI, collaboration, notifications, calendar integration, Google Docs sync, rich-text editor, or additional dashboards.

Without authentication, run it locally on loopback for personal use. Public access is outside this release. Any later hosting or Docker work is a separate change.
