# Expected usage of the phases

How much work each phase not yet built is expected to take, written before it starts, so the
actual figures in `phase-statistics.md` can show how accurate the expectations are. Two measures:

- **Weekly usage:** the share of the plan's weekly allowance (`/usage` in Claude Code). It
  depends on the plan: the same phase is a smaller share of a larger plan.
- **New tokens:** tokens sent to the model fresh or written to the prompt cache, plus its output,
  as `phase-statistics.md` counts them. They do not depend on the plan.

An expectation is not a budget or a goal. A phase is built exactly as the plan process says,
whatever its expectation; nothing is cut, hurried or left out to stay under it.

Written 2026-12-16 from the measured phases: 04 took 13 % and 2.3 M new tokens (8 large items),
05 took 20 % and 3.4 M (9 large items), 06 took 29 % and 4.8 M (10 large items, three failures at
the first check and seven review findings, about 7 percentage points of fixes). One percentage
point was about 0.17 M new tokens. Each expectation is a range: the low end is a phase that
passes its first check, the high end one that needs a round of fixes like 06.

When a phase is done, the coordinator copies its weekly usage, new tokens and
active time (in hours) from `phase-statistics.md` into the **Actual** columns. Phases 01 to 06 were built before any
expectation was written, so they show only their actual figures: phase 01 was not measured, and
the weekly usage of 02 and 03 was not noted.

| Phase                                          | Expected weekly usage | Expected new tokens | Expected active time | Actual weekly usage | Actual new tokens | Actual active time |
| ---------------------------------------------- | --------------------- | ------------------- | -------------------- | ------------------- | ----------------- | --- |
| 01 Toolchain                                   | –                     | –                   | –                    | not measured        | not measured      | not measured |
| 02 Thin slice                                  | –                     | –                   | –                    | not noted           | 3.2 M             | 3.2 h |
| 03 Map and setup                               | –                     | –                   | –                    | not noted           | 2.6 M             | 2.9 h |
| 04 Turns and the tribe                         | –                     | –                   | –                    | 13 %                | 2.3 M             | 2.9 h |
| 05 Units, foraging and combat                  | –                     | –                   | –                    | 20 %                | 3.4 M             | 4.1 h |
| 06 Discovery and ages                          | –                     | –                   | –                    | 29 %                | 4.8 M             | 7.4 h |
| 07 Settlements, traditions, events and scoring | 30-40 %               | 5.0-7.0 M           | 7-9 h                | 40 %                | 6.8 M             | 12.0 h |
| 08 Game screen and icons                       | 25-35 %               | 4.2-6.0 M           | 6-8 h                |  27 % (2× bonus week) | 5.2 M | 8.5 h |
| 09 3D art                                      | 20-30 %               | 3.4-5.0 M           | 5-7 h                | 14 % (7 % shown in a 2× week, doubled) | 2.5 M | 3.7 h |
| 10 Time limits                                 | 12-18 %               | 2.0-3.0 M           | 3-4 h                | 13 %                | 2.6 M             | 3.7 h |
| 11 Accounts                                    | 15-22 %               | 2.5-3.8 M           | 3-5 h                | 24 % (12 % shown in a 2× week, doubled) | 5.3 M | 7.2 h |
| 12 Rooms and chat                              | 20-28 %               | 3.4-4.8 M           | 4-6 h                | 34 % (17 % shown in a 2× week, doubled) | 7.9 M | 10.8 h |
| 13 Saved games and leaving                     | 12-18 %               | 2.0-3.0 M           | 3-4 h                | 22 % (11 % shown in a 2× week, doubled) | 5.4 M | 6.2 h |
| 14 Match history, daily limits and maintenance | 12-18 %               | 2.0-3.0 M           | 3-4 h                | 36 % (18 % shown in a 2× week, doubled) | 9.0 M | 10.0 h |
| 16 Map, panels and tech pictures               | 60-95 %               | 15-24 M             | 20-32 h              | 78 % (39 % shown in a 2× week, doubled) | 17.6 M | 20.4 h |
| 17 Rules, moving and icons                     | 25-40 %               | 6-9 M               | 7-11 h               | 18 % (9 % shown in a 2× week, doubled) | 4.4 M | 6.5 h |
| 18 The new look                                | 60-100 %              | 14-24 M             | 16-28 h              | 70 % (35 % shown in a 2× week, doubled) | 19.2 M | 22.1 h |
| 19 Discoveries, map buttons and upkeep         | 40-65 %               | 10-16 M             | 11-18 h              | 72 % (36 % shown in a 2× week, doubled) | 18.7 M | 25.1 h |
| 20 Strength, experience and the fog            | 10-18 %               | 2.5-4.5 M           | 4-7 h                | 10 % (5 % shown in a 2× week, doubled) | 2.7 M | 4.3 h |
| 21 Undo                                        | 12-20 %               | 3-5 M               | 4-7 h                |                     |                   |  |
| 22 Readiness                                   | 8-14 %                | 1.4-2.4 M           | 2-4 h                |                     |                   |  |

