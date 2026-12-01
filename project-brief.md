# Project Brief

## Project Identity

- Project name: **Deadline Docket** (working name — rename anytime)
- Type: Small personal/productivity web app, also usable as a portfolio piece
- Scale: Small — one page, one data type, no backend

## One-Sentence Concept

A small browser-based tracker where any student can add assignments with a course and due date, see them sorted by what's due next, mark progress, and never lose the list after a refresh.

## Target User

Any student. Primary mental picture: a CS student juggling several courses who wants one simple list instead of scattered notes, and wants a clean example they could also show in a portfolio.

## User Goal

- Understand **what is due and when** — a list sorted by due date with overdue items clearly flagged.
- Know **how far along each assignment is** — each assignment has a status (not started / in progress / done).

## Build Shape

**Browser-local tool**

## Shape Confirmation

Confirmed by learner on 2026-12-01. Clue: the main value is adding and changing one kind of data (assignments) that must remain after refresh in the same browser.

## Version-One Success

Done enough today when a student can:

- **Add** an assignment with title, course, and due date.
- **See** all assignments listed and **sorted by due date**, with overdue assignments visually highlighted.
- **Mark/update** an assignment's status (not started → in progress → done).
- **Delete** an assignment.
- **Refresh the page and prove the assignments are still there** (saved in this browser's `localStorage`).
- Use it on mobile with a usable, non-broken layout, and see a clear empty state when there are no assignments.

## Now / Later / Never

### Now

- One data type: an assignment record (title, course, due date, status).
- Add, edit status, delete.
- Sort by due date; flag overdue.
- Persist with browser `localStorage`.
- Empty state + mobile check.
- Light, clean UI polished enough for a portfolio.

### Later

- Filter by status.
- Search by title/course.
- Optional notes field per assignment.
- Export/import the list as JSON.
- Custom color-coding per course.

### Never (today)

- Login / accounts / auth.
- Database or backend of any kind.
- Payments.
- Live external APIs.
- Cloud or multi-user sync.
- File uploads.
- Multiple data tables / admin systems.
- Secret keys stored anywhere.

## Assumptions

- Single user per browser; "the same browser" is the storage boundary.
- No server means the data is local only — this is acceptable and expected for v1.
- Sample default may be empty on first load (empty state), and a "load sample assignment" affordance is optional-nice but not required unless the learner wants it.
- Dates entered by the student; no timezone math beyond local date comparison.

## Proof Target

- Live site deployed from a GitHub repo to Vercel (no build backend needed).
- Proof steps: add an item → refresh → it persists; delete → refresh → stays deleted.
- Repo readable, live URL working, README explains the "same browser only" storage limit.

## Trainer / Learner Notes

- Learner confirmed build shape as browser-local tool on 2026-12-01.
- Standard KDBM Lite limits accepted for "Never today" scope.
- Project doubles as a portfolio piece, so the Design phase should aim for something that looks intentional rather than a template.
- Project name "Deadline Docket" is a placeholder; can be changed in Architecture/Design.
