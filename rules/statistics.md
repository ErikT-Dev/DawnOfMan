# Statistics

Project rules for measuring the work.

### ST-01 Every phase gets a row in the phase statistics
`docs/plan/phase-statistics.md` keeps one row per phase: when it finished, Claude's active
time, the number of helpers, the tokens by kind and model, and the owner's weekly usage over
the phase. The coordinator:
- at the start of a phase (before the starter), asks the owner for the weekly usage that
  `/usage` in Claude Code shows, and keeps the figure in the phase's Progress;
- when the phase is done (after the deployer), asks for it again, runs
  `npm run phase-statistics -- --phase NN --usage-start S --usage-end E` (leaving out a figure
  the owner did not give), and commits `docs/plan/phase-statistics.md` and
  `docs/plan/phase-statistics.json` with the phase's last helper log row.

The tool reads Claude Code's session logs on this machine, so it runs on the machine that built
the phase, before the logs are cleaned up.
**Why:** the owner wants to know how much of a week's usage and how much working time a phase
takes, without counting the time spent waiting for their answers.
**Enforced by:** judgment · the coordinator's end-of-phase steps.
