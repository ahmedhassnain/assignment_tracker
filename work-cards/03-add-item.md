# Work Card 03 — Add Item

## Goal

Make the form real: submitting it adds a new assignment to React state, the list updates, and the counter reflects the new count. No storage yet.

## Inputs

- `architecture.md` → Data / State Model, Component Map
- `build-blueprint.md` → Implementation Rules, Data / State / Storage Rules (record shape, sort rule)

## Files likely touched

- `src/App.jsx`
- `src/components/AssignmentForm.jsx`
- `src/components/AssignmentList.jsx`
- `src/lib/assignments.js`

## Instructions for the coding agent

1. Create `src/lib/assignments.js` exporting `STATUSES`, `PRIORITIES`, `makeId()`, `createAssignment(fields)`, and `sortAssignments(list)`.
2. `createAssignment` trims title/course, coerces empty status/priority to defaults, and sets `id` and `createdAt`.
3. `sortAssignments` implements the blueprint sort: dueDate asc → priority rank high=0/medium=1/low=2 → createdAt asc, with invalid dates last. Return a new array; do not mutate.
4. Add `const [assignments, setAssignments] = useState([])` in `App` (remove the hard-coded samples) and an `onAdd` handler that uses a functional update and appends the new record.
5. Pass an `onAdd` prop into `AssignmentForm`; convert its fields to controlled inputs, validate title and course are non-empty and a due date exists, prevent submit when invalid, show a plain-text error next to the offending field, and reset the form after a successful add.
6. Render `sortAssignments(assignments)` in the list. Compute the counter line from the real list.
7. Keep `EmptyState` rendering when the list is empty.

## What not to do

- No `localStorage` yet — a refresh will lose data, which is expected at this card.
- Do not implement status/priority changes or delete.
- Do not store derived lists in state; sort during render.
- No validation libraries.

## Done when

- Submitting a valid assignment adds a card to the list.
- Invalid submits are blocked with a readable inline message.
- The counter line updates with real values.
- The list is displayed in sorted order.
- Empty state returns after all items are removed (not possible yet — confirm it shows on first load).

## Verification steps

1. `npm run dev` → page loads with the empty state (no samples).
2. Add "Lab 3 report", course "CS201", due date today → card appears.
3. Submit with an empty title → blocked with a visible message.
4. Add a second item with an earlier due date → it sorts above the first.
5. Console has zero errors.

Design check: added cards use the `design.md` card style and keep mobile stacking intact at 360px.

## Localhost test before continuing

After this card, the learner should test:

- Adding an assignment with title, course, and due date makes a card appear.
- Leaving the title empty blocks the add and shows a message.
- A second earlier-dated assignment appears above the first.
- Refreshing loses the items (expected — storage comes next card).

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after add works and sorting is visible. Do not add persistence or row controls.

## Status

Done — 2026-12-01. Added `lib/assignments.js` (STATUSES, PRIORITIES, makeId, createAssignment, sortAssignments, todayLocalDate, isOverdue); `App` holds `assignments` state with functional add; `AssignmentForm` converted to controlled inputs with inline validation and reset. Samples removed. `npm run build` passes. Learner localhost QA pending.
