# Phase 01: Toolchain

Status: done

## Goal

Every check the project's modules bring runs in `npm run check` and on GitHub, the harness runner
plays scenarios, and a first page is deployed to the live site by the Deploy workflow.

## Covers

No game or site rule. This phase builds the checks every later phase is measured by.

## Builds

1. The module parts set aside in Q1: `wrangler.jsonc` (a Worker serving the client's assets, a
   SQLite-backed Durable Object class for rooms, a D1 database with an empty first migration),
   Vite for the client, Vitest projects for the engine, the server and the client with coverage
   on `src/rules/`, Playwright with `e2e/test.ts`, size-limit, and the layer `tsconfig` files in
   `typecheck` and ESLint.
2. The layer checks: dependency-cruiser enforcing AR-01 on the empty `src/` layout (`rules/`,
   `shared/`, `bots/`, `hosts/`, `client/`, `server/`), and the purity rules of AR-02 in
   `src/rules/`.
3. The harness runner wired in: the kit's runner (`kit/tools/harness-runner/`) with this
   project's `HarnessSetup` (`harness/HARNESS.md`, "The harness runner"): drivers that play game
   scenarios against the engine and site scenarios against the server with a test clock, storage
   and email (each reporting "not yet" for the steps it cannot run yet), the budget limits, and
   the project checks (the simulator's invariants and the budget measurements). `kit.json`
   `harness.command` names the command that runs it. It takes what must pass from
   `harness/required.yaml` and the phase table, shows everything else as "not yet" or "passes,
   not yet required", and writes `harness/report.html`. `npm run check` runs it as an ordinary
   run; `npm run harness:phase-end` is the phase-end run.
4. A first page: the client shows the game's name and the message for a screen under 1280
   pixels wide; the Worker serves it. A browser test opens it at 1280×720, 1920×1080 and
   2560×1440 and runs the axe check.
5. The workflows: the GitHub branch check runs `npm run check` as a phase-end run and the
   browser tests; `npm run deploy` verifies the owner's approval of protected files first
   (`verifyProtectedTool.ts --required`, the `cloudflare` module's "Project setup"); the Deploy workflow applies D1 migrations, deploys, and checks the live page's own
   text (CF-08). `docs/enforcement.md` lists every check that is now enforced.

## Required scenarios

None: no rule is built yet.

**Measured from this phase:** budgets `check-time`, `initial-download`.

## What the owner can try

- The live site opens a page with the game's name; in a window under 1280 pixels wide it asks
  for a larger screen.
- `harness/report.html` lists every scenario, invariant and budget, each as "not yet", with the
  two budgets of this phase measured.

## Known gaps

Everything a player does comes from phase 02 on.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A deliberately broken import between layers, a `Math.random()` in `src/rules/` and a failing
  scenario each turn `npm run check` red (tried on a scratch branch, never committed).
- The runner fails in a phase-end run when a required entry of the phase in progress fails, and
  only reports it in an ordinary run.
- The Deploy workflow has deployed from master and the live page shows this phase's text.

## For the owner's approval

Written by the helpers.

- Approved (2026-12-11). Q24.1: names on Cloudflare: Worker `dawn-of-man`, Durable Object class `Room` (binding
  `ROOMS`, migration `v1`), D1 database `dawn-of-man` (binding `DB`) with an empty first
  migration. Other names were possible; all can be renamed while stored data may be wiped.
  Shows up in `wrangler.jsonc` and the live address.
- Approved (2026-12-11). Q24.2: the first page follows UI1.2 over the phase file: the heading "Dawn of Man" from 1280
  pixels wide, and under 1280 only "Dawn of Man needs a larger screen. Please use a browser
  window at least 1280 pixels wide." (wording chosen here). Shows up on the live page.
- Approved (2026-12-11). Q24.3: `initial-download` is checked by size-limit and `check-time` by a timer around `npm run
  check` that fails a local run over 5 minutes; the harness lists both as checked elsewhere and
  reports their values. Shows up in `harness/report.html` and the check's output.
- Approved (2026-12-11). Q24.4: the project's harness setup, drivers and checks live in `tools/harness/`, run through
  Vitest; `kit.json` `harness.command` names the command.
- Approved (2026-12-11). Q24.5: the Deploy workflow checks the live page's own text at the address `wrangler deploy`
  prints, or `kit.json` `liveUrl` once set.
- Approved (2026-12-11). Q24.6: one Cloudflare API token with Workers Scripts edit, D1 edit, Turnstile edit and
  Account Analytics read, for the whole plan (decided by the owner, 2026-12-11); the account id
  stays in `deploy.yml` (Q3).
- Approved (2026-12-11). Q25.1: dev dependencies `wrangler` 4.168.0 and `@cloudflare/vitest-plugin` 1.9.2, the
  newest matching releases at least 14 days old, 0 KB in the client bundle. Shows up in
  `package.json`.
- Approved (2026-12-11). Q25.2: the engine type check (`tsc -p tsconfig.engine.json`, and `tsconfig.engine.json` in
  ESLint) is wired in by the helper that adds the first file to `src/rules/`, `src/bots/` or
  `src/shared/`: with those folders empty it fails. Other option: a placeholder file. Shows up in
  `package.json` `typecheck` and `eslint.config.js`.
- Approved (2026-12-11). Q25.3: protected changes for the server toolchain: `tsconfig.json` leaves out `src/server/`
  (it needs the Workers types); new `tsconfig.server.json` (server code and its tests);
  `eslint.config.js` reads `src/server/` with it and allows the Worker entry's default export;
  `vitest.config.ts` has the `engine` and `server` projects and coverage thresholds on
  `src/rules/`; `package.json` `typecheck` runs `typegen` first and then the server check;
  `knip.json` ignores the dependency name `cloudflare` (knip reads `cloudflare:workers` as that
  npm package).
- Approved (2026-12-11). Q25.4: until the owner creates the D1 database, `wrangler.jsonc` carries the local-only id
  `00000000-0000-4000-8000-000000000000`; `compatibility_date` is `2026-11-23`.
- Approved (2026-12-11). Q26.1: dependencies `react` and `react-dom` 19.3.1 (about 68 KB gzipped of the 200 KB
  `initial-download` budget) and dev dependencies `vite` 8.4.0, `@vitejs/plugin-react` 6.3.0,
  `@types/react` 19.3.3, `@types/react-dom` 19.3.0, `@testing-library/react` 16.3.3,
  `@testing-library/dom` 10.4.2 (its required peer), `jsdom` 31.0.1, `size-limit` and
  `@size-limit/file` 14.3.0: the newest releases at least 14 days old. Shows up in
  `package.json`.
- Approved (2026-12-11). Q26.2: protected changes for the client toolchain: new `.size-limit.js` (the kit's, with the
  budget id `initial-download`); `package.json` `typecheck` runs `tsc -p tsconfig.client.json`,
  `check` ends with `size`; `tsconfig.json` gains the DOM libraries, JSX, the Vite types and
  `e2e`; `eslint.config.js` reads `src/client/` with `tsconfig.client.json`;
  `vitest.config.ts` has the `client` project (jsdom).
- Approved (2026-12-11). Q27: dev dependency `dependency-cruiser` 18.9.0, the newest release at least 14 days old,
  0 KB in the client bundle; protected change: `package.json` gains the `arch` script
  (`depcruise src`), run in `check` after `lint`. Shows up in `package.json`.
- Approved (2026-12-11). Q28: the harness runs from `tools/harness/runProjectHarness.test.ts` under its own Vitest
  config; the drivers handle no field or step yet (every scenario "not yet"), and budget limits
  come from `budgets.yaml`. Protected changes: new `vitest.harness.config.ts`; `vitest.config.ts`
  `engine` project leaves the harness file out; `kit.json` `harness.command` is `vitest run
  --config vitest.harness.config.ts`; `package.json` `check` runs `npm run harness` after
  `harness:check`. Other option: a Vitest project that `npm run test` would also run. Shows up in
  `harness/report.html` and the check's output.
- Approved (2026-12-11). Q29: protected changes: `package.json` `check` is now `node tools/check/checkTool.ts`, a new
  check script that runs the same steps in the same order, prints the time taken and fails a
  local run over the `check-time` budget (5 minutes); after a green check it saves the check
  time and the initial download for the harness report. `check-time` and `initial-download` are
  "checked elsewhere" in the harness. Other option: a timer around the old `&&` chain. Shows up
  at the end of the check's output and in `harness/report.html`.
- Approved (2026-12-11). Q30: the first page and its browser test. The larger-screen message is split into the
  heading "Dawn of Man needs a larger screen." and the text "Please use a browser window at least
  1280 pixels wide." (same words as Q24.2), because the axe check needs a level-one heading; the
  client reads the width with a media query and shows either the heading or the message. Design
  tokens in `src/client/styles/designTokens.css` with the approved design's colours; its
  fonts are named but not loaded yet. Dev dependencies `@playwright/test` and
  `playwright-core` 1.65.1, `@axe-core/playwright` 4.14.1, 0 KB in the client bundle.
  Protected change: new `playwright.config.ts` (the kit's starter); `package.json` gains
  `dev` and `e2e`. Shows up on the live page and in `package.json`.
- Approved (2026-12-11). Q31: the project deploys to its own Cloudflare account, made by the owner with the
  project's Google account. Claude puts that account's id into `deploy.yml` in place of
  Q3's (protected change) and creates the D1 database itself. Options: the owner's shared
  account. Why: its own free daily limits (CF-02). Shows up in `deploy.yml` and
  `wrangler.jsonc`.
- Approved (2026-12-11). Q32: the workflows. Protected changes: `check.yml` gains a browser-test job (install
  chromium, local D1 migrations, `npm run e2e`; uploads `continue-on-error`); `deploy.yml`
  applies D1 migrations before `wrangler deploy` and then checks that the live page serves the
  bundle just built (its hashed script name and "Dawn of Man"), at `kit.json` `liveUrl` or the
  address `wrangler deploy` prints; `package.json` gains `deploy`; `deploy.yml` carries the
  project's own account id (Q31). Other option for the live check: a text named per phase in
  the workflow. Shows up in the GitHub runs.
- Approved (2026-12-11). Q29.4 (review finding F1): protected changes: `package.json` `check` names every step itself
  (`node tools/check/checkTool.ts "npm run protected" ... "npm run size"`), the launcher runs its
  arguments, and `tools/check/CHECK_STEPS.ts` is deleted, so the protection tool tracks every
  check script again; `kit.json` `protectedPaths` gains `tools/check/`, `tools/harness/` and
  `vitest.harness.config.ts`. Other option: protect only the launcher's folder (the scripts it
  calls would still change unseen). Shows up in `npm run protected`.
- Approved (2026-12-11). Q30.5 (review finding F2): `package.json` `e2e` is `playwright test`, without
  `--pass-with-no-tests`, so a missing spec file fails the browser tests. Shows up in the
  browser-tests job.
- Approved (2026-12-11). Q30.6 (review finding F3): protected change: `check.yml` ignores pushes that change only
  `harness/screens/**`, as `deploy.yml` does. Other option: a branch check for every
  screenshot commit. Shows up in the GitHub runs.

## Waiting for the owner

Written by the starter. Needed only by the deploy at the end of the phase (and the D1 id by
item 5); every other item goes on without them.

1. **A Cloudflare API token as the GitHub secret `CLOUDFLARE_API_TOKEN`** (the Deploy workflow
   deploys with it, and Claude uses it for Turnstile in phase 11 and the analytics in phase 15;
   Q24.6). The project has its own Cloudflare account, made by the owner on 2026-12-11 with the
   project's own Google account (Q31). Steps: in that account's dashboard, Account settings →
   Account API tokens → Create a token → the "Edit Cloudflare Workers" template; add the
   permissions Account → D1 → Edit, Account → Turnstile → Edit and Account → Account Analytics
   → Read; No expiration; no IP filtering; Review token, Create, and copy it. Then on GitHub,
   the repository `DawnOfMan` → Settings → Secrets and variables → Actions → New repository
   secret, name `CLOUDFLARE_API_TOKEN`, paste the token, Add secret. Claude checks: `gh secret
   list` shows `CLOUDFLARE_API_TOKEN`.
   Done (2026-12-11): `gh secret list` shows `CLOUDFLARE_API_TOKEN`.
2. **`wrangler login` on the project's account.** Steps: at the `!` prompt, `npx wrangler
   login`, and allow it in the browser while signed in with the project's Google account.
   Claude checks: `npx wrangler whoami` names the project's account. Claude then does the rest
   itself (Q31): reads the account id and puts it into `deploy.yml` in place of the one Q3
   wrote, runs `npx wrangler d1 create dawn-of-man`, and puts the database id into
   `wrangler.jsonc`. Until then `wrangler.jsonc` carries a local-only id, which works for
   `wrangler dev` and the tests but not for a deploy.
   Done (2026-12-11): `npx wrangler whoami` names the project's account
   `a49d645f64ce156feaa9d086af03fc46`, now in `deploy.yml`; the D1 database `dawn-of-man`
   (`215ae754-133b-488d-aa67-5db0f37967ab`, region EEUR) is in `wrangler.jsonc`.
3. **The live address in `kit.json` `liveUrl`** after the first deploy. Nothing to do unless you
   want a different address: Claude reads `https://dawn-of-man.<subdomain>.workers.dev` from
   the Deploy run's log and writes it in. Claude checks: the address opens the page.
   Done (2026-12-11): `https://dawn-of-man.dawnofman.workers.dev`, in `kit.json`; the Deploy
   run 48782449636 checked the live page.
4. **A workers.dev subdomain for the project's account** (found by the first deploy, run
   48782449636, 2026-12-11: wrangler stops with "You need to register a workers.dev subdomain").
   The name becomes part of the live address `dawn-of-man.<name>.workers.dev` and is the owner's
   to choose. Steps: Cloudflare dashboard, signed in with the project's Google account, Workers &
   Pages, Account details or "Your subdomain", Change/Set up, enter the name. Claude checks:
   reruns the Deploy run (`gh run rerun 48782449636 --failed`), and then does item 3.
   Done (2026-12-11): the owner chose `dawnofman`; Claude registered it through the API with
   the owner's `wrangler login`. The first rerun deployed but its live check failed while the
   new subdomain's certificate was issued; the second rerun passed.

## Progress

Written by the starter. Builders: the kit module setup steps quoted below come from each
module's `MODULE.md` "Project setup" (DevKit 2.1.0); Q1 lists the files set aside to copy from
the kit's `desktop-web` starter (`playwright.config.ts`, `e2e/test.ts`,
`src/client/testing/cleanUpAfterEachTest.ts`, `.size-limit.js`) and the files already kept
(`.dependency-cruiser.cjs`, `tsconfig.engine.json`, `tsconfig.client.json`, the workflows).
No placeholder code (Q1): every file added does real work. Each new dependency gets a line in
`open-questions.md` (WF-09: pinned, at least 14 days old, purpose, client bundle size) and under
For the owner's approval; each changed protected file too (WF-04).

