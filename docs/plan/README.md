# Dawn of Man version 1: development plan

Status: approved by the owner (2026-12-10).

This is the overview: the goal, the milestones and the phase table. How phases are built is in
`kit/process/plan.md`. Each phase has its own file in this folder (template:
`phase-template.md`). Decisions made while planning are in `decisions.md`; questions Claude
solved on its own, with the solutions it chose, are in `open-questions.md`.

## Goal

Build version 1 as defined by `harness/spec/`, until it passes the harness as defined in
`harness/HARNESS.md` ("What passing means"), and the owner decides to make it public.

## Milestones

1. **Foundations** (01–02): the toolchain, then one complete path on the live site: a guest
   creates a room, a second player joins, and a unit moves.
2. **The rules** (03–07): the whole board game in the engine, group by group, each playable on
   the live site with plain controls on a placeholder map.
3. **The look** (08–09, 16–21): the approved game screen with its icons, then the 3D tiles, units and
   settlements made in Blender; after milestone 4, the owner's notes of 2026-12-26: a hidden
   shoreline, tiles chosen on the map, new panels and icons, and a picture for every tech; then
   the owner's note of 2026-12-28: three rule changes and a cave-painting look for the whole site;
   then the owner's note of 2026-12-30: one discovery for one Idea, and a turn that is easier to play;
   then the owner's note of 2027-01-02: windows for Strength and experience, and fog over the whole screen;
   then the owner's note of 2027-01-03: an Undo button.
4. **Time limits and the site** (10–14): time limits, accounts, rooms and chat, saved games and
   leaving, match history, daily limits and maintenance, each built straight into the approved
   game screen and the game's look.
5. **Release** (22): everything the game needs before it is public.

## Phases

The Status column is the one source of truth for each phase's status (`kit/process/plan.md`,
"Continue").

| # | Phase | Milestone | Depends on | Status |
|---|---|---|---|---|
| 01 | [Toolchain](phase-01-toolchain.md) | 1 Foundations | – | done |
| 02 | [Thin slice](phase-02-thin-slice.md) | 1 Foundations | 01 | done |
| 03 | [Map and setup](phase-03-map-and-setup.md) | 2 The rules | 02 | done |
| 04 | [Turns and the tribe](phase-04-turns-and-the-tribe.md) | 2 The rules | 03 | done |
| 05 | [Units, foraging and combat](phase-05-units-foraging-and-combat.md) | 2 The rules | 04 | done |
| 06 | [Discovery and ages](phase-06-discovery-and-ages.md) | 2 The rules | 05 | done |
| 07 | [Settlements, traditions, events and scoring](phase-07-settlements-traditions-events-and-scoring.md) | 2 The rules | 06 | done |
| 08 | [Game screen and icons](phase-08-game-screen-and-icons.md) | 3 The look | 07 | done |
| 09 | [3D art](phase-09-3d-art.md) | 3 The look | 08 | done |
| 10 | [Time limits](phase-10-time-limits.md) | 4 Time limits and the site | 09 | done |
| 11 | [Accounts](phase-11-accounts.md) | 4 Time limits and the site | 10 | done |
| 12 | [Rooms and chat](phase-12-rooms-and-chat.md) | 4 Time limits and the site | 11 | done |
| 13 | [Saved games and leaving](phase-13-saved-games-and-leaving.md) | 4 Time limits and the site | 12 | done |
| 14 | [Match history, daily limits and maintenance](phase-14-match-history-daily-limits-and-maintenance.md) | 4 Time limits and the site | 13 | done |
| 16 | [Map, panels and tech pictures](phase-16-map-panels-and-tech-pictures.md) | 3 The look | 14 | done            |
| 17 | [Rules, moving and icons](phase-17-rules-moving-and-icons.md) | 3 The look | 16 | done |
| 18 | [The new look](phase-18-the-new-look.md) | 3 The look | 17 | done |
| 19 | [Discoveries, map buttons and upkeep](phase-19-discoveries-map-buttons-and-upkeep.md) | 3 The look | 18 | done |
| 20 | [Strength, experience and the fog](phase-20-strength-experience-and-the-fog.md) | 3 The look | 19 | done |
| 21 | [Undo](phase-21-undo.md) | 3 The look | 20 | in progress |
| 22 | [Readiness](phase-22-readiness.md) | 5 Release | 14, 16, 18, 19, 20, 21 | approved |

Phases run one after another;
a fix phase for feedback notes takes the next free number and comes before Readiness, which stays
last and is numbered again when needed. Readiness was phase 15 until 2026-12-28, when the owner had
it renumbered to come last; number 15 is not used again, and "phase 15" in older notes means Readiness.
It was phase 19 from then until 2026-12-30, so "phase 19" in notes from those days means Readiness too,
and phase 20 from then until 2027-01-02, so "phase 20" in notes from those days does as well.
On 2027-01-02 it was phase 21 until the note about Undo was planned, so "phase 21" in the notes of phase 20 means Readiness.
On 2026-12-21 the owner moved the look (game screen and 3D art) to straight after phase 07, and
the phases after 07 were numbered again in their new order (Q93): the old 13 and 14 became 08
and 09, the old 08 to 12 became 10 to 14.

## How scenarios become required, phase by phase

Settled in Q21:

