# CLAUDE.md

Dawn of Man: an online, turn-based multiplayer strategy game for 2-4 players on a hexagonal map,
played in desktop browsers. Players move around the map and place buildings, one player's turn at
a time; a match lasts many sessions and is saved after every action. TypeScript everywhere: a pure
rules engine shared by the server, the simulator and the tests; a client of React (HTML) over a
Three.js map drawn with React Three Fiber; an authoritative game server on Cloudflare Workers +
SQLite-backed Durable Objects (one per room), with D1 for data that outlives a room (accounts,
unfinished matches, match history). Target cost: $0/month on the Cloudflare Free plan. The
technology choices are in `docs/stack.md`. The client is desktop-only (FE-05).

The human owner does not read the code. They work through `harness/` (spec, scenarios,
invariants, budgets) and the harness report. The code must be correct because the checks prove
it, not because someone reviewed it.

This project is built from DevKit (`kit/README.md`); `kit.json` names its version and modules.

## Non-negotiables

1. **Done means `npm run check` is green.** Never report a task finished while any check fails,
   and never claim a check passed without running it.
2. **Protected files are approved before deploy.** Change a check config, `.github/`,
   `.claude/`, `kit.json`, `harness/required.yaml` or the check scripts only when the task needs
   it, never to get green, and note each change for the owner. The owner approves all of them
   together before anything deploys (WF-04). Never change `kit/` except through a kit sync.
3. **Fix the code, never the check.** No `eslint-disable`, `@ts-ignore`, `@ts-expect-error`,
   `.skip`, `.only`, lowered thresholds or new baseline entries to get green.
4. **The spec is the source of truth.** If code, a scenario and the spec disagree, or the spec is
   ambiguous, settle it yourself (WF-03) and record it in `docs/plan/open-questions.md` and the
   phase's list for the owner's approval. Never pick an interpretation silently. Where the spec and the
   design contradict each other, the spec wins. Any deviation is written into the spec before it
   is implemented.
5. **No code comments.** Names and structure carry the meaning (TS-03).
6. **Do only what was asked.** No unrequested behaviour changes, no drive-by refactors. If the
   ask conflicts with existing behaviour, explain the conflict and ask first.
7. **Reuse first.** Search for an existing helper, type or pattern before adding a new one.
8. **Record every new dependency** in `docs/plan/open-questions.md`: pinned, at least 14 days
   old, with its purpose and bundle size.
9. **The UI only ever receives a `PlayerView`, never the full game state.** Every view is built
   by `viewFor()`, which applies fog of war.
10. **The engine and the host decide; the UI only sends intents.** Every intent is validated
    against the authoritative state.
## Development plan

The project is built phase by phase from `docs/plan/`. The owner has two commands, "continue"
and "stop": follow `kit/process/plan.md` "Continue and stop" to find the phase and step, and
build it as "How a phase is built" describes, as a coordinator that runs each job through a
fresh helper (`kit/process/phase-helpers.md`). Inside a phase, decide every question yourself on
the record and keep going (WF-19). When the phase's branch check is green, the owner approves its
decisions once; then merge and deploy it, and stop.

## Commands

```bash
npm run check        # everything: types, lint, tests, harness, budgets
npm run test         # unit and scenario tests
npm run harness      # the full harness run -> harness/report.html
npm run e2e          # Playwright tests + screenshots (from phase 01)
npm run dev          # local client plus wrangler dev (from phase 01)
```

## Rules

Kit rules (changed only through `rules/overrides.md`):

@kit/rules/workflow.md
@kit/rules/typescript.md
@kit/rules/testing.md
@kit/rules/architecture.md
@kit/rules/multiplayer.md
@kit/rules/cloudflare.md
@kit/rules/durable-objects.md
@kit/rules/d1.md
@kit/rules/accounts.md
@kit/rules/frontend.md
Project rules:

@rules/overrides.md
@rules/rulebook.md
@rules/statistics.md