- [x] **1.1 Engine and server toolchain** (large). `wrangler.jsonc` with the Worker
  `dawn-of-man`, `compatibility_date`, `./dist/client` as assets, the `Room` SQLite Durable
  Object class bound as `ROOMS` (migration `v1`, `new_sqlite_classes`) and the D1 binding `DB`
  to `dawn-of-man` with `migrations_dir: "migrations"` and an empty `migrations/0001_initial.sql`
  (Q24.1). The D1 id is a local-only one until the owner creates the database (Waiting 2).
  `src/server/` holds the Worker entry and the `Room` class, doing only what this phase needs
  (serving assets; the room answers nothing yet). `tsconfig.server.json` (module
  `cloudflare-durable-objects`), in `typecheck` and ESLint `tsconfigProjects`;
  `tsconfig.engine.json` in `typecheck` and ESLint (module `multiplayer`). Scripts: `typegen`
  (first in `typecheck`), `db:migrate:local`, `db:migrate:remote`. Vitest projects: `engine`
  (Node; `src/rules`, `src/bots`, `src/shared`, `tools`; coverage thresholds on `src/rules/`
  95% lines, statements, functions, 90% branches) and `server` (`cloudflareTest` with
  `./wrangler.jsonc`; `src/server/**/*.test.ts`; creates `dist/client` first, CF-07). Dev
  dependencies `wrangler`, `@cloudflare/vitest-plugin`. CF-05: nothing at module top level.
  Done (2026-12-11). Differs: `tsc -p tsconfig.engine.json` is not in `typecheck` and
  `tsconfig.engine.json` not in ESLint yet: both fail while the engine folders are empty (Q25.2).
  `tsconfig.json` now leaves out `src/server/` (Q25.3). The server test
  `src/server/worker.test.ts` checks the Worker answers an unknown path with 404.
  For later items: the first file added to `src/rules/`, `src/bots/` or `src/shared/` (item 2's
  scratch try does not count) comes with `tsc -p tsconfig.engine.json` in `typecheck` and
  `./tsconfig.engine.json` first in ESLint `tsconfigProjects`. Run `npm run typegen` after any
  `wrangler.jsonc` change. Server tests use `exports` from `cloudflare:workers` (not the
  deprecated `cloudflare:test` `SELF`). Specific `tsconfig` files go before `./tsconfig.json`
  in ESLint `tsconfigProjects` (the first that includes a file is used).
