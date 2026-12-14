# Cloudflare (module: cloudflare)

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

The project must run on the Cloudflare Free plan. Daily limits reset at 00:00 UTC; exceeding one
makes operations fail until the reset. Budgets in `harness/budgets.yaml` are the contract.

### CF-01 Stay within the budgets
Design every feature against `harness/budgets.yaml` (requests per use, rows written, bundle
size). If a feature cannot fit, stop and explain the cost before building it.
**Why:** going over the free limits takes the site offline for the rest of the day.
**Enforced by:** budget check in `npm run harness`.

### CF-02 The free limits are shared
The Free plan's daily limits and storage are per Cloudflare account, and GitHub Actions minutes
and storage are per GitHub account. Every project on the same accounts draws from the same pool;
budget each one knowing the others exist. A project with its own accounts (`kit.json`
`"accounts": "own"`) has its own Cloudflare limits.
**Why:** one busy project can take every other project on the account offline.
**Enforced by:** judgment.

### CF-03 Free-plan features only
Use only features available on the Workers Free plan. Before using any Cloudflare product or
binding not already in `wrangler.jsonc`, confirm from Cloudflare's documentation that it is free
and record the source in `docs/plan/open-questions.md`; if it is not free, stop and ask the owner.
**Why:** one paid-only binding turns the whole project into a paid project.
**Enforced by:** judgment · the phase review.

### CF-04 Configuration and secrets
Configuration lives in `wrangler.jsonc`. Secrets go through `wrangler secret`, never into the
repo or into client code. Local secrets live in `.dev.vars`, which is gitignored.
**Why:** anything in the client bundle is public.
**Enforced by:** `secretlint` · `.gitignore`.

### CF-05 Nothing runs at a Worker module's top level
Do not create a `Response`, `Request` or anything that does I/O, timers or randomness in a module
constant in `src/server/`; build it inside a function. The Workers runtime refuses to start
("Disallowed operation called within global scope"), and `wrangler dev` fails before any test.
**Why:** type checks and unit tests do not notice; only the local server refuses to start.
**Enforced by:** browser tests (the server does not start) · judgment.

### CF-06 Stop `wrangler dev` by its process, and restart it after client changes
On Windows, stopping a background `npm run dev` leaves `wrangler dev` (node) and its `workerd`
running on port 8787, and Playwright's `reuseExistingServer` then tests the old code. `npm run
dev` also builds the client once and then serves that build. Before browser tests, and after any
client change, check that nothing listens on 8787, and stop the `wrangler ... dev` node process
first, then `workerd`.
**Why:** browser tests failed against a stale server, and a fixed problem kept failing against a
stale build.
**Enforced by:** judgment.

### CF-07 Tests that start the Worker must not need a built client
When `wrangler.jsonc` serves `./dist/client` as assets, wrangler's test harness refuses to start
while that folder is missing. Locally it always exists from an earlier build, but GitHub's check
runs the tests before the client is built. A test that starts the Worker creates the folder
first.
**Why:** tests that passed in every local run failed on the first GitHub check.
**Enforced by:** GitHub's branch check.

### CF-08 Verify that a deploy really deployed
After a push to master, check the Deploy run's conclusion and the live site's own content (a
text from the new bundle), not only the exit code of `gh run watch`, which can exit 0 for a
cancelled run.
**Why:** a cancelled deploy looks like a finished one to the watch command.
**Enforced by:** judgment.

### CF-09 GitHub uploads are never essential
Artifact uploads in the workflows (reports, screenshots, test results) use
`continue-on-error: true`, and nothing in the process depends on them; when they fail, the
results are produced locally instead.
**Why:** GitHub Actions storage is shared per account and can run out, blocking every upload
until the quota resets.
**Enforced by:** the workflows · judgment.