- **Before phase 01**, every scenario file the phases name is written, every rule file is listed
  in `kit.json` (`harness.ruleSpecs`), and the rules that are checked another way go to the owner
  for approval in `coverage-exceptions.yaml`. `npm run harness:check` then passes with no gaps,
  and every scenario is on `required.yaml`, as the kit's check requires.
- **Each phase file** names, under Required scenarios, the scenario files that become required
  in it (each file belongs to exactly one phase), and under Measured from this phase, the
  invariants and budgets it starts measuring. `harness/required.yaml` carries the same phase on
  each scenario file, invariant and budget (`phase: "07"`); the two must agree.
- **The kit's harness runner** (wired in by phase 01) takes what must pass now from
  `required.yaml` and the phase table (`kit/process/plan.md`, "How scenarios, invariants and
  budgets are tracked"). What belongs to a **done** phase must pass. What belongs to the phase
  **in progress** must pass in a phase-end run (`npm run harness:phase-end`: the finisher, the
  releaser and the GitHub checks); in an ordinary run it is run and reported, as are later
  phases' entries: "not yet" or "passes, not yet required". When every phase is done, everything
  must pass.

## Before phase 01

1. The owner approves this plan (done, 2026-12-10).
2. The scenario files are written, the rule files listed and the coverage exceptions proposed,
   as "How scenarios become required" says (done, 2026-12-10, Q22; the owner approved the
   coverage exceptions on 2026-12-11).
3. Phase 01 wires in the module parts that need code (Q1): `wrangler.jsonc`, Vite, Vitest
   projects (engine, server, client) with coverage on `src/rules/`, Playwright, size-limit,
   dependency-cruiser, the layer `tsconfig` files in `typecheck` and ESLint, the browser-test
   jobs in the workflows, and the harness runner.

## Deploying

For the deployer of every phase. It is step 3 of "Merging a phase" in `kit/process/release.md` as this project does it (Q178, Q183).

1. Merge into master as `release.md` says, and do not push.
2. `npm run release`, in the foreground with a timeout of 600000 ms. It checks everything it can without touching the site, switches maintenance on, closes and
   saves the running matches, and pushes master. Never use `git push` for a merge that deploys; for a push that starts no deploy, `git push` alone.
   Never deploy with `npm run deploy` or `npx wrangler deploy` either: they put the code live from this computer with the site open, in the middle of running
   matches, and apply no database migrations.
3. Find the run with `gh run list --workflow Deploy --commit "$(git rev-parse HEAD)"` and watch it to its end. If there is none after two minutes:
   `gh workflow run deploy.yml --ref master`. Its last job, `reopen-the-site`, switches maintenance off.
4. Check that the whole run succeeded, that job included, and that `<live address>/api/site-status` says `"isUnderMaintenance":false`. Then make the live check.

When it does not go that way:

| What happened | What to do |
|---|---|
| "Nothing was released, and the site was left as it is" | Solve what it names and run it again. |
| It says that no Check run has passed with exactly this code | Something other than `docs/`, `harness/screens/` or the approval file differs from every checked commit, or the branch's run has not passed yet. Wait for that run. If the merge itself has other code (master had changed, or a fix or revert was made on master), check it first: `git push origin HEAD:refs/heads/check-master`, and `gh workflow run check.yml --ref check-master` if that starts no run. When it has passed: `git push origin --delete check-master` and release again. |
| It names GitHub's copy of the secret | Untried: rerun the branch's "Site secret" run (`gh run rerun <id>`), or `gh workflow run site-secret.yml` once it is on master. Missing or wrong: the owner stores it again with `test -s .env.site-secret && gh secret set SITE_SECRET < .env.site-secret`; then rerun. |
| "The release stopped" and "Maintenance is off" | Nothing was pushed and the site is open. Solve the cause and run it again. A room that does not close is a fault to look into (`npx wrangler tail`): stop with result **blocked**. |
| "MAINTENANCE IS STILL ON", or the command was cut off | See whether master arrived on GitHub. If it did not: `npm run maintenance:off`. If it did, the Deploy run switches it off. |
| The Deploy run failed or was cancelled before the deploy finished | Maintenance stays on, on purpose. Fix the cause and release again, or rerun the run. Switching it off without a deploy that succeeded is the owner's decision. |
| Only `reopen-the-site` failed or was cancelled | The new version is live: `npm run maintenance:off`. |
| The live site is so broken that the release cannot read it | `git push` alone; the last job then makes sure that maintenance is off. |

## Things only the owner can do, and when

- **Phase 01:** the Cloudflare API token and account id as GitHub secrets for the Deploy
  workflow, and the live URL for `kit.json` once the first deploy has run.
- **Phase 02:** the site's secret (RM6.1, RM9, RM10), set with `wrangler secret put`.
- **Phase 11:** an account with the email service Brevo, its key and a sending address (AC1.4,
  RM7.5), and the contact address of the privacy notice (AC4.1). Claude makes the Cloudflare
  Turnstile site (AC1.12) itself (Q132.2).
- **Phase 16:** the go-ahead to publish the rulebook page again, and a look at the first batch of
  tech pictures before the rest are drawn.
- **Phases 17 to 19:** the go-ahead to publish the rulebook page again.
- **Phase 18:** a look at the trial of the painted map before the rest is made.
- **Phase 17:** the live site's secret stored once, as a GitHub secret (done 2026-12-28) and in a local gitignored file, so
  that every deploy from then on switches maintenance on and off by itself (Q178).
- **Phase 22:** the decision to make version 1 public.