- [x] **1.2 Client toolchain** (large). Vite with React (`vite.config.ts`, `build` script),
  `react`, `react-dom` and the `desktop-web` dev dependencies (Vite, plugin-react, testing
  library, jsdom, size-limit with `@size-limit/file`); `tsconfig.json` and
  `tsconfig.client.json` changes from the `desktop-web` setup, `tsc -p tsconfig.client.json` in
  `typecheck`, ESLint `tsconfigProjects` and `testFiles`; the Vitest `client` project (jsdom,
  the setup file `src/client/testing/cleanUpAfterEachTest.ts`, `src/client/**/*.test.tsx`,
  `src/hosts/**/*.test.ts`); `.size-limit.js` with the `initial-download` limit of 200 KB
  gzipped (`harness/budgets.yaml`), `size` last in `check`. The client entry can be the first
  page's shell; its content is item 4. No Three.js yet.
  Done (2026-12-11). Differs: `@testing-library/dom` added as the required peer of
  `@testing-library/react` (Q26.1). `index.html` is at the project root; `src/client/main.tsx`
  mounts `App`, which shows the heading "Dawn of Man" (tested in `src/client/App.test.tsx`).
  `tsconfig.client.json` already matched the kit's. Size now 67.67 KB of 200 KB.
  For later items: `npm run size` (last in `check`) runs `vite build` into `dist/client` with
  a manifest; `.size-limit.js` follows the entry's imports, so a lazily loaded screen stays out
  of `initial-download`. Item 4 changes `App` (and its test) for the narrow-screen message.
