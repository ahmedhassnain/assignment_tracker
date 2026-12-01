# Design Direction

## Design Inspiration URL

No getdesign.md page was available in this environment. Fallback direction chosen by the learner on 2026-12-01:

- **Base style:** Minimal + "Calm productivity app"
- **Theme modifier:** Neo-brutalist (explicitly to avoid the generic AI-generated look)

The inspiration is a *style direction only*. Nothing here is cloned from another brand.

## What We Borrow

- **Layout:** From "calm productivity app" — a single centered column, one job per screen band (title → add form → list), generous breathing room between the form and the list.
- **Spacing:** Calm, not cramped: large vertical gaps (32–48px) between page sections, but tight, precise spacing inside rows.
- **Color mood:** Off-white paper background with hard black ink; a single high-energy accent (yellow) reserved for the primary action; red reserved strictly for "overdue" warnings.
- **Typography feel:** Inter for readable UI text; Space Mono for headings, dates, counters, and small labels — a small, deliberate clash that reads as designed rather than templated.
- **Card/button style:** Neo-brutalist structure: 2px solid black borders, **hard offset shadows** (no blur), square-ish corners (2–4px), buttons that visibly "press down" on hover/active.
- **Mobile feel:** Form fields stack full-width; each row becomes a compact block with its controls on their own line.

## What We Do Not Copy

- **Brand/logo:** No real or fake company logos, no academy crests, no wordmarks from other products.
- **Content/copy:** No copied marketing text. All copy is written for this app.
- **Testimonials/stats:** No testimonials. No invented numbers ("10,000 students use this" is banned). The only count shown is a real count of the user's own items.
- **Photos/private identity:** No stock photos, no founder photos, no avatars.
- **Exact layout:** Not a clone of any specific product's screen; the arrangement is derived from the brief's user flow.

## Visual Mood

**Paper-and-ink, calm, structured, tactile, honest.**

## Layout Rules

### Page frame

- Single centered column, `max-width: 880px`, page padding `24px` desktop / `16px` mobile.
- Page background: paper `#F5F1E8`. The content sits directly on the page (no big white card wrapper around everything — brutalist layouts are honest about their plane).
- Three stacked bands, in this order:
  1. **Header band** — app name + one-line purpose + a small "local only" note.
  2. **Add form band** — titled "Add an assignment"; a bordered block with the five fields and the primary button.
  3. **List band** — a small counter line, then the assignment rows, or the empty state.

### Header band

- App name in Space Mono, `clamp(1.75rem, 5vw, 2.5rem)`, black, tight tracking.
- One-line purpose directly under it, Inter, `1rem`, muted ink `#3F3A33`, max ~60ch.
- A small mono label in the top-right or under the subtitle: `SAVED IN THIS BROWSER ONLY` — this is the refresh-proof disclosure, always visible, not a tooltip.
- Thin 2px black rule under the whole header band separating it from the form.

### Add form band

- Titled with a mono label (`ADD AN ASSIGNMENT`) above a bordered block.
- Field order: **Title** (full width) → **Course** | **Due date** (side by side ≥ 640px, stacked below) → **Status** | **Priority** (side by side ≥ 640px, stacked below) → **Add assignment** button.
- Every input has a visible text label above it (never placeholder-only).
- The whole block has a 2px black border and a 4px×4px hard shadow offset; no blur, no radius above 4px.
- Defaults: status `Not started`, priority `Medium`. Date field empty (required).

### List band

- Counter line in mono, small: `5 ASSIGNMENTS · 2 OVERDUE` (real numbers only).
- Rows are cards with 2px black borders, hard offset shadow, separated by 12px gaps.
- Sort order (from `architecture.md`): due date ascending → priority high→low → creation order.
- One row hierarchy (desktop):
  - Line 1: **Title** (Inter, 600, ~1.05rem) with an `OVERDUE` chip at the end when applicable.
  - Line 2: Course (upper-case mono-ish label, muted) · `DUE 2026-12-04` in mono.
  - Line 3: Status dropdown | Priority dropdown | Delete button, right-aligned.
- Done items: title gets a line-through and 60% opacity; the whole row loses its shadow depth (shadow offset reduces to 1px) — a tactile "settled" cue, not a color change.

### Empty state

- A single bordered block in the list area, centered text:
  - mono heading `NOTHING DUE YET`
  - one Inter line: "Add your first assignment above. It stays in this browser, even after a refresh."
- No illustration, no emoji. Optionally one decorative element is allowed: a 2px black dashed inner border.

### Refresh proof visibility

- The `SAVED IN THIS BROWSER ONLY` label in the header stays visible at all times.
- After any change, the counter line updates immediately so a refresh comparison is obviously verifiable.

## Color / Contrast Rules

Exact tokens (only these colors ship):

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F5F1E8` | Page background |
| `--ink` | `#111111` | Text, borders, hard shadows |
| `--ink-muted` | `#3F3A33` | Secondary text (must still pass contrast on paper) |
| `--accent` | `#FFD43B` | Primary button fill only |
| `--danger` | `#FF4D4D` | Overdue chip / overdue date text only |
| `--surface` | `#FFFFFF` | Card and form block fill |

Rules:

