# Phase statistics

How much Claude work each phase took, measured from Claude Code's session logs on the machine
that built it (`npm run phase-statistics -- --phase NN`). Written by the coordinator when a
phase is done.

- **Active time:** time Claude was working, coordinator and helpers together. Waits for the
  owner's answers and gaps of more than 10 minutes with no activity (a usage limit, a pause)
  are left out.
- **New tokens:** tokens sent to the model fresh or written to the prompt cache, plus the
  model's output; **output tokens** are the output alone. **Cache reads** are tokens read
  again from the prompt cache, which count much less against usage than new tokens. **Opus**
  is Opus models' share of all tokens; the rest is Sonnet and others.
- **Weekly usage:** the change in the plan's weekly usage (`/usage` in Claude Code), noted by
  the owner at the phase's start and end; other work in the same days counts in it too.

| Phase                                          | Finished   | Active time | Helpers | New tokens | Output tokens | Cache reads | Opus  | Weekly usage     |
| ---------------------------------------------- | ---------- | ----------- | ------- | ---------- | ------------- | ----------- | ----- | ---------------- |
| 02 Thin slice                                  | 2026-12-12 | 3 h 11 min  | 19      | 3.2 M      | 0.7 M         | 95.3 M      | 97 %  | not noted        |
| 03 Map and setup                               | 2026-12-12 | 2 h 54 min  | 15      | 2.6 M      | 0.5 M         | 83.3 M      | 96 %  | not noted        |
| 04 Turns and the tribe                         | 2026-12-14 | 2 h 51 min  | 15      | 2.3 M      | 0.4 M         | 73.1 M      | 100 % | 13 % (93 → 106)  |
| 05 Units, foraging and combat                  | 2026-12-14 | 4 h 05 min  | 19      | 3.4 M      | 0.6 M         | 128.5 M     | 96 %  | 20 % (6 → 26)    |
| 06 Discovery and ages                          | 2026-12-15 | 7 h 21 min  | 21      | 4.8 M      | 0.9 M         | 215.1 M     | 98 %  | 29 % (27 → 56)   |
| 07 Settlements, traditions, events and scoring | 2026-12-18 | 12 h 02 min | 30      | 6.8 M      | 1.2 M         | 293.9 M     | 96 %  | 40 % (57 → 97)   |
| 08 Game screen and icons                       | 2026-12-22 | 8 h 32 min  | 24      | 5.2 M      | 0.9 M         | 202.8 M     | 98 %  | 27 % (2 → 29)    |
| 09 3D art                                      | 2026-12-22 | 3 h 41 min  | 16      | 2.5 M      | 0.5 M         | 92.3 M      | 96 %  | 14 % (22 → 36)   |
| 10 Time limits                                 | 2026-12-22 | 3 h 43 min  | 16      | 2.6 M      | 0.5 M         | 96.9 M      | 93 %  | 13 % (29 → 42)   |
| 11 Accounts                                    | 2026-12-23 | 7 h 09 min  | 19      | 5.3 M      | 0.8 M         | 88.7 M      | 92 %  | 24 % (36 → 60)   |
| 12 Rooms and chat                              | 2026-12-24 | 10 h 46 min | 26      | 7.9 M      | 1.1 M         | 129.1 M     | 94 %  | 34 % (48 → 82)   |
| 13 Saved games and leaving                     | 2026-12-25 | 6 h 10 min  | 20      | 5.4 M      | 0.7 M         | 79.3 M      | 93 %  | 22 % (65 → 87)   |
| 14 Match history, daily limits and maintenance | 2026-12-25 | 10 h 01 min | 20      | 9.0 M      | 0.8 M         | 106.7 M     | 95 %  | 36 % (0 → 36)    |
| 16 Map, panels and tech pictures               | 2026-12-27 | 20 h 24 min | 54      | 17.6 M     | 2.8 M         | 252.8 M     | 98 %  | 78 % (48 → 126)  |
| 17 Rules, moving and icons                     | 2026-12-28 | 6 h 31 min  | 16      | 4.4 M      | 0.5 M         | 69.8 M      | 86 %  | 18 % (14 → 32)   |
| 18 The new look                                | 2026-12-30 | 22 h 05 min | 38      | 19.2 M     | 1.5 M         | 241.1 M     | 91 %  | 70 % (32 → 102)  |
| 19 Discoveries, map buttons and upkeep         | 2027-01-01 | 25 h 03 min | 45      | 18.7 M     | 1.7 M         | 248.2 M     | 89 %  | 72 % (106 → 178) |
| 20 Strength, experience and the fog            | 2027-01-02 | 4 h 19 min  | 9       | 2.7 M      | 0.2 M         | 30.4 M      | 84 %  | 10 % (178 → 188) |
