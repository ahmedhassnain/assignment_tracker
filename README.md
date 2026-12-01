# Deadline Docket

A small assignment deadline tracker for students. Add an assignment with a course, due date, status, and priority; see everything sorted by what's due next; change progress or delete items inline.

Built as a **browser-local tool**: all data is saved with `localStorage`, so there is no account, no server, and no database.

## Features

- Add assignments with title, course, due date, status, and priority
- Sorted by due date, then priority (high → low), then creation order
- Overdue assignments flagged with an `OVERDUE` chip and red date
- Inline status and priority dropdowns, plus per-row delete
- Live counter (`N ASSIGNMENTS · M OVERDUE`)
- Empty state, keyboard focus rings, and a mobile layout down to 360px
- Data survives a page refresh

## Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) (JavaScript, no TypeScript)
- Plain CSS with design tokens (neo-brutalist: 2px borders, hard offset shadows)
- Inter + Space Mono from Google Fonts
- Browser `localStorage` for persistence

## Run it locally

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually <http://localhost:5173/>).

## Build

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Storage limitation

Assignments are stored in **this browser only**, under the `localStorage` key `deadline-docket.assignments.v1`.

- Refreshing, closing the tab, or restarting the computer keeps your data.
- Clearing site data, using a different browser, using a different device, or browsing in private mode means starting fresh.
- Nothing is sent to a server, and there is no sync between devices.

## Project structure

```text
index.html
src/
  main.jsx
  App.jsx
  components/
    Header.jsx
    AssignmentForm.jsx
    AssignmentList.jsx
    AssignmentItem.jsx
    EmptyState.jsx
  lib/
    assignments.js   # create/sort/overdue helpers
    storage.js       # localStorage read/write with safe fallbacks
  styles/
    global.css       # reset + design tokens
    app.css          # layout and components
```

## Deploy

Any static host works. On Vercel:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