- Text is black on paper or white/black on surfaces — never gray-on-gray.
- Yellow is **only** the primary action; it never becomes a background wash, heading color, or decoration.
- Red is **only** overdue; it never decorates, never marks priority.
- Priority is expressed by a bordered chip (low = plain border, medium = single border + bolder weight, high = black-filled chip with white text) — no extra colors.
- All borders are `2px solid var(--ink)`. No 1px hairlines except inside form fields' helper text.
- Hard shadows: `4px 4px 0 var(--ink)` for cards/blocks, `2px 2px 0 var(--ink)` for small controls. Never a blurred shadow.

## Typography Feel

- **Inter** — body text, input values, row titles, empty-state sentence.
- **Space Mono** — all headings, the counter line, dates, field labels, chips, button text.
- Mono labels are `0.75rem`, `letter-spacing: 0.08em`, uppercase.
- Line height 1.5 for Inter body, 1.2 for mono headings.
- Weights used: 400, 600, 700. No 100/200, no italics except the "local only" caveat if needed (prefer no italics).
- Both fonts loaded from Google Fonts with `display=swap` and a system-font fallback stack, so it still looks acceptable offline.

## Component Style

- **Buttons:**
  - Primary (`Add assignment`): yellow fill, 2px black border, `2px 2px 0` black shadow, mono uppercase label, square 2px radius. Hover: shadow grows to `4px 4px 0` and the button nudges `-1px,-1px`. Active: shadow collapses to `0 0 0` and the button nudges `+2px,+2px`.
  - Delete: white fill, 2px black border, mono uppercase `DELETE` — never a bare red "×" (red is reserved for overdue). Hover fills black with paper text.
- **Cards:** white fill, 2px black border, `4px 4px 0` shadow, `2px` radius, `16px` padding.
- **Inputs:** white fill, 2px black border, `2px` radius, mono value text, `10px 12px` padding. Focus: `outline: 3px solid var(--ink); outline-offset: 2px` (visible, no glow, no color change).
- **Status chips:** bordered mono pills for status; handled by the row's dropdown rather than a chip, except `OVERDUE`, which is a solid `--danger` chip with black text and a 2px black border.
- **Dropdowns:** native `<select>` styled to match inputs (same border, radius, mono text, custom arrow drawn with CSS — no icon library).

## Mobile Rules

At `≤ 640px`:

- Form grid collapses to a single column; each field full width; the Add button full width.
- Each row becomes a stack: title (wraps up to 2 lines) → course · due date → controls row. Controls are `display: flex; gap: 8px` and wrap if needed.
- Dropdowns and Delete each min-height `44px` (tap target).
- Header subtitle capped to 2–3 lines; the "local only" label moves below the subtitle.
- No horizontal scrolling at `360px` width. Borders and shadows stay; shadow offsets drop to `3px` on mobile so edges don't clip.
- Cards never shrink text below `0.875rem`.

## Accessibility Basics

- Body text contrast ≥ 4.5:1 against paper/surface; `--ink-muted` `#3F3A33` on `#F5F1E8` passes (~10:1).
- Visible focus ring on every interactive element (`outline: 3px solid var(--ink); outline-offset: 2px`); never `outline: none` without a replacement.
- Every input has a real `<label for>`; the date input has `aria-describedby` pointing to its format hint.
- Delete buttons have an accessible name including the assignment title (`aria-label="Delete <title>"`), because "DELETE" alone is ambiguous when repeated.
- Overdue is announced in text inside the chip, not color alone (chip contains the word `OVERDUE`).
- Live region: the counter line is `aria-live="polite"` so changes are announced.
- Form errors (e.g. missing title) are shown in text next to the field, not by border color alone.
- Respect `prefers-reduced-motion`: hover/active nudges are ≤ 120ms and can be removed entirely.
- Tap targets ≥ 44px on mobile.

## Anti-Slop Rules

- No fake logos.
- No fake testimonials.
- No fake stats — the only number on screen is the user's real item/overdue count.
- No "lorem ipsum" in the final proof.
- No gradients anywhere (including button hovers), no glassmorphism/blur, no soft blurred shadows, no glow effects.
- No purple/blue "AI" gradient. Palette is strictly paper / ink / yellow / red / white.
- No emoji used as icons; no icon library — text labels only.
- No rounded 12px+ "friendly SaaS" cards; radius stays ≤ 4px.
- No stock photos, no illustrations of people, no abstract blobs.
- No generic marketing headline ("Empower your academic journey"); headings are plain and literal.
- One clear primary action on the page: **Add assignment**.
- Readable on phone width; no horizontal scroll at 360px.
- No decorative animation; motion only as 120ms press feedback.
- No dark-mode toggle, no theme switcher — one committed visual identity.

## Design Verification Checklist

- [ ] The first screen reads paper-and-ink + calm, with a yellow primary button as the only bright accent.
- [ ] Due date and override state are visible at a glance without clicking.
- [ ] The counter line reflects real numbers and updates on every change.
- [ ] "SAVED IN THIS BROWSER ONLY" is visible without scrolling on a desktop first screen (and near the top on mobile).
- [ ] Overdue is communicated by the word OVERDUE plus red, not color alone.
- [ ] At 360px width the form, rows, and delete control are all reachable and readable with no horizontal scroll.
- [ ] All three dropdowns/inputs share one consistent border/radius/focus treatment.
- [ ] Nothing clones another brand and nothing shows fake claims or generic AI decoration.
- [ ] Compare against the target palette: zero accidental purples, blues, or gradient backgrounds shipped.
