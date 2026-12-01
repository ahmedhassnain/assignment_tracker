# Build Blueprint

## Source Files

- `project-brief.md` — identity, user, scope, version-one success
- `architecture.md` — stack, structure, data model, storage, verification
- `design.md` — neo-brutalist minimal/calm design direction and tokens
- `build-status.md` — live progress tracker

This blueprint is the single builder-ready spec. If it conflicts with a source file, this blueprint wins; if this blueprint is silent, the source file applies.

## Project Identity

- **Name:** Deadline Docket (working name)
- **Type:** Small browser-based assignment deadline tracker
- **Also serves as:** A portfolio piece
- **One-liner:** A paper-and-ink assignment tracker that keeps one student's deadlines sorted, obvious, and safe across refreshes — in this browser only.

## Build Shape

**Browser-local tool** (confirmed 2026-12-01).

Main value = adding and changing one kind of data (assignments) that must remain after a refresh. Data lives in browser `localStorage`. No backend, auth, database, payments, or live API.

## Version-One Promise

A student can:

1. Add an assignment with title, course, due date, status, and priority.
2. See every assignment sorted by due date, then priority high→low, with overdue items clearly flagged.
3. Change an assignment's status and priority from inline dropdowns.
4. Delete an assignment.
5. Refresh the page and still see exactly the same list.
6. Use the whole thing on a 360px phone without horizontal scroll, and see a clear empty state when nothing exists.

## Scope Lock

### Now

- One data type: assignment `{ id, title, course, dueDate, status, priority, createdAt }`.
- Add form with 5 fields (status + priority have defaults).
- Sorted list with overdue highlight.
- Inline status dropdown, inline priority dropdown, delete button.
- Persistence via `localStorage` key `deadline-docket.assignments.v1`.
- Real counter line (`N ASSIGNMENTS · M OVERDUE`).
- Empty state.
- Mobile layout down to 360px.
- Neo-brutalist styling exactly per `design.md`.
- README documenting the "same browser only" limitation.

### Later

- Filter by status.
- Search by title/course.
- Optional per-assignment notes.
- JSON export/import.
- Per-course colors.
- Dark mode.

### Never (this project, without trainer approval)

- Login, accounts, auth.
- Backend server, serverless functions, database.
- Payments.
- Live external APIs or third-party services.
- Cloud sync or multi-user support.
- File uploads.
- Multiple data tables.
- Admin systems.
- Secrets or API keys in code.
- TypeScript, routers, state libraries, icon libraries, CSS frameworks.

## Architecture Summary

- **Stack:** Vite + React (JavaScript), plain CSS, npm.
- **One page, no routing.**
- **Data owner:** `App` holds `assignments` and is the only component that touches storage.
- **Components:**
  - `App` — state, load/save, handlers, sorted view
  - `Header` — static title, subtitle, "SAVED IN THIS BROWSER ONLY" label
  - `AssignmentForm` — local form state, calls `onAdd`
  - `AssignmentList` — renders items or `EmptyState`
  - `AssignmentItem` — one row; status/priority selects, delete button
  - `EmptyState` — static message
- **Pure helpers in `src/lib/`:**
  - `assignments.js` — `createAssignment()`, `sortAssignments()`, `isOverdue()`, `makeId()`
  - `storage.js` — `loadAssignments()`, `saveAssignments()`, `STORAGE_KEY`, `isValidAssignment()`
- **Styling:** `src/styles/global.css` (reset, tokens, base type) + `src/styles/app.css` (layout, components, media queries).

## Data / State / Storage Rules

**Record shape**

```js
{
  id: string,          // crypto.randomUUID() or fallback
  title: string,       // required, trimmed, 1..80 chars
  course: string,      // required, trimmed, 1..40 chars
  dueDate: string,     // "YYYY-MM-DD"
  status: 'not-started' | 'in-progress' | 'done',
  priority: 'low' | 'medium' | 'high',
  createdAt: string    // ISO timestamp
}
```

**State rules**

- `assignments: Assignment[]` is the only shared state, owned by `App`.
- Every mutation returns a **new array** (no in-place mutation): `setAssignments(prev => ...)`.
- No derived state stored in React state; sort, overdue, and counts are computed during render from `assignments`.
- Form state is local to `AssignmentForm` and resets after a successful add.

**Sort rule (pure function)**

