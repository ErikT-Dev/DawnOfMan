# Frontend (module: desktop-web)

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

### FE-01 The design is a visual reference; the spec wins
The design shows how screens look. What screens show and do is defined by `harness/spec/`. Where
the design and the spec contradict each other, the spec wins, every time; known differences are
listed in the spec.
**Why:** a design drawn once falls behind a spec that keeps changing; old texts in it must not
turn back into behaviour.
**Enforced by:** judgment.

### FE-02 The client renders, the server decides
The UI displays the latest view from the server and sends intents. It never computes legality or
outcomes; any "can I do this" hint comes from data in the view.
**Why:** client-side rules drift from server rules and mislead the user.
**Enforced by:** dependency-cruiser (with `multiplayer`: the client cannot import `src/rules/`).

### FE-03 One store for server state
The current view, connection status and pending actions live in a single store. Components read
from it; they do not keep their own copies of server state.
**Why:** duplicated state shows stale data after a resync.
**Enforced by:** review.

### FE-04 Optimistic UI is explicit
If an action is shown before the server confirms it, it is marked pending and rolled back on
rejection, with the rejection reason shown to the user.
**Why:** silent rollbacks look like the site ignoring the user.
**Enforced by:** e2e test for a rejected action.

### FE-05 Desktop browsers only
Design for a desktop or laptop browser with mouse and keyboard. The site must be fully usable
from 1280×720 up to 2560×1440 without horizontal scrolling. Lists that can grow without bound
stay usable at any length (overlap, scroll or zoom), with click targets at least 24×24 CSS px.
Below 1280 px wide, show a clear "please use a larger screen" message instead of a broken
layout. No mobile layout and no installable app.
**Why:** the screens show a lot of information at once; a phone layout would cut it down too far.
**Enforced by:** Playwright screenshots at 1280×720, 1920×1080 and 2560×1440.

### FE-06 Accessible controls
Interactive elements are real `button`s or have proper roles and labels. Every item a user acts
on has an accessible name. Everything works by keyboard. Respect `prefers-reduced-motion`.
**Why:** accessible names are also what tests select by.
**Enforced by:** `eslint-plugin-jsx-a11y` · Playwright `getByRole` selectors · axe check.

### FE-07 Components
Function components only. One component per file. Components over ~150 lines get split. Props are
typed with a named `Props` type in the same file. No business logic in components; put it in
hooks or pure functions.
**Why:** small components stay testable and replaceable.
**Enforced by:** ESLint `max-lines` · `react/no-multi-comp`.

### FE-08 Styling
CSS Modules or a single agreed approach; no inline style objects except for dynamic values like
positions. Colours, spacing and fonts come from design tokens in one file.
**Why:** one visual system keeps a no-designer project consistent.
**Enforced by:** review.

### FE-09 Bundle size
Keep the initial download within `harness/budgets.yaml`. Lazy-load anything not needed for the
first screen. Ask before adding any UI library.
**Why:** slow first loads lose users before they start.
**Enforced by:** `size-limit` in `npm run check`.

### FE-10 Testable UI
Select elements in tests by role and accessible name, never by CSS class or DOM structure. Add
`data-testid` only when no accessible name exists.
**Why:** tests should survive restyling.
**Enforced by:** ESLint `testing-library/prefer-screen-queries` · review.

### FE-11 Text colours are checked on solid backgrounds
Strong accent colours are often too dark for text on dark panels; text uses a light tint of the
colour, and an icon carries the full colour. Axe cannot measure text over semi-transparent
panels on a photo and passes it, so contrast problems show up only where a background is solid.
**Why:** a solid background once revealed 3.5:1 contrast that axe had passed everywhere else.
**Enforced by:** axe in the browser tests · judgment for text over pictures.

### FE-12 Run the browser tests locally with two workers
On a 4-core machine, Playwright's default worker count overloads a local `workerd` ("Network
connection lost"), and tests time out. Run `npx playwright test --workers=2` locally. GitHub runs
the suite as configured and is the judge.
**Why:** the same failures appeared before and after a change, so they came from load, not code.
**Enforced by:** judgment.

### FE-13 Reopening a link in a browser test needs a real navigation
`page.goto` to a link that differs from the current address only after `#` does not reload the
page, so the app never reads the link again. Go to `about:blank` first.
**Why:** a test reopening a link silently tested the old page.
**Enforced by:** judgment.

### FE-14 Browser test files import `test` from `e2e/test.ts`
A spec file imports `test` from `./test`, not from `@playwright/test`; that fixture closes every
window the test opened with `browser.newContext` when the test ends. Playwright does not close
those itself, so they stay connected for the rest of the worker's run.
**Why:** windows left open slowed GitHub's 2-core runners until late tests timed out.
**Enforced by:** judgment.

### FE-15 Hide SVG parts with CSS, not the `hidden` attribute
A part of an SVG drawing marked `hidden` still shows: browsers honour `hidden` only on HTML
elements. Give it a style rule (`svg [hidden] { display: none; }`), and look at every state of an
interactive figure in a browser before publishing it.
**Why:** an interactive figure showed all of its states at once, and the owner found it, not a
check.
**Enforced by:** judgment.
