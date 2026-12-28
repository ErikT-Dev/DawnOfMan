# Phase 17: Rules, moving and icons

Status: done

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

Nothing here is hard to undo unless its line says so. The numbers in brackets point to `docs/plan/open-questions.md`.

**What players notice**

- approved (2026-12-28). **Every player always gets 4 open tiles.** With 3 and 4 players, about 1 in 100 start tiles had only Mountain Belt and Sea around it, so nothing could be opened and that
  Human could not move. The island is now drawn again until this does not happen. Options: open no tile there, or one farther away. Shows up at the start of a match. (Q177.1)
- approved (2026-12-28). **When a unit could move onto none of the tiles next to it at the start, one is opened anyway**, also an Inhospitable one, but never Mountain Belt or Sea. This is how
  your note's point 19 was read. Shows up at the start of a match. (Q177.8)
- approved (2026-12-28). **The extra open tiles are drawn last**, after the turn order and the cards, so those stay as they were. Option: draw them earlier, which would change every island.
  Players see nothing of it. (Q180.2)
- approved (2026-12-28). **End points of 0 are shown too**, as "3 (+0)", so the number always means the same. Option: no brackets at 0. Shows up on the stats board and in the tribes panel. (Q177.3)
- approved (2026-12-28). **A tile's board keeps the tile's own price**, and what you would really pay stands on the button. Option: the real price on the board, which would change with every Food
  you gain. Shows up on the map. (Q177.4)
- approved (2026-12-28). **A button shows a price only when Health pays for missing Food**, as in "Scout: -1 Health". Option: a price on every button that costs Food or Health. Shows up on the
  buttons for scouting, foraging, spirit guidance and abilities. (Q177.5)
- approved (2026-12-28). **The new rule for paying holds for techs too**, so there is one rule: Cheese (-2 Food) can take Health, and Farming (-1 Health) needs at least 2 Health. Option: only the
  prices your note names. Shows up when those abilities are used. (Q177.6)
- approved (2026-12-28). **Moving off a tile that is both Inhospitable and Easy going costs an Action**; it was free. It follows from one event per tile, because Easy going does nothing there.
  Shows up when moving. (Q177.7)
- approved (2026-12-28). **A double click or a held key never moves a unit by accident.** The second click of a double click is ignored, and so is Enter or Space still held down from before. A new
  click or press works at once. Option: a short wait before "Move here" can be clicked, which slows everyone down. Shows up on the glowing tiles. (Q182.1)
- approved (2026-12-28). **On screens narrower than 1920 pixels the numbers and icons in the tribes panel are a little smaller**, so that influence, strength, points and age stay on one line. Option:
  the old size, with age on a second line that is out of sight while "Find on the map" is open. Shows up in the tribes panel. (Q182.2)
- approved (2026-12-28). **Matches and saved games from before the deploy go on**, with the tiles they have open and the new rules. They can no longer be played back from the beginning to look into a
  fault. Option: close them all for good. Shows up in the list of saved games. Easy to undo only before the deploy. (Q180.1)

**How the site is deployed**

- approved (2026-12-28). **The deploy closes the site and opens it again by itself** (you asked for this on 2026-12-28). It closes and saves running matches, and their players can continue them
  afterwards. Option: do not deploy while a match is running. Shows up at every deploy. (Q178.1)
- approved (2026-12-28). **The switch uses the address the site already has**, `/site/maintenance`. Option: the address the kit suggests. Shows up nowhere. (Q178.2)
- approved (2026-12-28). **If the site was already closed when a release began, it stays closed when that release stops**, because an earlier deploy went wrong. Option: open it, perhaps with old code
  on a changed database. Shows up in what the release says. (Q183.1)
- approved (2026-12-28). **If nobody can tell whether the new version reached GitHub, the site stays closed**, and the release names the command that opens it. Option: open it while a deploy may be
  running. Shows up in what the release says. (Q183.2)