## Why each phase is expected to take what it does

- **07:** the largest rules phase: building and conquering settlements, domestication,
  traditions, spirit guidance, winter events, scoring and the match's end.
- **08:** the whole game screen to the approved design, every icon redrawn as a vector, the font
  and the rules page; screenshot checks at three sizes. The time, chat, close vote and leaving
  are left to 10, 12 and 13, which are about as much as the browser tests written for the
  placeholder screen that now move to the new one, so the range stays.
- **09:** Blender scripts for every land type, unit, settlement and domestication, loaded as
  glTF; the least known kind of work so far, so the least certain.
- **10:** server time keeping (free time, time bank, random choices, away players) through the
  room's alarm; few new rules.
- **11:** a new area (D1, account routes, email confirmation, passwords), each route tested
  against hostile clients.
- **12:** many room features at once (creating, joining, chat, rematch, replays, test rooms with
  bots) and browser tests with several windows.
- **13:** closing, saving, continuing and leaving matches, built on the rooms and accounts
  already there.
- **14:** match records in D1, the daily limits and the maintenance switch; mostly server work.
- **16** (written 2026-12-26, from phases 11 to 14, where 1 M new tokens was about 4 %): the largest
  phase so far. Two rule changes through the engine, server and simulator, nearly every part of the
  game screen, and 456 pictures drawn one by one in 13 batches.
- **17** (written 2026-12-28, like 18, from phases 12 to 16, where 1 M new tokens was about
  4 %): three rule changes through the engine, server, bots and simulator, and small screen changes.
- **18:** the map drawn in a new way. The pictures are approved and their generators exist, but how
  flat paintings behave in the game is not known until the trial, so it is the least certain.
  Every other screen gets the new look too, with screenshots at three sizes.
- **19** (written 2026-12-30, from phases 16 to 18, where 1 M new tokens was about 4 %): twice the
  size of 17. One small rule change and a word changed everywhere, a new part of the saved state, three new parts of the
  view that the simulator checks, and most of the game screen. The sketches are approved, so little is tried
  out. Least certain: how much longer the simulated matches get, and the reasons on every button.
- **20** (written 2027-01-02, from phases 17 to 19, where 1 M new tokens was about 4 %): the smallest fix phase. Only the
  game screen changes, in 4 items, with approved pictures; no rule, message or saved state does. Least certain: the
  speed of a fog that fills the whole screen.
- **21** (written 2027-01-02, from phases 19 and 20, where 1 M new tokens was about 4 %): one button, but through every layer: the
  engine, the saved state, the messages, the simulator and the game screen, in 5 items. Least certain: what the simulator
  finds when it takes back every kind of action.
- **22** (15 until 2026-12-28, 19 until 2026-12-30, 20 and then 21 until 2027-01-02): every check required, the awake-time check on the live site and a clean start at save
  version 1. Lowered on 2026-12-26, when the card pictures moved to 16.