1. `dueDate` ascending (string compare is safe for `YYYY-MM-DD`).
2. Then priority rank: `high=0`, `medium=1`, `low=2`.
3. Then `createdAt` ascending.
4. Items with missing/invalid dates sort last.

**Overdue rule**

`isOverdue(a)` = `a.status !== 'done'` AND `a.dueDate < todayLocalDateString()`.
Today's date is computed at render (not memoized for days at a time); recomputing per render is acceptable at this scale.

**Storage rules**

- Key: `deadline-docket.assignments.v1`
- Load once on mount inside `useEffect` with an empty dependency array.
- `loadAssignments()` must `try/catch` `JSON.parse`, verify `Array.isArray`, filter with `isValidAssignment`, and return `[]` on any failure (console.warn only).
- Save inside `useEffect` on `[assignments]`, wrapped in `try/catch` (quota/private-mode failures must not crash the page).
- Never store anything secret; assignment data is not sensitive but treat it as user data — do not transmit it anywhere.
- Guard SSR/undefined `window` is unnecessary (Vite client-only) but don't read `localStorage` at module top level; only inside effects/handlers.

## Design Direction Summary

**Borrow:** calm single-column productivity layout; generous section spacing; Inter body + Space Mono labels/headings; neo-brutalist 2px black borders, hard offset shadows (no blur), radius ≤ 4px, press-down buttons; paper background; yellow reserved for the primary action; red reserved for overdue.

**Do not copy:** any brand, logo, wordmark, marketing copy, testimonials, stats, photography, or another product's exact screen. All copy is written for this app. No numbers on screen except the user's real counts.

**Locked tokens**

| Token | Value |
|---|---|
| `--paper` | `#F5F1E8` |
| `--ink` | `#111111` |
| `--ink-muted` | `#3F3A33` |
| `--accent` | `#FFD43B` |
| `--danger` | `#FF4D4D` |
| `--surface` | `#FFFFFF` |
| `--border` | `2px solid var(--ink)` |
| `--shadow-block` | `4px 4px 0 var(--ink)` |
| `--shadow-control` | `2px 2px 0 var(--ink)` |
| `--radius` | `2px` |

Banned: gradients, glassmorphism/blur, soft shadows, glow, emoji icons, icon libraries, purple/blue AI look, testimonials, fake stats, lorem ipsum, stock photos, rounded 12px+ cards, decorative animation.

## Implementation Rules

1. **Plain, readable React.** No TypeScript, no class components, no contexts, no state library.
2. **Functional updates only** when deriving from previous state.
3. **One source of truth per concern:** storage in `lib/storage.js`, logic in `lib/assignments.js`, markup in components. No duplicated sorting logic in `AssignmentItem`.
4. **Accessible by construction:** `<label for>` on every field; `aria-live="polite"` on the counter; `aria-label` on delete buttons including the title; visible focus rings; errors announced in text.
5. **Mobile-first CSS** with a single `@media (min-width: 640px)` breakpoint for the two-column form and side-by-side row controls.
6. **No magic strings scattered:** status/priority option lists live in one place (`lib/assignments.js` exports `STATUSES`, `PRIORITIES`).
7. **Fonts:** load Inter + Space Mono from Google Fonts in `index.html` with `display=swap` and system fallbacks in CSS.
8. **Copy:** literal and plain. CTA is exactly `Add assignment`. No marketing voice.
9. **No console noise** in the happy path.
10. **Small components:** if a file passes ~150 lines, split it rather than growing it.

## File and Folder Expectations

```text
deadline-docket/          (repo root = this folder, or a subfolder if trainer prefers)
  index.html              # Vite entry, Google Fonts links, #root
  package.json
  vite.config.js
  .gitignore              # node_modules, dist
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
      assignments.js
      storage.js
    styles/
      global.css
      app.css
```

No `public/` assets required. Optional favicon only if trivially available; do not add binary files otherwise.

## Work Card Plan

Eight small cards, each independently verifiable in the browser.