- approved (2026-12-28). **After a push that failed, the release waits up to half a minute** for it to arrive after all, before it opens the site. Option: keep the site closed after every failed push.
  Shows up in what the release says. (Q183.7)
- approved (2026-12-28). **GitHub tries its copy of the site's secret** at every push of a branch that is checked, and a release refuses until that has worked. It only reads. Option: find a wrong
  secret when the site cannot be opened again. Shows up on GitHub as "Site secret". (Q183.3)
- approved (2026-12-28). **A release also refuses, with the site still open,** when it is not on the main branch, when work is not committed, when GitHub would refuse the push, or when you have not
  approved the protected files. Option: find out after the site has closed. Shows up in what the release says. (Q183.4)
- approved (2026-12-28). **A release refuses when GitHub's check has not passed on the code that would go live**; only documents, screenshots and the approval file may differ. Option: run the check
  while the site is closed, for 8 minutes or more. Shows up in what the release says. (Q183.6)
- approved (2026-12-28). **If a match does not close after 3 tries, the release gives up**, opens the site and deploys nothing. A request without an answer is sent up to 5 times. Option: go on and
  cut the match off. Shows up in what the release says. (Q183.5)
- approved (2026-12-28). **The old command `npm run deploy` stays**, with a warning never to use it, because the kit's rules name it. Option: remove it. Shows up nowhere. (Q183.8)

**What the checks test** (shows up only in the harness report)

- approved (2026-12-28). **3 scenarios leave, because they say the opposite of your new rules** (Q177.9): "A player without Food cannot scout", "A price in Health can take Health to 0, and the tribe
  then loses a unit of its choice" and "The choice of a unit to lose waits after a Health price takes Health to 0". Option: none; they would fail.
- approved (2026-12-28). **55 new scenarios** test the new rules, and 2 about the turn clock bring a tribe to 0 Health by an attack, since paying no longer can. What those 2 expect is unchanged.
  Option: fewer cases than your note names. (Q177.9)
- approved (2026-12-28). **The scenario format has 3 new fields**: a tile's event, the open tiles and the prices. Option: leave these untested. (Q177.10)
- approved (2026-12-28). **A new check on every simulated match**: a payment leaves at least 1 Health and takes Health only for Food that is missing. Scouting, foraging, spirit guidance, abilities
  and building are checked; an attack is not, because the Health it takes is lost, not paid. Option: check only the scenarios. (Q177.11, Q181.2)
- approved (2026-12-28). **The simulated matches also compare the price a player was shown with what the action took.** Option: compare only foraging, as before. (Q181.5)
- approved (2026-12-28). **The written reasons why the island test covers S2.4 and S2.5 are longer**, since that test now also checks the open tiles. Option: scenarios in place of the test. (Q177.12)
- approved (2026-12-28). **The spec got the new rules before the rulebook page did**, so one check was red until the page was published. Both have the same text now. Option: hold the text back. (Q177.2)
- approved (2026-12-28). **The city scenario for an Easy going and Plenty tile starts with 1 Food instead of 2**, because it had left out the +1 Food of a settlement. Option: keep 2, which would pass
  with the old rule too. (Q179)
- approved (2026-12-28). **The bots pay Health for Food only while at least 4 Health is left.** Bots play only in tests. Option: down to 1 Health, and they would lose units. (Q181.1)
- approved (2026-12-28). **The check fails when no simulated match paid Health for Food**, so the rule is really tried. Option: do not count it. (Q181.3)
- approved (2026-12-28). **4 scenarios about the open tiles were skipped unseen and now run and pass**, after a missing word was added to a list. Option: none. (Q181.4)
- approved (2026-12-28). **3 simulated test matches use other random numbers**, because matches play out differently now. What they expect is unchanged. Option: none; the old ones no longer reach the
  moment they test. (Q180.3)
