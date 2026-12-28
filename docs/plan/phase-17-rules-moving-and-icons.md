# Phase 17: Rules, moving and icons

Status: in progress

## Goal

The rule changes of the owner's note of 2026-12-28 (`docs/feedback-notes/2026.12.28 - ready.txt`) are in the
game, moving takes one click, victory points show what the end of the match will add, and Culture,
victory points and Craft have new icons.

## Covers

Points 3 and 14 to 20 of the note. Rules whose wording changes, spec first (WF-03):

- One event per tile (3): `events.md` E1.4 to E1.6, and UI2.2.
- The start (19): `setup.md` S2.4 to S2.7, and what `map.md` M3.2 says turns a hex face up.
- Food and Health (20): `tribe.md` TB3.2, `traditions.md` TD2.3, `actions.md` A1, `units.md` U6.1,
  `working.md` W1.2, W1.4 and W1.5, `turns.md` T5.13.
- Moving (17): `screens.md` UI2.2.
- Points and icons (14, 15, 16, 18): `scoring.md` SC1.4, `screens.md` UI2.4, UI2.6 and UI2.9.

## Builds

The note is the brief: read each point in full, and its introduction first. Pictures and scripts are in
`design/sketches/dark-map/` and `design/sketches/dark-backgrounds/` of the main folder (gitignored, so
they exist only there); `APPROVED.md` in each says how the pictures are made and what was measured.
Nothing in the sketch folders goes in as it is: rebuild it by the project's rules.

1. **The new wording** (small). The spec, the scenarios that contradict it, and new scenarios for every
   case the note names, each harness change in its own `HARNESS:` commit (WF-05).
2. **One event per tile** (large). Everything that asks for a hex's event gets only the one that
   happens: entering, foraging, hunting, moving, trade range, the end of the turn, the view, the info
   boards and the tile's panel. The board with two event colours goes away.
3. **More open tiles at the start** (small). `createMatchSetup` opens one more hex next to each starting
   unit with the match's seed, after the event cards are drawn, with the fallback the note gives.
   Checked over 1,000 seeds for 2, 3 and 4 players.
4. **Health pays for missing Food** (large). One place works out a payment, for every action and price
   in Health; paying leaves at least 1 Health. Foraging by itself (an attack, a city) never uses Health
   for Food. The view carries the real price, so the screen shows it before the click (FE-02).
5. **The bots and the simulator** (small). They use the new payments and start; the invariants gain
   "a payment never takes Health below 1". `simulated-match-ends` still holds.
6. **Moving with one click** (small). "Move here" and "Stay here" act at once, by mouse, keyboard and
   zoomed out; a drag never moves a unit. Every other choice keeps its button.
7. **Victory points as "3 (+5)"** (small), and only the total once the match is over.
8. **The three icons** (small), from `brush-culture.svg`, `brush-victory-points.svg` and
   `brush-craft.svg`, everywhere an icon shows, the rules page included. The end points icon goes.
9. **The rulebook page** (small) is made again from the spec.
10. **The automatic maintenance switch** (large; added by the owner 2026-12-28), as `kit/process/release.md`, "Deploying while
    people may be using the site", with the differences of Q178.
    - `npm run release` reads from `/site/maintenance` how much is running, switches maintenance on, repeats the request until
      `openRooms` is 0, says how many matches it closed, and pushes master.
    - If it stops after switching on and before the push, it switches off again. If that fails too, it says "MAINTENANCE IS STILL ON"
      with the command to switch it off.
    - It refuses when nothing unpushed would start a deploy, and while a Deploy run is unfinished.
    - The Deploy workflow's last job switches maintenance off as soon as the deploy job succeeded. If anything fails or is
      cancelled, maintenance stays on.
    - The site's secret comes from an environment variable or a gitignored one-line file locally, and from the GitHub secret `SITE_SECRET` in
      the workflow. It is never printed.

Raise `PROTOCOL_VERSION` when a message or view changes shape (AR-10), and `SAVE_SCHEMA_VERSION` when
the saved state does (AR-09).

**Time of the check:** on 2026-12-28, with only plan texts changed, `npm run check` took 5.38 minutes
once, over its limit of 5, and 4.64 on an idle machine. This phase adds tests, so the first item that
adds many makes room for them, without raising the limit or testing less.

## Required scenarios

`payments.yaml` (32), 12 new ones in `events.yaml` and 11 in `setup.yaml`, all with `phase: "17"` in
`harness/required.yaml`, and the invariant `payments-leave-health` (item 5).

## What the owner can try

Start a match: 4 open tiles each. Move with one click. Scout with no Food and see Health pay. See one
event on a tile that two events name. See "3 (+5)" and the new icons.