| # | Card | Goal | Proof |
|---|---|---|---|
| 01 | Scaffold + design tokens | Vite/React app runs, fonts load, tokens and reset in `global.css`, Header band rendered | `npm run dev` shows header on paper background, zero console errors |
| 02 | Data layer | `lib/assignments.js` + `lib/storage.js` implemented and wired via hooks in `App` | DevTools shows the `localStorage` key created after a manual add through console or temporary UI; reload does not crash on corrupt data |
| 03 | Add form | `AssignmentForm` works; adds real items to state and storage | Add an assignment → row appears → refresh → row persists |
| 04 | List rendering + sort + overdue | `AssignmentList`/`AssignmentItem` render sorted rows with OVERDUE chip and done styling | Three seeded items sort correctly; past-dated undone item shows OVERDUE |
| 05 | Inline status + priority + delete | Row controls update state/storage correctly | Change status → refresh → persists; change priority changes tie order; delete → refresh → gone |
| 06 | Empty state + counter | `EmptyState` and live counter line | Empty storage shows NOTHING DUE YET; counter shows real numbers and updates |
| 07 | Mobile + accessibility pass | 360px layout, focus rings, labels, aria-live, tap targets | No horizontal scroll at 360px; keyboard tab shows focus; screen-reader names present |
| 08 | Production build + README + ship prep | `npm run build` clean, README written, `.gitignore` ready | `npm run preview` behaves identically; README explains same-browser storage |

Stop after card 08. Shipping (GitHub/Vercel) is a separate, learner-approved phase.

## Review Mirror

Run after all work cards. Ask, in this order, and answer honestly:

1. **Shape check:** Is there still exactly one data type and no backend/auth/API?
2. **Promise check:** Can a new user add, sort-check, status-check, delete, and refresh-persist in under 2 minutes?
3. **Storage check:** Does a corrupted `localStorage` value still render an empty state instead of a crash?
4. **Sort check:** Do date ties actually break by priority, and are done items in the same sorted position?
5. **Overdue check:** Does overdue use the word plus red (not color alone)?
6. **Design check:** Zero gradients, zero blur, zero soft shadows, yellow only on the primary action, red only on overdue?
7. **Mobile check:** 360px width, no horizontal scroll, all controls ≥ 44px tall?
8. **Accessibility check:** visible focus, labeled inputs, named delete buttons, live counter?
9. **Slop check:** any fake stats, fake logos, testimonials, lorem ipsum, emoji icons, AI-purple?
10. **Smallest useful fix:** pick the single highest-value fix found above; fix only that; re-verify.

## Proof Ladder

Work from weakest to strongest evidence, stopping when the level is strong enough for the session:

1. **Local dev proof** — `npm run dev`, manual checklist from `architecture.md` passed.
2. **Build proof** — `npm run build` succeeds with no warnings that matter.
3. **Preview proof** — `npm run preview` passes the same checklist as dev.
4. **Repo proof** — GitHub repo with a clean commit history and README.
5. **Live proof** — Vercel URL; re-run the add → refresh → delete → refresh proof on the live URL.
6. **Handoff proof** — the learner can explain the app in 60 seconds and can name the storage limit.

## 60-Second Explanation Template

> "Deadline Docket is a small assignment tracker I built with React and Vite. You type in a title, course, due date, status, and priority, and it saves the assignment straight to your browser with `localStorage`, so it's still there after a refresh — no account, no server, no database. The list is sorted by what's due first, then by priority, and anything past its due date that isn't finished gets an OVERDUE flag. You can change status or priority, or delete an item, right in the row. The design is deliberately neo-brutalist: paper background, hard black borders, hard shadows, one yellow primary action. The main limitation is that the data lives in that one browser only — clearing site data or switching devices means starting fresh."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, `design.md`, and the current work card before editing anything.
- Implement **only** the current work card. Do not jump ahead to later cards.
- Do not implement a work card before the learner says `Start Work Card NN`.
- Stop after verification and hand control back to the learner.
- Update `build-status.md` after every work card: mark it complete, record what was verified, set the next card.
- Do not add a backend, auth, login, database, payments, live API, serverless functions, uploads, admin area, or multi-user sync. They are outside KDBM Lite for this project.
- Do not add secrets, tokens, or API keys to code or config.
- Do not invent claims, testimonials, logos, charts, or real-looking numbers. The only numbers shown are the user's own counts.
- Apply the browser-local tool guardrails: one data type, add, update, delete, `localStorage`, refresh-persistence proof, empty state, mobile check.
- Respect the design lock: no gradients, blur, soft shadows, emoji icons, icon libraries, or colors outside the token table.
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping.
- If the learner asks for anything in Scope Lock → Never, propose the smallest browser-only substitute and wait for explicit trainer approval.
- Keep the code small and explainable; prefer a pure function in `lib/` over clever component logic.