- approved (2026-12-28). **In the browser tests a scouting unit stays where it is when it can enter none of the tiles it found.** Option: always the same island. (Q180.4)

**Protected files** (WF-04; the changed files are listed by `npm run protected`)

- approved (2026-12-28). `harness/required.yaml`: the 3 scenarios above leave; the 55 new ones and the new check on payments come in, all for phase 17.
- approved (2026-12-28). `.github/workflows/deploy.yml`: its last job opens the site after a deploy that succeeded. Its first job decides with the release's own tool whether the code was already
  checked, and runs the check when GitHub gives no answer; before, no answer counted as "checked". Only a change to screenshots alone is no longer checked again.
- approved (2026-12-28). `.github/workflows/check.yml`: the browser tests at 1280x720 and 1920x1080 run in two jobs each, as at 2560x1440. On a slow computer at GitHub one job for all of them was cut
  off at its 20 minutes. Same tests, same limit; about 4 more minutes of GitHub's time per check. Option: a longer limit. (Q184)
- approved (2026-12-28). `.github/workflows/site-secret.yml` (new): tries GitHub's copy of the secret.
- approved (2026-12-28). `kit.json`: protects the new folder `tools/release/`, so later changes to it also come to you.
- approved (2026-12-28). `tools/release/` (new): the release described above, with its tests.
- approved (2026-12-28). `tools/harness/`, 4 files (`viewsForThen.ts`, `matchValueForThen.ts`, `GAME_DRIVER.ts` and the new `foodPricesForThen.ts`): read the 3 new fields of the scenarios.
- approved (2026-12-28). `tools/simulator/`, 16 files: check the payments and the shown prices, count the payments in Health and name them in the report, compare a tile's one event in place of a list,
  and use the 3 other random numbers.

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
  older match, it can no longer be played back from its beginning to find the fault. One rare case: a match saved in the middle of an attack on a tile that was both Easy going
  and Plenty finishes that attack, but the attacker gets nothing from the tile.

## Progress

Weekly usage at the start: 7 % (shown in a 2x week) At the end: 16 % shown. This week allows twice the usual usage, so the 9 points count as 18 in the statistics (14 → 32).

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

- [x] **F1** At 1280x720 a tribe's age can be out of sight in the tribes panel: once the points read like "0 (+10)", age goes to a second line (Q182.2), and
  with "Find on the map" open the panel is too short to show it (`harness/screens/eventSpots.spec.ts/event-tiles-1280x720.webp`; half cut in
  `unitActions.spec.ts/missing-food-1280x720.webp`). Before this phase the four counts were in one row. The list scrolls, so nothing is lost.
  - fixed: below 1920 wide the counts, their icons and the boxes' margins are a little smaller (Q182.2). Measured at 1280x720 with the browser's scroll bar and "Find on the
    map" open: even "23 (+14)" with strength 12 stays on one line in full. `eventSpots.spec.ts` checks "0 (+10)".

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
- [x] **F3** (should fix) A held Enter key can move a unit by accident: the first glowing tile gets the focus, and the repeated key presses it with click count 0, which
  the double-click guard lets through (`src/client/useRepeatedClick.ts` line 7, `TileChoiceButtons.tsx` lines 37 to 43). Fix: ignore a click from a repeated
  keydown, with a test; a separate Enter still moves at once.
  - fixed: shown first in a real browser (`scoutOnMap.spec.ts`), where both Enter and Space did move the unit. A glowing tile now ignores the repeats of a held key, so one
    press also no longer chooses a tile and takes its action ("Attack") in one go. A new press acts at once (Q182.1, UI2.2). The rulebook page does not show UI2.2.