## Known gaps

The new look of the map and of everything around it (18).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- The note keeps its name `- ready` after this deploy: phase 18 finishes it.
- Every rule in the note's points 3, 19 and 20 has a scenario for each case it names.

## For the owner's approval

- Q177.3 to Q177.5: end points of 0 show as "(+0)"; a button shows its price only when Health pays for missing Food; the board of a tile keeps the tile's own
  price. Options: no brackets at 0; prices on every button; the real price on the board. Shows up on the stats board, the tribes list and the buttons. Easy to undo.
- Q177.6: the rule about paying holds for techs too: Cheese (-2 Food) can take Health, and Farming (-1 Health) needs at least 2 Health. Option: only the prices the
  note names. Shows up on those abilities. Easy to undo.
- Q177.7: moving off a tile that is both Inhospitable and Easy going costs an Action; it was free. Follows from point 3 of the note.
- Q177.9 (harness): 3 scenarios that say the opposite of the new rules leave, with their names in `required.yaml`; 2 in `time.yaml` reach 0 Health in another way; 55
  are new. Shows up in the harness report.
- Q177.10 to Q177.12 (harness): 3 new fields in the scenario format, the invariant `payments-leave-health`, and new words in the exceptions for S2.4 and S2.5.
- Protected (WF-04), `harness/required.yaml`: the names above, the new file `payments` and the new invariant, all with phase 17.
- Q178: the deploy switches maintenance on and off by itself (added by the owner 2026-12-28). Running matches are closed and saved instead of stopping the
  release, and the site reopens when the deploy succeeds, before the live check. Shows up at every deploy. Easy to undo.
- Q183.1: when a release stops and maintenance was already on before it (an earlier deploy failed), it stays on. Option: switch it off, which could open a site with
  a changed database and old code. Shows up in what `npm run release` says. Easy to undo.
- Q183.2: when `git push` fails and GitHub does not say whether it arrived, maintenance stays on and the command says so. Option: switch it off while a deploy may be
  running. Easy to undo.
- Q183.3: a new workflow "Site secret" tries GitHub's copy of the secret at every branch push that starts the branch check, by reading `/site/maintenance`. A release
  refuses until that succeeded after the secret was stored. Option: find a wrong secret only when the deploy cannot reopen the site. Shows up on GitHub. Easy to undo.
- Q183.4: a release also refuses when changes outside `docs/` are not committed, and it runs only with the owner's approval of protected files. Easy to undo.
- Protected (WF-04), item 10: `.github/workflows/deploy.yml` has a last job, `reopen-the-site`, that switches maintenance off after a deploy that succeeded;
  `.github/workflows/site-secret.yml` is new (Q183.3); `kit.json` protects `tools/release/`, the new tools. `package.json` has the new commands `release`,
  `maintenance:off` and `site-secret:check`; no command of the check changed.
- Q183.6: a release refuses, with the site still open, when GitHub's check has not passed on exactly the code that would go live. Only documents, screenshots and the
  approval file may differ. Option: let the check run during the deploy, with the site closed. Shows up in what `npm run release` says. Easy to undo.
- Q183.7: after a failed `git push` the release waits up to half a minute for it to arrive after all, before it opens the site again. Option: keep the site closed
  after every failed push. Easy to undo.
- Q183.8: the command `npm run deploy`, which deploys with the site open, stays, with a warning in the plan's README. Option: remove it. Easy to undo.
- Protected (WF-04), findings F2 and F6: in `.github/workflows/deploy.yml` the first job, which decides whether the code was already checked, now uses the release's own
  tool. It ignores screenshots, looks back 50 commits instead of 5, and runs the check when GitHub gives no answer (before, no answer counted as "checked").
  `tools/release/` has that tool and the wait after a failed push. No check is left out that ran before, except for changes to screenshots alone.
- Q177.1: with 3 and 4 players, every neighbour of 1 in 100 start hexes is Mountain Belt, Sea or open sea. No tile can be opened there, and today such a Human can
  not move at all. The island is now drawn again until every start hex has a neighbour a unit can stand on, so each player always gets 4 open tiles.
  Options: open no tile there, or open one somewhere else. Shows up in who starts where; `setup.md` S2.4. Easy to undo.
- Q177.2: the spec gets the new wording at once, so `npm run harness:check` says that the published rulebook page is out of date until item 9 publishes it.
  Option: keep the wording in the phase file until then, as in phase 16. Shows up nowhere in the game. Easy to undo.

- Q179 (harness): the scenario of a city on an Easy going and Plenty tile starts with 1 Food instead of 2, because it left out the settlement's own +1 Food.
  Option: keep the start and expect 1 Food, which would not test the rule. Shows up in the harness report. Easy to undo.