- [x] **2 Layer checks** (small). `arch` script (`depcruise src`) in `check` after `lint`, with
  `dependency-cruiser` and `.dependency-cruiser.cjs` as kept (AR-01). The AR-02 purity rules
  are already in `kit/eslint/multiplayerConfig.js`; check they apply to `src/rules/`. Try on a
  scratch branch, never committed (exit criteria): a `client` → `rules` import and a
  `Math.random()` in `src/rules/` each turn `npm run check` red. Record the result in this note.
  Done (2026-12-11). `dependency-cruiser` 18.9.0 added (Q27). `.dependency-cruiser.cjs` and the
  kit's `multiplayerConfig` purity rules needed no change. Tried on a scratch branch, never
  committed: a `src/client/` file importing `src/rules/` failed `npm run check` at `arch`
  (`client-imports-only-shared-and-hosts`); a `Math.random()` in `src/rules/` failed it at
  `lint` (`no-restricted-properties`), each on its own.
- [x] **3.1 Harness runner wired in** (large). `tools/harness/` (Q24.4): the project's
  `HarnessSetup` for `kit/tools/harness-runner/runHarness.ts` (`harness/HARNESS.md`, "The
  harness runner"), a game driver (against the engine) and a site driver (against the server,
  with a test clock, storage and email), each naming the fields and steps it handles and
  reporting "not yet" for the rest (in this phase almost everything; see
  `harness/scenario-format.yaml`), budget limits from `harness/budgets.yaml`, and
  `runProjectChecks` with the simulator's invariant checks (none can run before phase 02) and
  budget measurements. `kit.json` `harness.command` set (protected). `npm run check` runs it
  as an ordinary run; `harness:phase-end` exists already. Exit criteria, tried on a scratch
  branch: a failing scenario turns `npm run check` red, and a failing required entry of the
  phase in progress fails a phase-end run but is only reported in an ordinary run.
  `harness/report.html` lists every scenario, invariant and budget.
  Done (2026-12-11). Differs: the harness has its own Vitest config `vitest.harness.config.ts`
  (Q28.1); both drivers handle nothing yet and fake clock, storage and email wait for the first
  site step (Q28.2). Tried on a scratch branch, never committed: a failing required scenario
  without a phase turned `npm run check` red at `harness`; in phase `"01"` it was only reported
  ("fails, not yet required") in an ordinary run and failed `npm run harness:phase-end` (Q28.5).
  For later items: a phase-end run now fails only on `initial-download` and `check-time` ("no
  check yet"), which item 3.2 lists in `budgetsCheckedElsewhere` in
  `tools/harness/createHarnessSetup.ts`. Phase 02: every step's kind is `do` for the kit's
  runner (Q28.4); settle it before the game driver handles steps.
- [x] **3.2 Check timer and the phase's budgets** (small). Q24.3: `npm run check` runs its
  steps through a Node launcher in `tools/` that prints the time taken and fails a local run
  (not `CI`) over 5 minutes (`check-time`); the `HarnessSetup` lists `check-time` and
  `initial-download` under `budgetsCheckedElsewhere` with where, and reports measured values
  when available. Both are required in phase 01 (`required.yaml`), so a phase-end run must show
  them as checked. The launcher is a check script (protected).
  Done (2026-12-11). The launcher is `tools/check/checkTool.ts` with its steps in
  `tools/check/CHECK_STEPS.ts` (Q29). The harness shows the values of the last green check
  (`node_modules/.cache/check/measurements.json`): now 0.53 minutes and 67.67 KB. A phase-end
  run passes. For later items: a new check step goes into `CHECK_STEPS`, not into the `check`
  script. Changed by review finding F1: `CHECK_STEPS` is gone; a new check step goes into the
  `check` script as one more `"npm run <step>"` argument of the launcher (Q29.4).
- [x] **4 First page and its browser test** (large). The client shows "Dawn of Man" as its
  heading from 1280 pixels wide and, under 1280, only the larger-screen message (Q24.2, UI1.1,
  UI1.2); the Worker serves it. Copy `playwright.config.ts`, `e2e/test.ts` from the kit's
  `desktop-web` starter; dev dependencies `@playwright/test`, `playwright-core`,
  `@axe-core/playwright`; `e2e` script. A browser test (importing `test` from `./test`, FE-14)
  opens the page at 1280×720, 1920×1080 and 2560×1440 (heading found by role and name, no
  horizontal scrolling, axe check) and at a width under 1280 (only the message). Design tokens
  in one file (FE-08). Run locally with `--workers=2` (FE-12), after checking port 8787 (CF-06).
  Done (2026-12-11). Differs: the message has a heading, "Dawn of Man needs a larger screen.", and
  the text "Please use a browser window at least 1280 pixels wide." (Q30.1: axe needs a level-one
  heading). `App` shows one or the other through `useIsScreenLargeEnough` (Q30.2). Tokens in
  `src/client/styles/designTokens.css`, CSS Modules for components (Q30.3). Browser test
  `e2e/firstPage.spec.ts`: 6 passed locally at the three sizes (`--workers=2`). `dev` script
  added (`vite build && wrangler dev`), which `playwright.config.ts` starts.
  For later items: the browser test saves `first-page-<size>.png` into `harness/screens/` (not
  committed; the finisher copies the branch check's). Item 5's browser-test job must run
  `npx playwright install chromium` (Playwright 1.65.1 uses chromium build 1255).
- [x] **5 Workflows, deploy script and enforcement** (large). `check.yml`: `npm run check` as a
  phase-end run (`KIT_HARNESS_RUN=phase-end`) and a browser-test job (`npm run
  db:migrate:local`, then the browser tests; artifact uploads `continue-on-error`, CF-09).
  `deploy` script: `verifyProtectedTool.ts --required && npm run check && wrangler deploy`
  (module `cloudflare`). `deploy.yml`: an "Apply database migrations" step (`npm run
  db:migrate:remote`) after Build and before Deploy, and the live-page check (Q24.5, CF-08).
  Mind the shell guard (`proposed-rules.md`, last entry): a shell command whose text names the
  approval file is denied, so edit the workflows with the file tools. Put the real D1 id into
  `wrangler.jsonc` if the owner has created the database (Waiting 2). `docs/enforcement.md`
  lists every check now enforced. Push the branch and see the Check workflow pass.
  Done (2026-12-11). Differs: the live check compares the live page with the bundle just built
  (its hashed script name, the title and "Dawn of Man" in the script) rather than a text named
  per phase (Q32.2). The browser tests run in their own job beside `npm run check` (Q32.1).
  Waiting 1 and 2 are done: `deploy.yml` carries the project's account id and `wrangler.jsonc`
  the real D1 id (Q32.5). Check run 48779609343 passed (check and browser-tests).
  For later items: the Deploy workflow has not run yet; the first deploy (the deployer) writes
  the `workers.dev` address it prints into `kit.json` `liveUrl` (Waiting 3). `docs/enforcement.md`
  lists the rules whose checks come in later phases.

### Finish

Written by the finisher, the coordinator and the fixers.

#### Finisher results

- `harness/required.yaml`: `initial-download` and `check-time` carry phase "01"; no other entry is of this phase.
- Local `npm run check` green (0.61 minutes, 68.5 KB of 200 KB) and `npm run harness:phase-end` green.
- Branch check run 48780067446 (commit ad65e0d, the last code commit; the later commits change only `docs/` and start no run): success, jobs check and browser-tests.
- Screenshots: that run uploaded no artifact (GitHub's artifact storage quota for the account was used up; the uploads are `continue-on-error`, so the jobs stayed green, CF-09), so they were taken locally (nothing on port 8787, `npx playwright test e2e/firstPage.spec.ts --workers=2`, 6 passed) into `harness/screens/firstPage.spec.ts/` at all three sizes.
- `docs/enforcement.md` already lists every check that applies; no change.

#### Review findings

From the phase reviewer (2026-12-11), at fd2b739. Verdict: ready after fixes.

- [x] **F1 (blocker).** The `check` launcher takes the check scripts out of WF-04 protection:
  `kit/tools/protection/checkScriptsOf.ts` follows `npm run X` in the `check` script, which now
  holds only `node tools/check/checkTool.ts`, so `typecheck`, `lint`, `arch`, `unused`, `dupes`,
  `secrets`, `harness`, `harness:check`, `test` and `size` can change unseen. `tools/check/`,
  `tools/harness/` and `vitest.harness.config.ts` are not protected either. Fix: name the steps
  in the `check` script itself (the launcher runs its arguments), add those paths to `kit.json`
  `protectedPaths`, record both under Q29 and For the owner's approval, and propose a `core`
  rule: the kit's tracker cannot follow a launcher script.
  Fixed: `check` names every step as an argument of the launcher (`node tools/check/checkTool.ts
  "npm run protected" ... "npm run size"`), `CHECK_STEPS.ts` is gone, and `kit.json`
  `protectedPaths` holds `tools/check/`, `tools/harness/` and `vitest.harness.config.ts`.
  `checkScriptsOf` now reaches `arch check dupes harness harness:check lint protected secrets
  size test typecheck typegen unused`, and `npm run protected` lists every file in
  `tools/check/` and `tools/harness/` and `vitest.harness.config.ts` as waiting for approval
  (Q29.4, a `core` proposal in `proposed-rules.md`).
- [x] **F2.** `e2e` is `playwright test --pass-with-no-tests`: a missing or misnamed spec file
  turns the browser-tests job green with nothing run (WF-06, TE-04). Fix: drop the flag; update
  Q30.5.
  Fixed: `e2e` is `playwright test` (Q30.5).
- [x] **F3.** Finisher results say the later commits changed only `docs/` and started no run;
  ed6698b added `harness/screens/` PNGs and started Check run 48780642272 (WF-02). Fix: record
  that run and its result; optionally add `harness/screens/**` to `check.yml` `paths-ignore`
  (protected; record it).
  Answered: run 48780642272 (ed6698b) was cancelled by the next push (the workflow cancels
  older runs of a branch), so it has no result. `check.yml` now ignores screenshot-only pushes
  (Q30.6). The fixer's push (cba6472) started Check run 48781621105: success, jobs check and browser-tests (the browser tests ran without `--pass-with-no-tests`).
- [x] **F4 (note).** Run 48780067446 uploaded no artifacts: GitHub's artifact storage quota was
  hit; `continue-on-error` kept the jobs green, as CF-09 intends. Fix: write the cause into the
  Finish note; optionally shorter retention or uploads only on failure.
  Answered: the cause is written into the Finisher results above. Retention is unchanged (reports
  and traces 3 days, screenshots 7): the finisher copies the screenshots soon after the run,
  but the quota is shared by every repository of the GitHub account (CF-02, CF-09), so shorter
  retention here would not clearly avoid it; uploads stay `continue-on-error`.
- [x] **F5.** `docs/enforcement.md` does not say the engine type check (Q25.2) is not wired in
  yet. Fix: add it to the "not yet" table, for phase 02.
  Fixed: `docs/enforcement.md` lists the engine type check (TS-01, AR-01) as missing until
  phase 02 (Q25.2).
- [x] **F6 (note).** The harness report shows `check-time` and `initial-download` from the last
  green local check and none on GitHub (Q29.2). Fix: none required; say it in the phase report,
  or regenerate the report after `size`.
  Answered: by design (Q29.2): the harness runs inside the check before the client is built,
  so the report shows the values of the last green local check, and on GitHub, where nothing
  was saved before, none; the timer and size-limit still check both budgets in every run. The
  releaser says so in the phase report.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 3 | 106,792 | 23 | done |
| Builder 1.1 | 6 | 108,955 | 36 | done |
| Builder 1.2 | 3 | 89,556 | 20 | done |
| Builder 2 | 2 | 81,317 | 15 | done |
| Builder 3.1 | 6 | 123,943 | 42 | done |
| Builder 3.2 | 3 | 89,692 | 19 | done |
| Builder 4 | 6 | 128,347 | 31 | done |
| Builder 5 | 7 | 102,587 | 41 | done |
| Finisher | 2 | 77,032 | 12 | done |
| Phase reviewer | 3 | 103,885 | 28 | done |
| Fixer F1-F6 | 5 | 94,779 | 27 | done |
| Releaser | 2 | 69,493 | 8 | done |
| Deployer | 2 | 66,698 | 8 | blocked |

## Report

Written by the releaser.

### What was built

A TypeScript toolchain that runs without any game code. The check launcher names every step, times the run and fails over 5 minutes. The server toolchain (Worker, `Room` Durable Object, D1 migration), the React and Vite client with the first page, design tokens and the larger-screen message, dependency-cruiser layer rules, and the harness runner with every scenario, invariant and budget listed ("not yet"; the two budgets of this phase measured). Playwright browser tests with an axe check, and the Check and Deploy workflows.

### What to try

- The live page opens with "Dawn of Man". Under 1280 pixels wide it asks for a larger screen.
- `harness/report.html` lists every scenario, invariant and budget as "not yet", with `check-time` and `initial-download` measured.
- The harness report shows `check-time` and `initial-download` from the last green local check, not from GitHub (Q29.2): the harness runs inside the check before the client is built. On GitHub it shows none. The timer and size-limit still check both budgets in every run.

### Differences from the phase file

The larger-screen message is split into a heading and a text (Q30). The engine type check is not wired in until phase 02 (Q25.2).

### Decisions

All are listed under For the owner's approval (Q24 to Q32, Q29.4, Q30.5, Q30.6), with the protected-file changes.

### Review findings

F1 to F6 are fixed or answered under Finish.

### Releaser check

Local `npm run check` green (0.53 minutes, 68.5 KB of 200 KB) and `npm run harness:phase-end` green after the fixes.