- [x] **F4** (should fix) "For the owner's approval" is not complete: the 3 scenarios that left `required.yaml` are not named (Q177.9: "A player without Food cannot
  scout", "A price in Health can take Health to 0, and the tribe then loses a unit of its choice", "The choice of a unit to lose waits after a Health price takes
  Health to 0"); no line for Q177.8, Q180.2, Q180.4, Q181.2 and Q183.5; the line of Q177.2 is out of date.
  - fixed: the list is written again, one plain line for each point of Q177 to Q183, and compared with the list of `npm run protected`.
- [x] **F5** (note) `npm run deploy` still deploys with the site open. Fix: "Deploying" in the README says it is not used for a phase, or the script goes, on the record.
  - fixed: "Deploying" says never to use it, nor `npx wrangler deploy` (Q183.8).
- [x] **F6** (note) When `git push` is cut off after GitHub has everything but before master moves (`tools/release/pushMaster.ts` lines 9 to 18, `runCommand.ts`), the
  release says that nothing was pushed and opens the site. Fix: wait and ask again, or treat it as unknown.
  - fixed: it asks again for half a minute, and says "unknown" when the last question gets no answer (Q183.7).
- [x] **F7** (note) A match saved while an attack waits for the escape, on a tile that was both Easy going and Plenty with a Plenty choice made, finishes without
  foraging and says nothing (`src/rules/finishAttack.ts` line 17). Nothing breaks. At most a sentence in what the owner is told.
  - answered: a sentence under "Told to the owner before the deploy". The code stays, since it can happen only once, in a match saved before the deploy.
- [x] **F8** (note) Only foraging is compared directly with the price the view showed (`foodPricesOf.test.ts`, `tools/simulator/findViewProblems.ts` line 64,
  `findPaymentProblems.ts`). Fix: the simulator compares the shown price with the Food and Health the action really took.
  - fixed: `findShownPriceProblems.ts` compares them after every action that has a price in the view (Q181.5). `harness:phase-end` found no difference in all its matches.

Fixer of F1, F3, F4, F7 and F8 (2026-12-28): `npm run check` passed in 4.4 minutes and `harness:phase-end` passed. The 40 browser tests that take pictures of a match passed at
1280x720; those of F1 and F3 also at the two larger sizes. 64 pictures at 1280x720 are retaken; the larger sizes look as before.

- For the releaser: these fixes are code, so the branch needs a new passed Check. Nothing here needs the rulebook page published again.

Releaser (2026-12-28): the branch check on `2ed0e4f` failed, run 52351758680 ("Site secret" 52351758711 passed). Jobs: check passed (7.4 min); browser tests 2560x1440
2/2 passed (9.8), 2560x1440 1/2 failed (11.3), 1280x720 failed (15.5), 1920x1080 cancelled at its 20-minute limit. Nothing was rerun. The phase is back to in progress.

- [x] **F9** (must fix) `e2e/scoutAndMove.ts` picks the last step by the button's visible text (`filter({ hasText: lastStep })`). On a zoomed-out map a glowing tile is a gold
  mark without text (`TileChoiceButtons.tsx`), so no button matches and the test runs out of its 180 seconds. Seen in `firstPath.spec.ts` at 1280x720; the trace shows the
  product working. It depends on the random island. Fix: pick the button by its accessible name, which starts with "Move here" or "Stay here" also on a mark. The helper's
  text filter came with item 6.
  - fixed: the helper picks the button by its accessible name. `loseFirstUnit.ts` also waited for text on a glowing tile and now reads the name. `firstPath.spec.ts` zooms the
    second player's map all the way out first: at 1280x720 the tiles are then marks without text, where the old filter found 0 buttons. At the two larger sizes the
    smallest map still shows the text. The other tests that read a tile's text use a fixed island and check the text itself, so they stay.
- [x] **F10** `e2e/continueSavedGame.spec.ts:145` at 2560x1440: for 5 seconds the clock shown never matched the time worked out from the last view (within 1 second). This
  phase changes neither the test nor, as far as seen, the clock. Cause not known.
  - fixed, a fault in the test; the game's clock was right. By the trace, the browser was busy and answered the first question after 3.9 seconds: it read "7:24", right when asked
    (444.1 seconds left), but the test compared it with the time at which the answer came (440.2 left). The second answer, "7:19", was right too, but came 3 ms after
    the 5 seconds. The test now reads the text and the time in the browser in one step; the 1 second and the 5 seconds are unchanged. With the clock made 3 seconds wrong
    on purpose, it fails.
- [x] **F11** The job `browser-tests (1920x1080)` was cut off at 20 minutes with 74 of 77 tests passed and none failed (12.6 minutes on `071ed78`). Probably a slow runner;
  if it happens again, split the size in two jobs as 2560x1440 is (a protected file).
  - fixed: a slow runner, and a job without room for one. The 74 tests that finished took 1.67 times as long as on `071ed78`, also those that open one still page, while the
    other three jobs of the same run took 0.84 to 1.20 times as long. This phase added one test per size (9 to 15 seconds) and made no group of tests slower at all
    sizes. A slow runner would cut off 1280x720 too (16.5 minutes on `071ed78`), so both sizes now run in two jobs, as 2560x1440 does (Q184).
  - No common cause: F9 came from the random island; a busy or slow runner brought out F10 and F11.

Fixer of F9 to F11 (2026-12-28): `npm run check` passed in 4.6 minutes. Browser tests passed locally: `firstPath.spec.ts` 6 times at 1280x720 and once at each larger size,
`continueSavedGame.spec.ts` at all three, `tribeBoards.spec.ts` at 1280x720, `fullRoom.spec.ts` and `rematch.spec.ts` at 1280x720 and 2560x1440. Only tests and the
workflow changed, so no picture is retaken.

Branch check on `dbc291a`, run 52360241703, **failed**; "Site secret" 52360241657 passed. Minutes: check 10.6; browser tests 1280x720 8.5 and 9.9, 1920x1080 9.9 and 9.3,
2560x1440 2/2 12.3, all passed; 2560x1440 1/2 failed (11.3), 40 of its 41 tests passed. Nothing was rerun, since the cause was found.

- [x] **F12** The same line as F10 failed again at 2560x1440: the fix of F10 was not enough. The trace shows no wrong clock: the browser did not answer at all for 5.4 seconds
  after the new windows opened, probably because three windows draw their first map at once on 2 processors, so the 5 seconds ran out during the first question.
  - fixed: the test waits until the maps of the three windows stand still (`steadyMapPicture.ts`) and only then starts its 5 seconds. A freeze of
    9 seconds put in on purpose gives GitHub's message without the fix and passes with it; a clock 3 seconds wrong still fails.
  - Also fixed: the test looked for the list "Players", which for a moment also matched two lists of the lobby; it failed so once locally. It now asks for "Players (".
  - No sign that this phase makes a match open slower: at 2560x1440 the test took no longer on `071ed78` than in phase 16.
  - For the releaser: the branch needs one more push and a passed Check.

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
| Fixer F1, F3, F4, F7, F8 | 26 | 230,711 | 46 | done |
| Releaser | 27 | 136,453 | 44 | partial, the branch check failed |
| Fixer F9 to F12 | 59 | 206,391 | 52 | partial, one browser test failed on GitHub again |
| Releaser, second round | 16 | 92,137 | 22 | done, ready to deploy |
| Deployer | 6 | 113,142 | 23 | done, phase deployed |

## Report

Written by the releaser (2026-12-28), and brought up to date after findings F9 to F12.

**Deployed** (2026-12-28): merge `20f35fc`, Deploy run 52370204925 (all jobs succeeded; `check` skipped, the code had passed on `f0db13d`), Worker version
`c863cee5-fd3f-4491-8c97-8b8c5fddce88`, no database migration. The release closed 3 running matches and 0 test matches; the site was closed for about 3.5 minutes.
Live check: the site is open, the new bundle is served, the home, rules, sign-up, log-in and forgotten-password pages load without errors, and the rules page shows the new
Culture icon. Not tried: creating a room or playing a match (the human check keeps automated browsers out), and continuing a closed match.

### What was built

- **One event per tile.** A tile that two event cards name now has only one of the two events.
- **More open tiles at the start.** Every player begins with 4 open tiles.
- **Health pays for missing Food.** When you lack Food for an action, Health covers the rest, and the button shows what you pay before you click. Paying never takes your
  last Health.
- **Moving with one click.** "Move here" and "Stay here" act at once. A double click or a held key does not move a unit by accident.
- **Victory points as "3 (+5)"**: what you have, and what the end of the match will add. After the match, only the total.
- **New icons** for Culture, victory points and Craft, also on the rulebook page, which is published with the new rules.
- **The deploy closes and opens the site by itself** (your request of 2026-12-28).

### What to try after the deploy

Start a new match: each player has 4 open tiles. Move with one click. Scout with no Food and see Health pay. Look for a tile that two events name and see only one. See
"3 (+5)" and the new icons.

**Matches and saved games from before the deploy can still be continued.** They keep the tiles they have open and follow the new rules from the next action on.

### The checks

- The full check on this computer passed on the final code (4.4 minutes), and the long run of simulated matches passed on the same game code.
- GitHub checked the branch twice after the review, and both times one or more browser tests failed (F9 to F12). Each time the fault was in the tests or in a slow
  computer at GitHub, not in the game.
- The browser tests now run in two parts for each of the three screen sizes (before, only the largest size did). A slow computer at GitHub had cut one of them off at its
  20 minutes. The tests and the time limit are the same; each check uses about 4 more minutes of GitHub's time (Q184).
- The last fix (F12) is checked on GitHub with the version that carries this report. You are asked to approve only if that check passes.

### Differences from the plan

- The automatic maintenance switch was added to this phase while it was being planned.
- On screens narrower than 1920 pixels the numbers and icons in the tribes panel are a little smaller, so that the four counts stay on one line.
- Points 3 and 14 to 20 of your note are built. The note stays as it is, since phase 18 finishes it.

### Not yet tried for real

`npm run release` as a whole, against the live site, and the changed Deploy workflow run for the first time at this phase's deploy. The release was tried from start to end
on a local copy of the site, and GitHub's copy of the secret was shown to open the live site. If the deploy goes wrong after the site has closed, the site stays closed
until it is put right.

### Decisions

All are under **For the owner's approval** above, the protected changes included. None is **hard to undo**; the one about older matches is easy to undo only before the
deploy (Q180.1).

### The review

The review found no rule error and judged the work ready after fixes.

| Finding | What it was | What happened |
|---|---|---|
| F1 | At 1280 wide a tribe's age could be out of sight. | Fixed. |
| F2 | The full check would have run while the site was closed. | Fixed. |
| F3 | A held key could move a unit by accident. | Fixed. |
| F4 | The list for your approval was not complete. | Fixed. |
| F5 | The old command `npm run deploy` deploys with the site open. | Documented as never to be used. |
| F6 | A cut-off push could open the site too early. | Fixed. |
| F7 | A rare old match finishes an attack with no food from the tile. | Told to you above; the code stays. |
| F8 | Only foraging was compared with the price shown. | Fixed: every shown price is compared. |

GitHub's checks after the review found four more, none of them a fault in the game:

| Finding | What it was | What happened |
|---|---|---|
| F9 | A browser test could not find a move button on a zoomed-out map, on some islands. | Fixed in the test. |
| F10 | A test of the turn clock read the clock and the time at two different moments. | Fixed in the test. |
| F11 | A slow computer at GitHub cut one part of the browser tests off at 20 minutes. | That part and one other now run in two halves. |
| F12 | The same clock test gave up while three new windows were still drawing their maps. | Fixed in the test: it waits for the maps first. |