- Protected (WF-04), item 2: `tools/harness/viewsForThen.ts` reads the new field `event` of a hex; `tools/simulator/findViewProblems.ts` compares the one event of a
  hex in place of the list.
- Q180.1: matches and saved games from before the deploy go on, from the map they have, with the new rules. Only their replays, kept to look into faults, no longer
  work. Option: close them all for good. Shows up in the list of saved games. Easy to undo before the deploy.
- Protected (WF-04), item 3: `tools/harness/matchValueForThen.ts` reads the new field `face_up_hexes`; `tools/simulator/simulateMatch.test.ts` has 3 other seeds,
  because the matches play out differently now (Q180.3). What it expects is unchanged.
- Protected (WF-04), item 4.2: `tools/harness/viewsForThen.ts` and the new `foodPricesForThen.ts` read the new field `prices`;
  `tools/simulator/findViewProblems.ts` compares the new prices in the view.
- Q181 (harness): the bots pay Health for missing Food while 4 Health is left, and the simulator fails when no match did. Option: bots that pay down to 1 Health.
  Shows up only in the harness report. Easy to undo.
- Protected (WF-04), item 5: `tools/simulator/` checks the invariant `payments-leave-health` (`findPaymentProblems.ts`, `paidCostOf.ts`), counts the payments in Health
  for Food, and `simulateMatch.test.ts` has 1 other seed, because the bots play differently; what it expects is unchanged. `tools/harness/GAME_DRIVER.ts` lists
  `face_up_hexes`, without which 4 scenarios of item 3 never ran.
- Q182.1: the second click of a double click never moves a unit or lets it stay, so a double click on the last tile to uncover only uncovers it. Option: a short wait
  before "Move here" can be clicked. Shows up on the map while scouting; UI2.2. Easy to undo.
- Q182.2: the four counts in the tribes panel have no equal columns any more, and age goes to a second line when the numbers are long. Option: smaller numbers in equal
  columns. Shows up in the tribes panel. Easy to undo.

## Waiting for the owner

- [x] **Publishing the rulebook page again** (claude.ai, "Dawn of Man rules"), for this whole phase. The owner agreed on 2026-12-28 to both: now with the new
  rules, and again after item 8 with the new icons. The first is done (version 1798465436-bb18); the second is done too (item 9, version 1798473767-d696).
- [x] **The live site's secret, stored once** (item 10; both copies stored 2026-12-28), so that a deploy can switch maintenance by itself. Needed before the deploy, not before building. It is
  the value of the Worker secret `SITE_SECRET`, from your password manager; the one in `.dev.vars` is for the local site and may differ. Claude never sees it.
  - [x] **The GitHub secret `SITE_SECRET`** (stored by the owner, 2026-12-28; `gh secret list` names it). The value has not been checked against the live site.
  - [x] **The local file `.env.site-secret`** (stored by the owner, 2026-12-28; the live site accepted it on a read of `/site/maintenance`), with the same value. In a Git Bash window of your own (not Claude Code's `!` prompt, since step 2 asks for the
    value):
    1. `cd "/d/03. Code/DawnOfMan"`
    2. `read -rsp "Site secret: " s && test -n "$s" && printf '%s' "$s" > .env.site-secret; unset s`, paste the value (nothing shows) and press Enter. This makes the
       file; git ignores it.

    Claude checks, without showing the value: `test -s .env.site-secret` and `git check-ignore .env.site-secret` succeed.
- **Told to the owner before the deploy** (nothing to do): matches and saved games from before the deploy can still be continued (Q180.1). They keep the tiles they
  have open, get no extra ones, and follow the new rules from the next action on. Only new matches start with 4 open tiles per player. If something goes wrong in an
  older match, it can no longer be played back from its beginning to find the fault.

## Progress

Weekly usage at the start: 7 % (shown in a 2x week)

Written by the starter (2026-12-28).

**Order:** 1, 2, 3, 4.1, 4.2, 5, 6, 7, 8, 9, 10. Only these depend on each other: 1 before all; 4.1 before 4.2 and 5; 3 before 5; 8 before 9. 10 depends on nothing. Two small jobs that
fit one helper: 3 and 5, 6 and 7, 8 and 9.

**For every builder:** read Q177 (`open-questions.md`) and the points of the note first.
- **The check.** The rulebook page was published with the new rules on 2026-12-28, so `npm run check` is green again. Item 8 changes the page's icons, and it then
  failed at `harness:check` until item 9 published it; since then every line is a real problem.
