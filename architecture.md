# Architecture

## Build Shape

**Browser-local tool** — confirmed in `project-brief.md` on 2026-12-01. One data type (assignments), persisted to browser `localStorage`, no backend.

## Stack Decision

- **Vite + React** (JavaScript, not TypeScript, to keep the beginner path simple)
- **Plain CSS** (one global stylesheet + component-scoped class names; no Tailwind)
- Browser `localStorage` for persistence
- No router, no state library — a single `useState` + `useEffect` pair in `App`
- Hosting target: static build on **Vercel** from a **GitHub** repo
- Package manager: npm (already verified at v11.12.1)

Rationale: smallest React setup that still looks like a real portfolio project; Vite's `npm run build` output is static and Vercel hosts it with zero config.

## Structure Overview

Single page (no routing):

1. **Header** — app name "Deadline Docket" + one-line purpose.
2. **Add assignment form** — title, course, due date, status (default "Not started"), priority (default "Medium"); submit button.
3. **List controls (minimal)** — item count summary (e.g. "5 assignments · 2 overdue"). No filtering/search in v1.
4. **Assignment list** — sorted rows; each row shows title, course, due date, overdue badge, inline status dropdown, inline priority dropdown, delete button.
5. **Empty state** — friendly message + hint when the list is empty.

Everything lives in `App` so the data flow is obvious and debuggable.

## Component Map

| Component | Responsibility | State ownership |
|---|---|---|
| `App` | Owns `assignments` state, loads/saves `localStorage`, defines add/update/delete handlers, computes sorted view | **Owner of all data state** |
| `Header` | Static title + subtitle | None |
| `AssignmentForm` | Local form state for the 5 fields; calls `onAdd(assignment)` | Local form state only |
| `AssignmentList` | Receives sorted assignments; renders items or `EmptyState` | None |
| `AssignmentItem` | Renders one row; calls `onStatusChange`, `onPriorityChange`, `onDelete` | None |
| `EmptyState` | Static empty message | None |

Rule: only `App` touches storage. Children receive props and callbacks only.

## Data / State Model

Single array of assignment objects in `App` state:

```js
{
  id: string,          // crypto.randomUUID() (fallback: Date.now()+random)
  title: string,       // required, trimmed, 1..80 chars
  course: string,      // required, trimmed, 1..40 chars
  dueDate: string,     // "YYYY-MM-DD" from <input type="date">
  status: 'not-started' | 'in-progress' | 'done',
  priority: 'low' | 'medium' | 'high',
  createdAt: string    // ISO timestamp, used to keep insertion order stable
}
```

- 5 fields + id + createdAt. Within the 3–5 field guideline (id/createdAt are system metadata, not learner-entered).
- Sorting (derived, never stored): compare `dueDate` ascending, then priority rank `high=0, medium=1, low=2`, then `createdAt` ascending.
- Overdue derived: `status !== 'done'` AND `dueDate` < today's local date string.
- Done items stay in the same sorted position (not moved to a separate section) but are visually muted.

## Storage Logic

- `localStorage` key: **`deadline-docket.assignments.v1`**
- Load: on first `App` mount, `JSON.parse` the key; validate it is an array and each item has the expected shape; on any parse error, fall back to `[]` and log a console warning (never crash).
- Save: a single `useEffect` watching `assignments` writes `JSON.stringify(assignments)` after every change (add, status, priority, delete).
- No migration logic in v1; the `.v1` suffix leaves room for later changes.
- Storage boundary is explicit in UI copy: data stays in this browser only.

## User Flow

1. First visit → empty state shown, form at top.
2. Student fills title, course, date, (optional) status/priority → submits → item appears in the sorted list and is saved immediately.
3. Student changes status or priority via inline dropdown → list re-sorts if needed → saved immediately.
4. Student clicks delete → item removed → saved immediately.
5. Student refreshes → item set reloads byte-for-byte from `localStorage`.
6. If a date has passed and status isn't done → row shows an "Overdue" badge and a warning-toned accent.

## File Expectations

```text
deadline-docket/
  index.html
  package.json
  vite.config.js
  README.md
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
      storage.js      // load/save helpers for the localStorage key
      assignments.js  // sort + overdue + id helpers (pure functions)
    styles/
      global.css
      app.css
```

Notes:
- `lib/assignments.js` keeps pure logic out of components so it is easy to explain in an interview.
- Styling files added in the Design/Build phases; no CSS framework.
- No `public/` assets beyond an optional favicon.

## Constraints

- One data type only; no second table, no users, no remote data.
- No router; one page.
- No auth, DB, payments, backend, live API, uploads, admin, or sync.
- All state in a single React tree; no Redux/Zustand.
- Must work after refresh in the same browser; data does not travel between browsers or devices.
- Must be readable and mobile-usable down to ~360px wide.

## Technical Non-Goals

- No serverless functions or API routes.
- No TypeScript config.
- No unit-test framework in v1 (verification is manual + the browser checklist below).
- No animations library, no icon package, no UI kit.
- No dark-mode toggle by default (Design may pick a single fixed theme).
- No import/export, filtering, or search (those are "Later" in the brief).

## Verification Notes

Manual proof checklist for the Build phase:

1. `npm run dev` → page loads with empty state.
2. Add assignment → appears in the list; DevTools → Application → Local Storage shows `deadline-docket.assignments.v1`.
3. Refresh → item still there.
4. Change status → refresh → status persists.
5. Change priority so a due-date tie re-orders the list → refresh → order persists.
6. Delete item → refresh → item stays gone.
7. Enter a past due date with status not done → "Overdue" badge visible.
8. Open DevTools console → zero errors; corrupt the storage value manually → app still loads with empty state (no crash).
9. Resize to 360px → form and rows stay readable, no horizontal scroll.
10. `npm run build` succeeds and `npm run preview` behaves the same as dev.
