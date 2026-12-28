# Enforcement map

Which tool enforces each rule. When a rule moves fully into a tool, its **Enforced by:** line
names that tool. Rules marked **judgment** or **review** have no automatic check; the phase
review checks them at the end of every phase.

## Tooling

`npm run check` runs every row marked "in check".

| Tool | Purpose | Status |
|------|---------|--------|
| TypeScript (`tsconfig*.json`, extending `kit/tsconfig.base.json`) | strict compiler flags | in check |
| ESLint (`kit/eslint/`) | style, size limits, naming, no comments, no suppressions, test rules | in check |
| Prettier | formatting | in check |
| knip | unused files, exports, dependencies | in check |
| jscpd | duplicated code | in check |
| secretlint | no secrets in the repository | in check |
| dependency-cruiser (`.dependency-cruiser.cjs`) | layer direction between `src/` folders, no circular imports (AR-01) | in check |
| ESLint purity rules (`kit/eslint/multiplayerConfig.js`) | no `Math.random()`, `Date.now()` or globals in `src/rules/` (AR-02) | in check |
| Vitest (`engine`, `server`, `client` projects) | unit and scenario tests; coverage thresholds on `src/rules/` | in check |
| Harness runner (`kit/tools/harness-runner/`, `tools/harness/`) | scenarios, invariants and budgets against `harness/required.yaml`; writes `harness/report.html` | in check (phase-end run on GitHub) |
| Simulator (`tools/simulator/`, run by the harness) | seeded bot games through the room's message handling with every measured invariant checked after every action, the leak test on every message, rows written per action (MP-08, MP-09, DO-03), alarm writes per turn (DO-04), estimated awake time (DO-08) | in check |
| Engine type check (`tsconfig.engine.json`) and the intent schemas in `src/shared/` | strict types and import limits for `src/rules/`, `src/shared/`, `src/bots/`; every intent parsed at the boundary (TS-01, AR-01, AR-08) | in check |
| Hostile client and host contract tests | `messages.yaml` scenarios (MP-10) and `GAME_HOST_CONTRACT` for `RemoteGameHost` (AR-04) | in check |
| Account route tests (`src/server/*.test.ts`) and `accounts.yaml` | account steps with a missing, forged, expired or another account's token and malformed input get an exact answer and change nothing they should not; no token, password or address reaches anyone but its owner (AC-03, AC-04) | in check |
| Check timer (`tools/check/checkTool.ts`) | a local `npm run check` within the `check-time` budget | in check |
| size-limit (`.size-limit.js`) | the `initial-download` budget (FE-09) | in check |
| glTF Validator (`npm run models`) | every model in `public/models/` is valid glTF (the harness's project checks measure the `game-assets` budget) | in check |
| Playwright with axe (`e2e/`) | the pages at 1280×720, 1920×1080 and 2560×1440, no horizontal scrolling, accessibility (FE-05, FE-06) | GitHub Check workflow; `npm run e2e` locally |
| GitHub Check workflow (`.github/workflows/check.yml`) | `npm run check` as a phase-end run and the browser tests on every branch push | on push |
| Deploy workflow (`.github/workflows/deploy.yml`) | protected files approved, checks passed, D1 migrations applied before `wrangler deploy`, the live page serves the new bundle (CF-08, D1-01) | on push to master |
| `npm run deploy` | protected files approved and `npm run check` green before a deploy from this computer (WF-04) | on deploy |
| `npm run release` (`tools/release/`) and the "Site secret" workflow | maintenance on before a deploy and off after one that succeeded; nothing starts without a passed Check run of the same code, or while the push, a running deploy, the approval of protected files or either copy of the site's secret would make it fail (Q178, Q183) | on release |
| Rulebook check (`tools/rulebook/`, run by the harness check) | the published rulebook page and its tech pictures match the spec and the repository (`docs/rulebook/published.json`) | in check |
| Tech picture tests (`tools/tech-pictures/`, `tools/rulebook/buildRulebookPage.test.ts`) | every tech has a small and a large picture and no picture is left over; a small picture holds no other colours than cave paint; no main scene twice, 3 kinds of rock on a card; the rules page shows a picture for every tech | in check |
| Painted font test (`tools/check/headingAndButtonTexts.test.ts`) | every fixed text of a heading or button uses only characters that the painted font draws (UI2.1) | in check |
| Picture budgets (`tools/harness/`, run by the harness) | the `home-pictures`, `match-pictures`, `tech-picture-small` and `tech-picture-large` budgets | in check |
| Screen checks (`e2e/checkScreen.ts`) | on every screen the browser tests check: no tile number or coordinate, amounts with their icons, text on slate and hide with a contrast of at least 4.5 to 1 (FE-11) | GitHub Check workflow; `npm run e2e` locally |
| Protected files (`kit/tools/protection/`, `kit-approved.json`) | every change to a protected file is approved by the owner before deploy (WF-04) | listed in check; required before merge and deploy |
| Claude Code hooks (`kit/tools/hooks/`) | deny generated output and writes to `kit-approved.json`; ask the owner before an approval; lint the edited file; `npm run check` before stopping | active |

## Rules not enforced by a tool yet

List each rule (by id) whose check does not exist yet, and the phase that adds it.

| Rule | Check still missing | Phase |
|------|---------------------|-------|