- **Time of the check.** On 2026-12-28, with only plan texts changed, `npm run check` took 5.38 minutes once, over its limit of 5, and 4.64 on an idle machine.
  The first item that adds many tests (2 or 4.1) makes room for them, without raising the limit or testing less. Look at the disk of the temp folder first
  (phase 16's notes: `TEMP` and `TMP` in `node_modules/.cache/` on D:).
- **`PROTOCOL_VERSION`** goes to 16 once, with the first item that changes a view (2 in this order); later items leave it. **`SAVE_SCHEMA_VERSION`** (9) goes
  up only when the saved state changes, or by item 3's answer below.
- The scenarios of this phase carry `phase: "17"`: the ordinary check runs and reports them but does not fail on them. Read the harness report for yours.
- `tools/harness/`, `tools/simulator/`, `tools/rulebook/` and `harness/required.yaml` are protected (WF-04): one line each under For the owner's approval.
- The sketches exist only in the main folder; copy the look, not the code.

- [x] **1 The new wording** (small). Points 3, 14 to 20. Spec, contradicting scenarios, new scenarios, `required.yaml`, `scenario-format.yaml`, `HARNESS.md`.
  - Done (2026-12-28). New rules: E1.7, S2.6, S2.7, A1.6, A1.7, TD2.4, UI2.11; TD2.3 is gone. 55 new scenarios. Those that fail today do so because the rule is not
    built or its field is not read yet; the others already pass, as guards.
  - For later items: 3: the setup scenarios use seeds on which only one hex can be opened, so any way of drawing it passes, as long as the island and the cards are
    dealt from the seed as today. 4.1: scenario 25 and 28 of `payments.yaml` show that an attack and a city take a tribe to 0 Health today. 5: "unit to lose" in the
    player's own actions now comes only from attacking a tribe with Throwing, so the simulator meets it less often (`tallyShortfalls.ts`).
- [x] **2 One event per tile** (large). E1.2, E1.4 to E1.7, UI2.2, UI2.5; `events.yaml`. One function gives a hex's event, or none, by the order of
  `EVENT_SPOT_NAMES`; `eventSpotsOf.ts` and `isEventSpotHex.ts` are the only places that compare cards with a hex, so ranking there reaches entering
  (`closedTileReasonOf.ts`), foraging (`isHexForageable.ts`, `plentyGainOf.ts`, `isPlentyChoiceHex.ts`), hunting, `moveUnit.ts`, `isInTradeRange.ts` and the end of
  the turn. In the view, `FaceUpHexView.eventSpots` (a list) becomes one event or null; the bots read it (`forageIntents.ts`, `isInhospitableHex.ts`, …). Client:
  `eventSceneOf.ts`, `eventBorderSvg.ts` and `heightOfBoard.ts` lose the case of two events. `eventSpots.spec.ts` and `eventSpotsOnHexes.ts` in `e2e/`.
  Harness: `event` on a hex of `view` (`viewsForThen.ts`).
  - Done (2026-12-28). `eventSpotOf.ts` (was `eventSpotsOf.ts`) gives a hex's one event or null, and `isEventSpotHex.ts` asks it, so every rule follows the ranking.
    `FaceUpHexView.eventSpot` replaces `eventSpots`; `PROTOCOL_VERSION` is 16. All 12 new scenarios of `events.yaml` pass (one corrected, Q179).
  - Differs: `eventSceneOf.ts`, `EventScene.ts` and their test are gone, since `EventScenery.tsx` now only picks one picture for one event; the places for animals and baskets
    together are gone too.
  - For later items: `npm run check` took 4.9 of its 5 minutes (`TEMP` on C:), and this item added no tests, so it made no room. Item 4.1, or any earlier item that adds
    many tests, makes it. The browser tests of `eventSpots.spec.ts` pass; its screenshots were not committed (the finisher retakes them).
- [x] **3 More open tiles at the start** (small). S2.4 to S2.7, M3.2; `setup.yaml`. In `createMatchSetup.ts`, after `dealCards`. Entering is `closedTileReasonOf.ts`,
  so item 2 comes first. S2.4 (Q177.1): one more reason to try again in the loop of `createIsland.ts`. 1,000 seeds for 2, 3 and 4 players in the island test,
  which the exception for S2.5 in `coverage-exceptions.yaml` names. Harness: `face_up_hexes`; `createStateFromGiven.ts` opens the tiles for the events of
  `given`, not for the dealt ones (HARNESS.md, `hexes`).
  - Done (2026-12-28). All 11 new scenarios of `setup.yaml` pass. `dealMatch.ts` makes the island, tribes and cards; `openHexesAtStart.ts` opens the 4 hexes per player
    for the events in the spots. The island test makes whole matches from 1,000 seeds for 2, 3 and 4 players and checks both start hexes and opened hexes.
    `SAVE_SCHEMA_VERSION` stays 9: older matches and saved games go on (Q180.1).
  - Differs: nothing in the rules. The full check took 4.33 minutes.
  - For later items: a browser test that needs a unit to enter a hex it scouts can meet a real room where none can be entered; `scoutAndMove.ts` then lets it stay
    (Q180.4), and item 6 changes its clicks. A later change to the shape of the saved state reopens Q180.1 and what the owner is told. Item 5: a change to the bots
    can again need other seeds in `simulateMatch.test.ts`. The browser tests' new screenshots were not committed (the finisher retakes them).
- [x] **4.1 Health pays for missing Food: the rules** (large). A1.5 to A1.7, TB3.2, TD2.4, U6.1, W1.2, W1.4, W1.5, T5.13; `payments.yaml`. All prices go through
  `payHexCost.ts`, except scouting (`canPayForScouting.ts`, `tribeAfterScoutingPaid.ts`), which joins it. `forageHexForTribe.ts` serves both a unit's foraging and the
  attack's (`finishAttack.ts`), so it needs to know which; `forageCityHex.ts` is the city's. `payFood.ts` is Food lost at the end of the turn and stays: it may
  reach 0. After this no payment takes Health to 0, so `applyHealthAtZero` goes from `receiveSpiritGuidance.ts`, `buildSettlement.ts`, `useAbility.ts` and foraging.
  - Done (2026-12-28). `realPriceOf.ts` works out what a tribe really pays (the Food and Health split, or nothing when it cannot pay), and `payHexCost.ts` takes it off, for
    every action, scouting included. An attack's and a city's foraging pass `"cannot_pay"` for missing Food. The first 29 scenarios of `payments.yaml` pass; the last 3
    read `prices` and are item 4.2's. The saved state, the views and the spec did not change, so nothing was published.
  - 3 engine tests expected a price to take Health to 0. Two now expect `cannot_pay`; the third, two tribes losing a unit after one attack, gets there with Throwing.
  - For later items: 4.2: `realPriceOf(tribe, cost, "paid_in_health")` gives the price to show, in negative amounts and without the zeros; it is undefined when the tribe
    cannot pay. The costs are `SCOUT_COST`, `forageEffectOf(tribe, hexForagedBy(tribe, hex))`, `SPIRIT_GUIDANCE_PRICES` with `SPIRIT_GUIDANCE_COST`, and an ability's `cost`.
    The view already offers the tiles to scout without Food. 5: the bots still never scout without Food or forage a Birth hex they lack the Food for.
- [x] **4.2 Health pays for missing Food: the view and the screen** (small). UI2.11; the scenarios of `payments.yaml` that read `prices`. The view gives the real price
  of each action that costs Food, from the one place of 4.1. Buttons: Scout, Forage the land, spirit guidance 4 (`SpiritGuidanceList.tsx`), abilities
  (`AbilityControl.tsx`). The board keeps the tile's own price (Q177.4). Harness: `prices` (`viewsForThen.ts`).
  - Done (2026-12-28). `own.foodPrices` in the view (`foodPricesOf.ts`) gives each action that costs Food its price in Food and Health and how much Food is missing; the
    buttons show it only when Food is missing: "Scout: -1 Health", "Forage the land: -3 Food -5 Health". The last 3 scenarios of `payments.yaml` pass. `PROTOCOL_VERSION`
    stays 16 (15 is live) and the saved state is unchanged.
  - An action the tribe cannot pay has no price in the view; its button then looks as before and is refused with the reason.
  - `e2e/unitActions.spec.ts` counts a Birth tile as one a new tribe can forage (3 Food and 5 Health), and shows the prices on a made-up island. Its screenshots were
    not committed (the finisher retakes them). The full check took 4.44 minutes.
  - For later items: 6: the "Scout" button's name can end in a price, so the browser helpers find it with `/^Scout\b/u`.
- [x] **5 The bots and the simulator** (small). The invariant `payments-leave-health` is in `invariants.yaml`. `canPayKeepingHealth.ts`, `scoutIntents.ts`,
  `forageIntents.ts`, `neededForage.ts`. Watch `simulated-match-ends` and `awake-seconds-per-action` (9.79 of 10 when phase 16 last noted it, and it moves with the bots).
  - Done (2026-12-28). The bots scout, receive spirit guidance 4, use abilities and forage with Health for missing Food while 4 Health is left (Q181.1). The simulator
    checks `payments-leave-health` after every such action and fails when no match paid Health for Food; `harness:phase-end` counted 129 such payments and no
    violation. The longest simulated match took 201 rounds (263 of 400 at the phase end); `awake-seconds-per-action` is 9.48 of 10. The full check took 4.43 minutes.
  - Differs: `SCOUT_COST` moved to `src/shared/`, since the bots cannot import the rules. One seed in `simulateMatch.test.ts` is another (66 to 54); what it expects
    is unchanged.
  - Found: 4 scenarios of item 3 (`face_up_hexes`) had never run, and only `harness:phase-end` fails on that. The game driver lists the field now and they pass (Q181.4).
  - For later items: a new field in the scenario format also goes into `GAME_DRIVER.ts` or `SITE_DRIVER.ts`; look for "cannot run yet" in the harness report. The
    ordinary run's bots build only 2 settlements in all its matches; a change to the bots that brings it to 0 fails the harness.
- [x] **6 Moving with one click** (small). Point 17; UI2.2. A `TileToChoose` with `action: null` is already taken with one click, as "Uncover" is: `moveChoiceOf.ts`
  and `scoutingChoiceOf.ts` give null, and `useTileChoosing.ts` does the rest. Check a drag that starts or ends on a glowing tile or its label, the small gold
  mark zoomed out, and Enter. Browser helpers that click twice: `tilesToChoose.ts`, `scoutAndMove.ts`, `moveIfPossible.ts`.
  - Done (2026-12-28). `moveChoiceOf.ts` and `scoutingChoiceOf.ts` give no second button, so one click or Enter sends the move or the stay. A label now stands above
    the board on every discovered tile (`TileChoiceButtons.tsx`), where it was. `chooseOnMap.spec.ts` shows it at all 3 sizes with the mouse, Enter, the small gold
    mark zoomed out, and two drags from a glowing tile and its label that move nothing; `scoutOnMap.spec.ts` sends "Stay here" and "Move here" with one click.
  - Nothing differs. The full check took 4.36 minutes. The only scenario that names UI2.2 (one event per tile, in `events.yaml`) runs and passes; the clicks are checked by the
    browser tests, as `coverage-exceptions.yaml` says. The "Stay" path of `scoutAndMove.ts` was tried in 3 real rooms by making it choose that path once.
  - For later items: `sentIntents.ts` in `e2e/` gives what a page really sent. A double click on the last tile to uncover can also move the unit, when the answer comes
    between the two clicks (fixed, below). The picture `tile-chosen` is gone; other new screenshots were not committed (the finisher retakes them).
  - Follow-up (2026-12-28): the double click did move the unit, shown by a test in `GameScreenScouting.test.tsx`. `useTileChoosing.ts` now ignores the second click of a
    double click on a tile taken with one click (`useRepeatedClick.ts`, Q182.1). `scoutOnMap.spec.ts` shows it on the tile and on its label in a real browser.
- [x] **7 Victory points as "3 (+5)"** (small). Point 14; SC1.4, UI2.4, UI2.6. `pointBoxesOf.ts`, `tribeCardLine.ts` and the tribes panel. The view has both numbers; the
  total after the match is their sum (`winnersOf.ts`, `totalPointsOf.ts`).
  - Done (2026-12-28). `victoryPointsText.ts` gives "3 (+5)", or only the total once the view has winners, to the stats board (own and another tribe's) and the tribes
    panel. Victory points and age share the board's first row. The scenarios of SC1.2 and SC1.4 in `scoring.yaml` run and pass.
  - The full check took 4.44 minutes.
  - Differs: the four counts in the tribes panel no longer have equal columns, since "23 (+14)" does not fit in a quarter of it at 1280 wide; age goes to a second line
    when the numbers are that long.
  - For later items: 8: nothing on the game screen shows the end points icon any more; it is left in `GAME_ICON_NAMES.ts`, `GameIconName.ts`, `STAT_WORDS.ts`,
    `iconColourToken.ts`, its colour token and `StatText.test.tsx`.
- [x] **8 The three icons** (small). Points 15, 16 and 18; UI2.9. `brush-*.svg` in `design/sketches/dark-map/`, one colour (`currentColor`) in the 24 by 24 box like those
  in `src/client/icons/`. `end-points.svg` goes, with its name in `GAME_ICON_NAMES.ts`. `APPROVED.md` there says how much room the stats boxes leave above an
  icon. Culture is on the rulebook page.
  - Done (2026-12-28). The three approved drawings are the icons now, in the colours the stats had. The end points icon, its name and its colours are gone. Looked at in a
    browser at 1280x720 on the stats board, the tribes panel, the map, the Traditions window and the rules page (light and dark). The game code is 443 of 600 kB.
  - For later items: the room above an icon in the stats boxes (`APPROVED.md`) belongs to the painted edge of phase 18; today's boxes have enough. New screenshots were
    not committed (the finisher retakes them).
- [x] **9 The rulebook page** (small). `npm run rulebook`; compare the live page's version and hashes (`list_files`) with `docs/rulebook/published.json`, and stop when
  someone changed it; publish `dist/rulebook/index.html` and any changed picture to that artifact only; check the live hashes and record them with the version.
  The owner has agreed (Waiting for the owner). The page already has the new rules (2026-12-28); this publishes it again with the new icons. Look at the start figure (`startFigure.ts`): S2.6 opens 2 more hexes.
  - Done (2026-12-28). The live page was still the recorded version 1798465436-bb18 with the recorded hashes, and the new page differs from it only in the Culture icon. The
    same artifact is now at version 1798473767-d696, its sharing untouched; all 461 live hashes match `published.json`. The full check took 4.34 minutes.
  - The start figure shows only the start hexes, as its caption says, and that is still true, so it stays.
  - For later items: a later change to the rules text or to an icon on the page needs another publication, which the owner's agreement covers only for this phase.

- [x] **10 The automatic maintenance switch** (large). Builds item 10, Q178, RM9.1 to RM9.4, `kit/process/release.md`. The server's side exists: `GET` and `POST
  /site/maintenance` (`answerMaintenanceRequest.ts`; `MaintenanceState`: `isUnderMaintenance`, `inProgress`, `testMatchesInProgress`, `openRooms`), secret in
  `Authorization: Bearer`; without it the answer is 404. Each `POST` closes at most 20 rooms. `switchMaintenanceOn.ts` in the client has the loop and stops after 3
  steps that close nothing: a release that cannot reach 0 must stop too, and switch off. The live address is `liveUrl` in `kit.json`.
  - The local file is `.env.site-secret`, already ignored by `.env.*`; the GitHub secret is `SITE_SECRET`. `.dev.vars` also holds a `SITE_SECRET`, for the local
    site: never read the live one from there.
  - Nobody has checked yet that the GitHub secret has the live site's value. A wrong one shows only in the workflow's last job, as a 404, with maintenance left
    on. Plan a check before the first release switches anything on.
  - What starts a deploy: `paths-ignore` in `deploy.yml`; read it from there, so the two cannot drift apart. The push needs master checked out and merged.
  - The last job: `needs: deploy`, `if: needs.deploy.result == 'success'`. It must fail visibly when the site does not say that maintenance is off.
  - Tests with a stand-in for the site, git and `gh`: every way it can stop, and that no output holds the secret. Never try it on the live site while building.
  - The new tool grades nothing but closes the live site: put its folder in `protectedPaths` with a line for the approval.
  - **For the deployer:** follow "Deploying" in `docs/plan/README.md`: `npm run release` in place of `git push`, then the live check with the site open.
  - Done (2026-12-28), `tools/release/`. Tried from start to end on a local server with 25 open rooms and a local git remote: a push that fails (the site opened again),
    a push that arrives, a second release with nothing to push, and switching off. A read of the live site accepted the local secret. Not tried: the two workflows,
    which only GitHub can run. The full check took 4.35 minutes.
  - Differs from the kit: the last job's condition is `!cancelled() && needs.deploy.result == 'success'`. Without `!cancelled()` GitHub skips it whenever `check` was
    skipped, which is so at every normal deploy, and the site would stay closed.
  - **For the finisher and the releaser:** the push also starts the run "Site secret". It must succeed too, or the release refuses. This works on the first
    release, because GitHub runs a branch's own workflow files on a push to that branch.

### Finish

Finisher (2026-12-28).

- `required.yaml` carries phase 17 for the new scenarios and the invariant `payments-leave-health`; `docs/enforcement.md` already names the release tool.
- Local: `npm run check` passed in 4.34 minutes and `npm run harness:phase-end` passed, both with `TEMP` and `TMP` in `node_modules/.cache/`. 893 of 893
  scenarios pass, none "cannot run". `simulated-match-ends` 263 of 400 rounds; `awake-seconds-per-action` 9.48 of 10, as at item 5.
- GitHub, on `071ed78`: "Check" run 52338051037 passed (check 8.4 minutes; browser tests 1280x720 16.5, 1920x1080 12.6, 2560x1440 11.4 and 9.4). "Site secret"
  run 52338051192 passed, so GitHub's copy of the secret opens the live site.
- Screenshots: the 201 tests of the spec files that take them passed locally in 4 parts. 201 pictures committed (the screens of a match, the match records and the
  rules page, 9 of them new); the lobby, account and waiting room pictures differed only by names and times and stay. `harness/screens/` is 58 MB.
- Looked at 1280x720: the event tiles, the tribes panel, the new icons, the move button, the prices in Health and the rules page. One finding, F1.

Findings:

- [ ] **F1** At 1280x720 a tribe's age can be out of sight in the tribes panel: once the points read like "0 (+10)", age goes to a second line (Q182.2), and
  with "Find on the map" open the panel is too short to show it (`harness/screens/eventSpots.spec.ts/event-tiles-1280x720.webp`; half cut in
  `unitActions.spec.ts/missing-food-1280x720.webp`). Before this phase the four counts were in one row. The list scrolls, so nothing is lost.

Phase review (2026-12-28, on `cd4cb28`): ready after fixes. No rule error found; every point of the note this phase builds is met. F1 judged "should fix": keep the
four counts on one line for ordinary values such as "0 (+10)", and let only long ones like "23 (+14)" wrap.

- [x] **F2** (must fix) The Deploy workflow will not count this branch as tested, so the full check runs while the site is closed. `.github/workflows/deploy.yml`, job
  `tested`, looks back at most 5 commits and stops at the first that differs outside `docs/` and the approval file; the screenshots commit `c4b0df7` changed only
  `harness/screens/`, which `check.yml` ignores, so it has no Check run. If that check then fails once, the site stays closed. Fix: leave `harness/screens` out of
  the comparison and look back further; `npm run release` refuses when no passed Check covers the code; a README step under "Deploying".
  - fixed: the release and the workflow use one tool, `tools/release/findPassedCheck.ts` (Q183.6). Tried on a trial merge of this branch into master, with GitHub's
    real list of runs and a clone as shallow as GitHub's: it finds `071ed78`, where the old step found nothing; one more commit with code makes it "not tested".
    Only GitHub can run the workflow itself.
  - For the releaser: these fixes are code, so the branch needs a new passed Check before the release; the pictures, documents and approval after it do not.
- [ ] **F3** (should fix) A held Enter key can move a unit by accident: the first glowing tile gets the focus, and the repeated key presses it with click count 0, which
  the double-click guard lets through (`src/client/useRepeatedClick.ts` line 7, `TileChoiceButtons.tsx` lines 37 to 43). Fix: ignore a click from a repeated
  keydown, with a test; a separate Enter still moves at once.
- [ ] **F4** (should fix) "For the owner's approval" is not complete: the 3 scenarios that left `required.yaml` are not named (Q177.9: "A player without Food cannot
  scout", "A price in Health can take Health to 0, and the tribe then loses a unit of its choice", "The choice of a unit to lose waits after a Health price takes
  Health to 0"); no line for Q177.8, Q180.2, Q180.4, Q181.2 and Q183.5; the line of Q177.2 is out of date.
- [x] **F5** (note) `npm run deploy` still deploys with the site open. Fix: "Deploying" in the README says it is not used for a phase, or the script goes, on the record.
  - fixed: "Deploying" says never to use it, nor `npx wrangler deploy` (Q183.8).
- [x] **F6** (note) When `git push` is cut off after GitHub has everything but before master moves (`tools/release/pushMaster.ts` lines 9 to 18, `runCommand.ts`), the
  release says that nothing was pushed and opens the site. Fix: wait and ask again, or treat it as unknown.
  - fixed: it asks again for half a minute, and says "unknown" when the last question gets no answer (Q183.7).
- [ ] **F7** (note) A match saved while an attack waits for the escape, on a tile that was both Easy going and Plenty with a Plenty choice made, finishes without
  foraging and says nothing (`src/rules/finishAttack.ts` line 17). Nothing breaks. At most a sentence in what the owner is told.
- [ ] **F8** (note) Only foraging is compared directly with the price the view showed (`foodPricesOf.test.ts`, `tools/simulator/findViewProblems.ts` line 64,
  `findPaymentProblems.ts`). Fix: the simulator compares the shown price with the Food and Health the action really took.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter and builder 1 | 18 | 354,042 | 58 | done |
| Builder 2 | 20 | 195,775 | 42 | done |
| Builder 3 | 33 | 205,692 | 41 | done |
| Builder 4.1 | 10 | 163,179 | 25 | done |
| Builder 4.2 and 5 | 44 | 302,971 | 70 | done |
| Builder 6 and 7 | 36 | 232,226 | 51 | done |
| Builder 8 and 9 | 13 | 203,621 | 44 | done |
| Builder 10 | 16 | 192,455 | 24 | done |
| Finisher | 42 | 147,605 | 50 | done, 1 finding |
| Phase reviewer | 4 | 275,575 | 47 | done, 7 findings |
| Fixer F2, F5, F6 | 13 | 142,086 | 19 | done |

## Report

Written by the releaser.
