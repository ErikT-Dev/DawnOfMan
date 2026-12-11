# Releasing (module: cloudflare)

How a finished phase reaches the live site. `kit.json` names the live site in `liveUrl`.

## Branches

Every plan phase is built on its own branch, `phase-NN-name`. Each push to a branch other than
master runs `npm run check` and the browser tests on GitHub (`.github/workflows/check.yml`) and
never deploys; a push that changes only `docs/` or `kit-approved.json` runs nothing. Only master deploys (`.github/workflows/deploy.yml`): it runs the checks again,
unless the merged code already passed them on its branch, then applies database migrations (if
the project uses D1) and runs `wrangler deploy`. Pushes that change only `docs/`, `.claude/`,
`kit/tools/hooks/` or screenshots do not deploy.

## Merging a phase

1. The checks are green on the phase branch on GitHub, and the owner has approved the phase
   (WF-19): `node kit/tools/protection/verifyProtectedTool.ts --required` passes. The approval
   commit changes only `kit-approved.json` and notes in `docs/`, so it starts no branch check,
   and the Deploy workflow still counts the merge as tested. The Deploy workflow refuses to deploy while a
   protected change is not approved.
2. Merge without squashing, so each step of the phase stays in the history: `git checkout
   master`, `git pull`, `git merge --no-ff phase-NN-name`.
3. Push: `git push`, or `npm run release` when the project has a maintenance switch (below).
4. Watch the Deploy run until it has really finished (CF-08).
5. Open the live site and check that every reachable screen works.

## Deploying while people may be using the site

A project whose users can be in the middle of something a deploy would break (a game in
progress) adds a maintenance switch once it is public:

- The server answers `GET /api/maintenance` with `{ isUnderMaintenance, inProgress }` and
  `POST /api/maintenance` with `{ isUnderMaintenance }` to switch it, both only with the
  project's operator secret in a header. While it is on, nothing new can start.
- `npm run release` asks how much is in progress; if anything is, it stops with "In progress,
  can't deploy" and pushes nothing. Otherwise it switches maintenance on, asks again, and pushes
  master. Whenever it stops after switching on, it switches off first; if that fails too, it says
  "MAINTENANCE IS STILL ON" and names the command to switch it off by hand.
- It refuses when nothing that is not pushed yet would start a deploy (push that with `git push`
  alone), and while a Deploy run has not finished.
- The Deploy workflow's last job switches maintenance off only after the new code is live
  (`if: needs.deploy.result == 'success'`), using the operator secret stored as a GitHub
  secret. If any job fails or the run is cancelled, maintenance stays on: the site may hold a
  changed database with the old code, and a closed site is safer than a broken one. Fix the
  cause and release again; the successful deploy switches it off. Switching it off by hand
  without a successful deploy is the owner's decision.
- The operator secret is read from an environment variable or a gitignored one-line file; it is
  never printed.

At the start of every "continue" (`plan.md`, step 2), the coordinator checks whether maintenance
is on while no Deploy run is still going. If the last Deploy run succeeded, only its switching
off failed: switch it off and tell the owner in one line. If the last Deploy run failed or was
cancelled, leave it on, tell the owner, and make fixing the deploy the next job.

## Rolling back a bad deploy

1. `npx wrangler rollback` puts the previous version of the Worker back live within seconds
   (`npx wrangler deployments list` shows the versions). It needs `CLOUDFLARE_API_TOKEN`, or
   `npx wrangler login` once on this computer.
2. Then fix master: `git revert -m 1 <merge commit>` and push, so the next deploy does not bring
   the bad version back.

What a rollback does not undo: database migrations (undo them with a new migration), Durable
Object class migrations, and stored data written by the bad version.
