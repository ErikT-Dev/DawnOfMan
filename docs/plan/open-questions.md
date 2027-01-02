# Open questions

Questions Claude solved on its own, and every harness change, dependency and platform setting it
made, numbered Q1, Q2, … (`kit/process/plan.md`, "Deciding without the owner"). Each entry: the
question, where it came from, the options, the solution chosen and why, and where it was
implemented (spec rule, commit, phase). The owner reviews them when version 1 is done.

## Q1. Which module parts are wired in before there is any code?

- **From:** creating the project from DevKit 0.5.0 (2026-12-06).
- **Question:** the modules bring configs that need code to exist: Vite, Playwright, size-limit,
  wrangler, dependency-cruiser and the layer `tsconfig` files fail on an empty `src/`.
- **Options:** placeholder source files now, or wire those parts in phase 01 when the first code
  exists.
- **Solution:** phase 01 wires them, as each module's `MODULE.md` "Project setup" describes,
  with no placeholder code now. Until then `npm run check` runs the types of `tsconfig.json`,
  lint, knip, jscpd, secretlint, the harness check and Vitest. Kept from the modules now:
  `.dependency-cruiser.cjs`, `tsconfig.engine.json`, `tsconfig.client.json` and the
  workflows. Set aside, to copy from the kit in phase 01: `playwright.config.ts`,
  `.size-limit.js`, `e2e/test.ts`, `src/client/testing/cleanUpAfterEachTest.ts`.
- **Where:** `docs/plan/README.md`, "Decisions needed before certain phases".

## Q2. Dependencies at creation

- **From:** creating the project from DevKit 0.5.0 (2026-12-06).
- **What:** the core check tools and the ESLint plugins the kit's config parts load, all dev
  dependencies, none in the client bundle: `@eslint-community/eslint-plugin-eslint-comments` 4.8.1, `@eslint/js` 9.39.5, `@secretlint/secretlint-rule-preset-recommend` 13.0.7, `@types/node` 24.19.2, `@vitest/coverage-v8` 4.1.11, `@vitest/eslint-plugin` 1.6.27, `ajv` 8.20.0, `eslint` 9.39.5, `eslint-plugin-functional` 10.0.1, `eslint-plugin-import-x` 4.17.1, `eslint-plugin-jsx-a11y` 6.10.2, `eslint-plugin-react` 7.37.5, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-sonarjs` 4.2.2, `eslint-plugin-testing-library` 7.16.2, `jscpd` 5.4.1, `knip` 6.41.0, `prettier` 3.9.10, `secretlint` 13.0.7, `typescript` 6.0.3, `typescript-eslint` 8.71.2, `vitest` 4.1.11, `yaml` 2.9.1.
- **Versions:** pinned exactly; every version was already in use in a working project, so each
  release is well over 14 days old.
- **Without them:** there is no `npm run check`.

## Q3. Cloudflare account

- **From:** creating the project from DevKit 0.5.0 (2026-12-06).
- **Solution:** `deploy.yml` uses the owner's existing Cloudflare account, so the Free plan's
  daily limits are shared with the owner's other Workers on it (CF-02); the budgets are set
  with that in mind. Confirmed by the owner (2026-12-06).

## Q4. Project name

- **From:** the owner (2026-12-07).
- **Solution:** the project is named Dawn of Man, as in the rulebook artifact ("Dawn of Man
  rules"): the folder `DawnOfMan`, the package `dawn-of-man`, and "Dawn of Man" in the docs,
  the spec and the harness. The original board game's files in `docs/original-board-game/` keep
  their own names.

## Q5. The spec is written from the approved rulebook

- **From:** the owner approved the "Dawn of Man rules" page (version 1796676135-0bf1) and asked
  for the spec (2026-12-07).
- **Solution:** `harness/spec/` holds the rulebook as numbered rules, one file per topic
  (`overview.md` lists them), plus `data/hexes.yaml` (84 hexes) and `data/cards.yaml` (152
  discovery cards). The data is made from the transcribed board game files with the same
  corrections the page used: spelling of tech names, the newer replacement cards, Production
  hexes giving +2 Production, and "tile" written as "hex". The spec now wins over the page; the
  page will be generated from the spec.
- **Where:** `harness/spec/`.

## Q6. What the spec adds to the rulebook page

- **From:** writing the spec (2026-12-07). The page left these open or implied; each is decided
  here and written into the spec.
- **Spending experience is an action.** The page's list of actions in 7.1 says it is complete
  but leaves out spending experience and clearing its marks, which section 5.5 describes. The
  spec lists it as an action (A1.4).
- **Losing units can break the unit limits.** The page says a tribe "can never have" more
  Warriors than Humans, but Health 0 lets the player choose which unit to lose. The spec lets
  the loss stand: the limits stop creating and training only, and a tribe with no Human cannot
  create units until it has one again (U2.3, TB3.4). The other option, forcing the loss onto a
  unit that keeps the limits, takes the choice away that the page gives.
- **Tech wordings the page does not explain.** "+3 resource counters" raises the resource limit
  by 3, "-1 upkeep counter" lowers the upkeep level by 1, "Increase Food limit by 3" raises the
  Food limit, and "increase Action/Influence count by 1" raises the count from the next morning
  (TB1.4, TB2.3, D7.12 to D7.14).
- **What each player sees.** The page says every board is open. The spec adds what is hidden:
  face-down hexes, the order of the decks, and the seed (V1, V2).

## Q7. The rule files are not yet listed in `kit.json`

- **From:** writing the spec (2026-12-07).
- **Question:** once a rule file is listed in `harness.ruleSpecs`, `npm run harness:check` fails
  for every rule with no scenario and no owner-approved exception. The spec has 238 rules and no
  scenarios yet.
- **Options:** list the files now and leave the check red; list them now with exceptions, which
  need the owner's approval; or list them when their scenarios are written.
- **Solution:** the files are listed in `kit.json` together with their scenarios, while the
  phases are planned, before phase 01 starts. Until then the rules are not checked for coverage
  and `npm run check` stays green.
- **Where:** `kit.json`, `docs/plan/README.md` "Before phase 01".

## Q8. The rulebook page is generated from the spec

- **From:** the owner asked for a script that makes the rulebook page from the spec, and a check
  that fails when the published page no longer matches (2026-12-07).
- **Solution:** `npm run rulebook` builds `dist/rulebook/index.html` from `harness/spec/` (the
  rule files in the order of `tools/rulebook/RULEBOOK_SECTIONS.ts`, the pitch of `overview.md`,
  `data/hexes.yaml` and `data/cards.yaml`) and from the page's look in `tools/rulebook/page/`
  (styles, font, icons and scripts taken from the approved page). The card pictures are in
  `docs/rulebook/art/` and are published beside the page. Every rule shows its number and has
  its own link, so the owner can name a rule in a comment. The figures follow the spec: the
  start hexes of the map figure are read from S2.2.
- **The check:** a script cannot read the claude.ai page, so `docs/rulebook/published.json`
  records what was published: the artifact, its version and the sha256 of every file. The
  harness check (`tools/harness-check/PROJECT_HARNESS_CHECKS.ts`, the kit's place for project
  checks) builds the page and fails when its hash, or a picture's, differs from that record.
  After each publish the record is updated from the artifact's own file list, whose hashes are
  the published bytes, so the record can be compared with the live page at any time.
- **Changed:** the page now reads as the spec does ("the tribe", numbered rules) instead of the
  approved page's own wording; the content is the same, plus what Q6 adds.
- **Where:** `tools/rulebook/`, `docs/rulebook/`, `package.json` (`rulebook`).

## Q9. The island map in the spec

- **From:** the owner approved the map design and answered its rule questions (2026-12-08, D10).
- **Harness change:** `harness/spec/setup.md` S2.1 to S2.5 replace the 12 by 7 grid, the
  neighbouring start hexes by column and row, and the swap of a Mountain Belt or Sea start hex;
  `harness/spec/map.md` adds M1.6 (the ring of sea) and M3.3 (the island's outline is known).
- **Checked before writing:** on an island of this size, start hexes that meet every part of
  S2.4 exist for 2, 3 and 4 players. With both start hexes 4 from the centre, 3 and 4 players
  do not fit; the owner chose one rule for all player counts (one 4 and one 5 from the centre).
- **The rulebook page:** its map figure showed the start hexes of the old S2.2 on the 12 by 7
  grid; it now shows the approved island picture with the start rules (Q8).
- **Where:** `harness/spec/setup.md`, `harness/spec/map.md`, `tools/rulebook/`.


## Q10. Statements removed under RB-01

- **From:** the owner asked for rule RB-01 (`rules/rulebook.md`) and for the spec to be checked
  against it (2026-12-08).
- **Harness change:** three statements that ruled out nothing a player could do are removed:
  ST1.4 ("Settlements never move"), TB6.4 ("Craft has no other use") and the last sentence of
  T6.1 ("The cards left in the row are not taken"). ST1.4 and TB6.4 are retired ids. No
  behaviour changes: no rule moved a settlement, spent craft or took cards after the game ended.
- **Kept:** every other negative statement forbids or limits something a player could try, has
  a cost, or settles a case the other rules leave open.
- **Where:** `harness/spec/settlements.md`, `harness/spec/tribe.md`, `harness/spec/turns.md`.

## Q11. The owner's comments of 2026-12-08 on the rulebook page

- **From:** three comment threads on the rulebook page, answered by edits made to the page
  itself, outside the spec. They are now in the spec, so the generated page carries them.
- **Harness change:**
  - There is one way to discover techs: S5 ("Game mode", S5.1) and D5.4 are retired, and D5.3
    says a card's techs may be discovered in any order.
  - The events are a deck: S4.3 keeps the other 21 face down as the event deck, T1.4 and E1.3
    discard the 3 cards each night and draw the next 3, and the deck is reshuffled from all 24
    only when it runs out.
  - No free discovery card: T2 is "The beginning of the game", and T2.1 keeps only the 1
    Production each player gains then; S3.1 starts the resource pool with it.
  - "The beginning of the game" replaces "at the start" for anything before the first turn of
    the first round (S1.2, M3.3, M5.1, W3.4).
  - D1.1 says what a tech is; "tech card" is not used.
- **Not carried over (RB-01):** the page's "no player holds a discovery card", the "Discovery
  cards: none" starting value, "There is only one game mode" and the new D5.4 ("never requires
  another tech first") said only that a removed rule no longer applies.
- **Settled (Q16):** right after a reshuffle, an event discarded the winter before can come up
  again at once; the owner allows it.
- **Where:** `harness/spec/` (setup, turns, discovery, events, map, working, `data/cards.yaml`),
  `tools/rulebook/renderGameDataSections.ts`.

## Q12. Marc's comments of 2026-12-09 on the rulebook page

- **From:** 19 comment threads by Marc, a guest commenter on the rulebook page. The owner went
  through them with Claude and approved every proposed answer (2026-12-09).
- **Renames:**
  - The resource Research is Idea; the Research working type is Experimenting, and techs that
    said "Research +1 …" say "Experimenting +1 …" (`data/cards.yaml`, `data/hexes.yaml`).
  - Day and night rounds are summer and winter rounds; morning and evening stay the parts of a
    turn.
  - A tribe's own land type is its home terrain; the tradition is Choose home terrain.
  - The event spot Barred is Inhospitable; the tradition Larger stores is Better Storage; the
    ring of sea is the open sea.
- **Rule changes:**
  - TB1.2: a resource gained into a full pool may take the place of one the player gives up.
  - TB3.1 names Healthier life's +2 Health limit; it is still adopted once.
  - M1.4: a food hex is a hex whose working type is Food (30 hexes, before 57 with a food type
    at the bottom). Settlements, hunting, the Leader's and the settlement's bonuses follow. A
    food type named by a tech or event still means the bottom type.
  - E1.4, W1.6: Inhospitable hexes are not worked or hunted on, also by a unit already on one
    or by a city.
  - E2.1: the 2 Impassable event cards are Empty cards; the deck stays at 24, 5 of them Empty.
  - SC1.1, SC1.5, D5.1: the free Idea of a summer round scores no victory point.
  - D2.2: one refill rule for every player count; every second card taken from the row in the
    game discards the first remaining card, and the row is refilled to 3.
  - U5.1: creating a [Human] needs 2 [Human] on neighbouring hexes; the new one goes next to
    either, and they stay untapped.
  - U6.5: each scout gives 1 craft. ST3.2, T5.4: a village gives 1 craft every evening of its
    owner's turn; a city keeps it (ST3.4).
  - TR1.5: a trade gives +1 Food or +1 Action, the trader's choice; the Action is added to the
    next morning's Action.
  - TB7.2: the upkeep level goes down to −5; below 2 it costs nothing.
- **Chosen by Claude, approved by the owner:** the −5 floor of the upkeep level, and the
  counter of D2.2 running over all players and ages.
- **Settled (Q13, Q16):** Q13 moved every decision but the unit lost at 0 Health into the
  actions; a choice not made in time is made at random (TL3.2).
- **Where:** `harness/spec/`, `tools/rulebook/RESOURCE_NAMES.ts`, the Idea icon,
  `tools/rulebook/buildRulebookPage.ts`.

## Q13. Decisions move into the actions part of the turn

- **From:** the owner (2026-12-09 and 2026-12-10): as many decisions as possible are taken
  during the actions, so that ending a turn usually needs no further input.
- **Harness change:**
  - A turn is morning, actions and end of turn (T3); each action's result applies at once.
  - Working a hex is an action, Work (W1.1): an untapped [Human] or [Leader] works its hex at
    no Action cost and is tapped; a choice on the hex is made then. A [Warrior] or [Leader] that
    attacks works the attacked hex as part of the attack (W1.4, C2.6).
  - Trade and Recover are ordinary actions (A1.3, TR1, W4.4); trade is once per turn with each
    other tribe, and an Action gained by trading can be spent at once. A recovered hex is marked
    and can be worked from the next turn (owner's decision).
  - The old action Work (A2) is Master, and techs that said "Work:" say "Master:"
    (`data/cards.yaml`).
  - Food never goes above the Food limit (TB2.1); the old Food sum of the evening is gone.
  - The end of the turn runs by itself (T5): the city works its hex, past-tense effects, village
    craft, upkeep, feeding, events, unspent Influence. Food that cannot be paid costs 1 Health
    each (T5.13). A resource gained then into a full pool is lost (T5.1, TB1.2). The one choice
    left is which unit to lose when Health reaches 0 (T5.11).
- **Retired ids:** T5.2 (working hexes in the evening), T5.3 (trade and recover in the
  evening), T5.8 (the Food sum).
- **Chosen by Claude:** a recovered hex can be worked by anyone from the next turn on; an
  attacker that works the attacked hex is tapped, as any unit that works; the tribe's units do
  not work their own city's hex, the city does.
- **Not added:** a "work all my hexes" button; working usually needs a chosen order.
- **Where:** `harness/spec/` (turns, actions, working, trade, combat, units, settlements,
  tribe, discovery, ages, glossary, overview, `data/cards.yaml`).

## Q14. Working a hex is foraging the land

- **From:** the owner (2026-12-10): the action of Q13 is called Forage the land, and the rename
  goes through every rule.
- **Harness change:** a unit forages the hex it stands on and the hex is foraged; the working
  type is the forage type; `working.md` is titled "Foraging the land". The file name and the W
  rule ids stay, so links and page comments keep their place. Master (A2) is unchanged.
- **Where:** `harness/spec/`, the hex captions in `tools/rulebook/`.

## Q15. Terms made consistent across the rulebook

- **From:** a check of the whole rulebook for its terms; the owner chose the fixes (2026-12-10).
- **Harness change:**
  - The hex layout is this game's, not the old printed tiles': a hex shows its land type in its
    picture only, and the board on it shows the food or extra type and the forage type in its
    upper half and what foraging gives in its bottom half (M1.2). M1.5, V2.1 and the glossary
    name the types instead of "top" and "bottom".
  - The forage type of Mountain Belt and Sea is None, not Impassable, which the boat techs use
    for movement (`data/hexes.yaml`, W2.1).
  - The tradition is Better storage, written like the other traditions.
  - Card texts "+3 resource counters" and "-1 upkeep counter" say "Increase resource limit by
    3" and "Lower upkeep level by 1", like "Increase Food limit by 3" (`data/cards.yaml`, TB1.4,
    TB7.1, D7.12, D7.13).
- **Left as they are:** the tradition Trade range shares its name with trade range; the card
  name "Idea of Deity".
- **Where:** `harness/spec/`, the hex captions in `tools/rulebook/`.

## Q16. Time limits, and the last open rule questions

- **From:** the owner's answers to the open questions of Q11 and Q12 (2026-12-10): an event can
  come up in two winter rounds in a row but not twice at once; a choice not made in time is made
  at random; the game needs a generous time limit, at first the same system as the owner's
  other game, copied without naming it.
- **Harness change:**
  - E1.3 says the 3 cards in the spots are always 3 different events, and an event can be drawn
    again right after a reshuffle. The deck already gave this; the rule now says it.
  - New file `time.md` (TL): the time limit of a turn by round, a 15-minute time bank, free time
    that refills the bank when unused, choices outside the actions (30 seconds, 5 of them
    free), running out of time, away players and pausing. The glossary adds Away, Free time,
    Paused and Time bank; `overview.md` lists the file, and the rulebook page shows it after
    visibility.
- **Adapted by Claude, because here one player plays at a time:**
  - Running out of time ends the turn (TL3.1). In the copied system a player out of time keeps
    playing until the others are done, which only works when everyone plays at once.
  - The copied system's quick choices (30 seconds, 5 free) become the choices made outside the
    actions: the unit lost at 0 Health, also when attacked in another player's turn, and how an
    attacked unit escapes (TL2). The owner's answer named only the unit lost; the escape is the
    same kind of choice, so it follows the same rule. While a player chooses, the clock of the
    player whose turn it is stops.
  - The time limit grows by round, not by turn; round 1 keeps the copied 90 extra seconds.
- **Left out:** the copied system's 24-hour limit on a paused game, which would end a match that
  is meant to last many sessions; how long an unfinished match is kept is written with the
  saving and resuming of matches. Also left out are its ranked games, where 3 time-outs in a
  row count as leaving: this game has no ranked games, and leaving is still to be written.
- **Where:** `harness/spec/time.md`, `harness/spec/events.md`, `harness/spec/glossary.md`,
  `harness/spec/overview.md`, `tools/rulebook/RULEBOOK_SECTIONS.ts`.

## Q17. Accounts, rooms, saved games, leaving, match history and screen sizes

- **From:** the out-of-scope list of `overview.md`, before the phases are planned. Claude listed
  every open point with a proposal; the owner set the frame (D13) and approved every proposal
  (2026-12-10).
- **Harness change:**
  - New spec files: `accounts.md` (AC), `rooms.md` (RM), `saving.md` (SV), `history.md` (HI) and
    `screens.md` (UI). `overview.md` lists them and drops them from the out-of-scope list, which
    now names ranked games. The glossary adds Closed match, Guest user, Lobby, Match history,
    Match record, Registered user, Room, Room code, Saved game and Unfinished match.
  - TL4.2 and TL4.3 change: a match whose players have all been away for 5 minutes closes and is
    kept as a saved game, in place of the paused game, which is removed from the glossary. When a
    closed match goes on, the clock in progress goes on from where it stopped, after free time
    again.
  - The rules page shows `saving.md` after the time limits.
- **Proposals approved, beyond copying the owner's other game:**
  - A close vote asks only the connected players, away players counting as yes; it needs every
    yes within 1 minute; one vote at a time, at most one per player per round (SV1).
  - Continuing reopens the match's room for its players only; all must be there and accept
    (SV3). Continuing is not a match start for a player's daily limit, but counts toward the
    site's 50 a day.
  - A saved game not continued in 60 days is deleted without a record (SV2.3).
  - A player who leaves loses their units and settlements, their discovery cards are discarded,
    and they get no more turns; the last player left wins (SV4). There is no abandon vote.
  - Switching maintenance on closes every running match instead of letting it finish (RM9.2).
  - Turn order is drawn at random, and colours follow it (RM1.13).
  - No tutorial in version 1; test rooms with bots for checking the live site (RM10).
  - Screen sizes: 1280×720 to 2560×1440, laid out for 1920×1080, scaling up on larger screens and
    narrowing the side panels on smaller ones (UI1).
- **Left out from the owner's other game:** ranked games, the ranked queue, ratings and the
  ranking table; the abandon vote; the tutorial.
- **Where:** `harness/spec/accounts.md`, `rooms.md`, `saving.md`, `history.md`, `screens.md`,
  `time.md`, `glossary.md`, `overview.md`; `tools/rulebook/RULEBOOK_SECTIONS.ts`.


## Q18. What every tech means, which tech unlocks, and other loose ends

- **From:** the check whether the phases can be planned (2026-12-10). Claude went through the 219
  different tech texts, the unlock data and the rules, listed 45 points with a proposal each, and
  the owner approved every proposal as written.
- **Harness change:**
  - How techs are read (`discovery.md` D7): D7.1 splits hexes from actions; D7.4 "Pay: … per
    turn"; D7.6 brackets compare the exact text; D7.10 and D7.11 say when "when starved" and
    "when attacked" give their gain; new D7.15 to D7.31: identical effects add up, "connected
    to", "Settlement +X", how each past-tense effect counts, "once you have X", Strength bonuses
    in combat, second and free moves, tapping abilities, Permanent Home, Water Carrying,
    Gathering, drawing a card when no trade occurs, Home Culture protecting the tribe's
    settlements, "Every build", Passage Rites and Group Hunting.
  - D2.3: the cards left in the row are discarded when the next age's deck comes in. D2.5:
    drawing a card counts as receiving one. D6.3: a choice with a "Master:" effect counts as a
    "Master:" tech only when that effect is chosen.
  - AG1.2: a tech unlocks what it names when it is discovered, also a "Master:" tech before it is
    mastered and a "Choose one:" tech whichever effect is chosen. `data/cards.yaml` lists the
    unlocks with each tech instead of each card; every one of the 63 card unlocks is named by at
    least one of the card's techs, and each such tech now carries it.
  - A2.3: techs that can be mastered twice (Stone Circle, Iron Weapons, and Earthenware's second
    effect). C3.6: the extra escape hex, and Watch Tower's Opportunity. C4.1 and ST4.1: an
    attack on a settlement needs both costs, and the attacker chooses to take or destroy it
    unless it already has one of that level. M1.5: Sea and Mountain Belt count as Waterbody and
    Mountain. TB1.2: a resource gained in another player's turn into a full pool is lost. TR1.5:
    a trade without tech rewards costs no Influence; new TR1.7 and TR1.8 for the trade techs.
  - Card texts made consistent, with no change of meaning: Flute, Nomadic Life, Roasting, Tribal
    Identity, Cave Paintings, Making Nests, Herding's "(limit 1)", Trance in the past tense,
    Sword as "Attack +1 Morale", Earthenware's "Master again:", "can be mastered twice", and the
    type names Grains, Herds, Waterbody and Mountain.
- **Not in the spec:** the tribe colours of D8 (white) give way to those of RM1.13 (yellow); D8
  carries a note.
- **Where:** `harness/spec/` (discovery, ages, actions, combat, settlements, map, tribe, trade,
  `data/cards.yaml`), `docs/plan/decisions.md` D8, `tools/rulebook/readCards.ts`.

## Q19. A second check of the rules

- **From:** the owner asked for the rules to be checked once more after Q18 (2026-12-10). Claude
  listed 17 points with a proposal each; the owner approved every one as written.
- **Harness change:**
  - Made by Q18: M4.3 now speaks of other Mountain and Waterbody hexes, since Mountain Belt and
    Sea count as Mountain and Waterbody (M1.5); the game ends at the end of the round in which
    the age 6 deck becomes empty, also when its last card is drawn (T6.1, T5.10, D2.4).
  - Contradictions settled: the Health and Experimenting rows of W2.1 say which hexes give
    what, and W1.2's choice points to Plenty; the exhaust cost in A1.4 counts the tribe's own
    counters, as W4.1 does; A1.4 adds the holding place for stealing, the age limit of a
    [Human]'s hunt and the marked box for clearing; E1.3 allows more than one Empty card in the
    spots; TB1.2 lets a player make room in their own morning too; W3.4 names the techs that
    raise the resource limit; T4.1's example writes Waterbody; RM1.6 loses its username clause,
    which could never apply (RB-01).
  - Open cases settled: an attack only onto a hex the attacker could move onto, apart from a
    settlement (C2.1); a new [Human] only on a hex it could move onto (U5.1); scouting uses one of
    the unit's moves and turns up as many hexes as it can (U6.1, U6.2); Discover with one tech
    left (D5.2); unlocking by meeting works both ways, at once, in any turn (AG1.2); hunting on an
    exhausted hex is allowed (W4.2); after the daily action limit, actions are refused with
    `daily_limit_reached` but ending the turn and the choices of TL2 are accepted (RM7.2).
- **Where:** `harness/spec/` (map, turns, discovery, working, actions, events, tribe, rooms,
  combat, units, ages).

## Q20. The scenario format, the invariants and the budgets

- **From:** step 2 of getting ready to plan the phases (2026-12-10); the owner asked Claude to go
  ahead.
- **Harness change:**
  - `HARNESS.md` defines the scenario format. A scenario plays either a match, against the
    engine, or the site, against the server with test doubles for its clock, storage and emails.
    Hexes are named by axial position `"q,r"` from the island's centre, players by seat, units
    and settlements by their hex. `given` holds what a tribe has, and the rules compute its counts,
    limits, upkeep level and age from it; `then` checks only what is written. It lists 30 game
    actions, 31 site actions and 5 for the people who run the site, and 77 reason codes; the
    codes the spec already named are kept as they are.
  - `scenario-format.yaml` is the formal version, with every field typed, so a misspelt field or
    action fails the harness check.
  - `invariants.yaml`: 25 invariants checked after every simulated step, from the unit limits to
    card conservation, exact replays and the leak test.
  - `budgets.yaml`: 17 budgets, from Cloudflare's Free plan limits read on 2026-12-10 and half of
    each kept for the owner's other Workers (CF-02).
  - `required.yaml` lists every invariant and budget, as the harness check requires.
- **Found:** a room's awake time is the tightest limit. At an estimated 10 seconds awake per
  accepted action, half of the daily 13,000 GB-s covers about 17 full 2-hour sessions a day, fewer
  than the 50 starts or continues of RM7.4. The estimate is checked against a live room (DO-08);
  if it holds, RM7.4 or the session length needs the owner's decision.
- **Open for the plan:** the kit's harness check requires every scenario to be on
  `required.yaml` as soon as it exists, while `kit/process/plan.md` lets each phase make its own
  scenarios required. The phase plan settles how the runner reports scenarios whose phase has not
  come yet.
- **Where:** `harness/HARNESS.md`, `harness/scenario-format.yaml`, `harness/invariants.yaml`,
  `harness/budgets.yaml`, `harness/required.yaml`.

## Q21. How scenarios, invariants and budgets become required phase by phase

- **From:** drafting the phases (2026-12-10); the open point of Q20.
- **Question:** the kit's harness check needs every scenario on `required.yaml` as soon as it
  exists, and every rule of a listed rule file covered, while `kit/process/plan.md` lets each
  phase make its own scenarios required. All 25 invariants and 17 budgets are on `required.yaml`
  already, and most cannot be measured before their phase.
- **Options:** write each phase's scenarios during the phase, listing a rule file only when all
  its rules are covered (fails: several files are built across phases, and a scenario may not
  cover a rule of an unlisted file); or write every scenario before phase 01 and let the runner
  decide, from the plan, what must pass so far.
- **Solution:** the second. Before phase 01 every scenario file the phases name is written, every
  rule file is listed in `kit.json` and the coverage exceptions go to the owner (Q7). Each
  scenario file belongs to exactly one phase, so a phase file names its scenarios as whole files.
  Each phase file also names the invariants and budgets it starts measuring. The harness runner
  reads the phase table and the phase files: everything of a done phase must pass; everything of
  the phase in progress must pass in full mode (finisher, releaser, GitHub branch check) and is
  reported during building; the rest is reported as "not yet" or "passes, not yet required", and
  an invariant or budget whose measurement does not exist yet as "not measured yet". From phase
  15 everything must pass and nothing may be unmeasured.
- **Where:** `docs/plan/README.md` ("How scenarios become required"), the phase files, phase 01
  item 3.

## Q22. Readings chosen while writing the scenarios of every phase

- **From:** writing the 41 scenario files before phase 01 (2026-12-10).
- **Question:** writing 777 scenarios met points the spec and `HARNESS.md` leave open. Each is
  settled below by the reading the scenarios use; a reading the owner disagrees with is changed in
  the spec first, then in the scenarios.
- **Solution, the harness format:**
  - A new reason code `cannot_exhaust` refuses exhausting a hex with a settlement (W4.3); no
    existing code fitted.
  - In a room's `match`, the order of `rooms[].players` is the seat order (RM1.13, RM3.1, RM4.3,
    RM6.1).
  - `then.screen` names the screens `lobby`, `waiting_room`, `game`, `end_of_match`,
    `match_history`, `login`, `maintenance` and `link_expired` (UI3.1).
  - An option of a "Choose one:" tech is named in `choices` by its effect text as printed; a pick
    of Gathering by the copied tech's name (D6.3, D7.5, D7.26).
  - `given.time_bank` is the bank as it stands, with the turn's `clock` already taken off (TL1.4,
    TL2.2); `given.influence` may be above the Influence count (D4.1).
  - A room's `match` in `then` may hold `away` and a tribe's `left` (AC1.14, AC1.15); `delivered`
    is what an account received from others during the scenario (RM5.2, RM5.3); `emails` and
    `online` are compared as whole lists (AC1.4, AC3.1).
  - A letter outside A to Z is sent as a `raw` message, since step text is ASCII (AC2.1).
- **Solution, reason codes for cases the table does not name:** a forage that cannot be paid gets
  `cannot_pay` (W1.2); a hex not connected to the tribe gets `not_neighbouring` (W4.1); a
  once-only tech used again gets `limit_reached` (D7.2, D7.4, D7.26, D7.27); a "Choose one:" tech
  discovered without its choice, an escape that bends while a straight line is free, a longer
  escape than the techs allow and rebuilding a level never lost get `invalid_choice` (D6.3, C3.2,
  C3.6, ST5.1); the attacker acting during a pending escape gets `not_your_turn` (TL2.1); a step
  at or after the deadline gets `out_of_time` (TL3.3); a guest changing their email address gets
  `not_registered` (AC1.10); an expired login gets `not_logged_in` (AC1.14); an expired replay
  gets `room_not_found` (RM6.2); a reconnected player answering a vote they were not asked gets
  `no_question_open` (SV1.2). A step without the site's secret (RM9.1, RM10.1) is checked only
  for changing nothing.
- **Solution, rules:**
  - A Leader is tapped after attacking, so a second attack is `unit_tapped`; moving and then
    attacking is allowed (C2.2, C2.6).
  - A recovered exhaustion counter may be any tribe's and goes back to its owner (W4.4); the list
    of tribes traded with clears at the end of the trading tribe's turn (TR1.4); a Warrior does
    not count for trade range (TR1.2).
  - An escape that lands next to a third tribe's unit makes those two tribes meet (AG1.2).
  - A raised count shows from the next morning (TB4.5, W3.1).
  - With Watch Tower the owner chooses an escape of 2 or 3 hexes, and gains 1 Opportunity either
    way; with Planning the owner chooses the direction even when the straight line is free (C3.6).
  - Discovering needs 2 techs while 2 or more are left (D5.2); a card drawn by D7.27 does not
    count as taken and leaves the row as it is.
  - Taking a settlement of a level the attacker already has destroys it instead (ST4.1); with
    Permanent Home the settlement's hex is no longer a food hex (D7.25); on a Production-type
    Plenty hex "instead" replaces only the extra resource (E1.6); a city alone does not count as
    having a village for the Influence count but keeps the village's craft (TB4.3, TB7.3, ST3.4).
  - The Easy going free move is once per player per turn (E1.5).
  - A continued match's other players come back through `continue_game` (SV3.1); a saved room's
    60 days start at `now` when given as `saved` (SV2.3); a leaving player's held cards are
    discarded before their complete cards (SV4.2); a player who left still gets the room chat and
    sees the end of the match (SV4.6); the 5 minutes of SV1.7 start when the last player went
    away; shared places are listed in seat order (HI1.3).
  - An address of 242 characters before the "@" is valid, since only the 254-character limit is
    in AC1.3; given counts of username and icon changes expire after their windows (AC2.4,
    AC2.6); `token: other` acts as the token's owner (AC-04, RM8.2).
- **Left without a scenario, to be settled when its phase is built:** which tech pays for a second
  move when two apply (D7.15, D7.22: the scenario works either way); which of losing a unit and
  escaping comes first when an attack takes Health to 0 (C2.5, TB3.3); which of Strength and the
  conquest cost is checked first (C4.1, C2.3); the reason codes for domesticating the wrong hex
  type (ST6.1, ST6.2), for Water Carrying without a settlement (D7.25) and for a guest logging in
  to another account (AC1.5); whether a room asks again on its own after 00:00 UTC (RM7.4); how
  far "back toward the attacker" reaches (C3.2). The event deck reshuffle (E1.3) is checked by the
  invariant `event-cards-conserved`.
- **Also:** the rules no scenario can test are proposed to the owner in `coverage-exceptions.yaml`,
  each with `approved` empty until the owner approves it (Q7): the island and data rules (S2,
  S4.3, M1, D1.1), what screens show (UI1, UI2, SV1.5, SV3.2, HI2.2), the privacy notice and email
  privacy (AC4.1, AC1.8), and room codes, turn order and chat saving (RM1.5, RM1.13, RM5.7).
- **Where:** `harness/scenarios/` (41 files), `harness/required.yaml`,
  `harness/coverage-exceptions.yaml`, `harness/HARNESS.md` (`cannot_exhaust`), `kit.json`
  (`harness.ruleSpecs`).

## Q23. The kit sync to 2.1.0: phases in `required.yaml`, and the runner from the kit

- **From:** the kit sync from 0.5.0 to 2.1.0 (2026-12-11).
- **Question:** kit 1.0.0 moves "what must pass now" into `required.yaml` (an entry or a whole
  scenario file names its phase) and kit 2.0.0 ships the harness runner, while Q21 had the
  project's own runner read the phase files. Kit 2.0.0 also removes the build modes.
- **Solution:** Q21's split of entries between phases stays as it was; it is now written into
  `required.yaml`. Each scenario file carries the phase its phase file names, and each invariant
  and budget the phase whose "Measured from this phase" names it first (`emails-per-day` in 11,
  where it starts to be measured; `awake-seconds-per-action` in 10). Phase 01 wires in the kit's
  runner with this project's drivers and checks instead of building one; "full mode" is now the
  kit's phase-end run (`npm run harness:phase-end`). An entry of phase 01 (`check-time`,
  `initial-download`) must pass in phase 01's phase-end runs. The build mode is gone: Claude
  decides on the record and the owner approves each phase's decisions and protected changes once
  before it deploys (WF-19).
- **Where:** `harness/required.yaml`, `harness/HARNESS.md`, `docs/plan/README.md` ("How scenarios
  become required"), phase 01 items 3 and 5, phase 15's exit criteria, every phase file's **For
  the owner's approval** and **Waiting for the owner**.

## Q24. Settings chosen at the start of phase 01

- **From:** starting phase 01 (2026-12-11).
- **Questions and solutions:**
  1. **Names on Cloudflare.** The Worker is `dawn-of-man` (the package name, Q4), so the live
     address is `https://dawn-of-man.<the account's subdomain>.workers.dev`. The rooms are the
     SQLite-backed Durable Object class `Room`, bound as `ROOMS`, in a first migration tagged
     `v1` with `new_sqlite_classes`. The D1 database is `dawn-of-man`, bound as `DB`, with
     `migrations_dir: "migrations"` and an empty first migration `migrations/0001_initial.sql`.
     Options: other names. Why: one name everywhere; all of them can be renamed while stored data
     may still be wiped (plan rule 6), a class rename through a `renamed_classes` migration.
  2. **The first page under 1280 pixels (UI1.2).** The phase file says the page shows the game's
     name and the message; UI1.2 says that under 1280 pixels every page shows only the message.
     The spec wins: from 1280 pixels wide the page shows the heading "Dawn of Man"; under 1280
     it shows only "Dawn of Man needs a larger screen. Please use a browser window at least 1280
     pixels wide." UI1.2 gives no wording, so this wording is chosen here. Options: also keep
     the name above the message. Why: the spec says "only a message".
  3. **How the two budgets of phase 01 are checked.** `initial-download` is enforced by
     size-limit in `npm run check` (FE-09); `check-time` by the check's own timer: `npm run
     check` runs its steps through a small Node launcher that prints the time taken and fails a
     local run (not `CI`) that takes over 5 minutes. Both are listed in the `HarnessSetup` as
     budgets checked elsewhere, with where, and the harness also reports the measured values
     when they are available. Options: measure both inside the harness run, which runs before
     the check has finished and before the client is built. Why: each budget is checked by the
     tool that can measure it, and the check time on GitHub's slower runners does not count
     against a budget set for local runs.
  4. **Where the harness setup lives.** The project's `HarnessSetup`, drivers and project checks
     go in `tools/harness/`, run by a Vitest test file that calls the kit's
     `runHarness`; `kit.json` `harness.command` names the command that runs it. Why: `tools/`
     is already type-checked and linted, and is outside `src/`, so the layer rules of AR-01
     apply to the code it drives, not to it.
  5. **The Deploy workflow's live check (CF-08).** After `wrangler deploy`, the workflow reads
     the address `wrangler deploy` prints (or `kit.json` `liveUrl` once it is set), loads the
     page and its script, and fails unless they contain this phase's text. Why: the address is
     known only after the first deploy.
  6. **The Cloudflare API token** is one token, made once by the owner, with every right the
     plan needs beyond `wrangler login`: Workers Scripts edit and D1 edit (the Deploy workflow
     deploys and applies D1 migrations), Turnstile edit (phase 11, AC1.12) and Account
     Analytics read (phase 15, DO-08). The owner decided this on 2026-12-11, over a token that
     can create other tokens, because a leaked copy can then do only these four things. The
     account id stays in `deploy.yml` as Q3 set it: it is not a secret.
- **Where:** phase 01, Progress items 1.1, 3.2, 4 and 5; `wrangler.jsonc`; `tools/harness/`;
  `.github/workflows/deploy.yml`.

## Q25. The engine and server toolchain (phase 01, item 1.1)

- **From:** building phase 01, Progress item 1.1 (2026-12-11).
- **Questions and solutions:**
  1. **Dependencies.** Dev dependencies `wrangler` 4.168.0 (2026-11-24: local server, type
     generation, D1 migrations, deploy) and `@cloudflare/vitest-plugin` 1.9.2 (2026-11-24: the
     server tests in the Workers runtime). Both are the newest releases at least 14 days old, and
     a matching pair (the same `miniflare`). Neither reaches the client bundle (0 KB). Without
     them: no local Worker, no server tests and no deploy.
  2. **The engine type check waits for the first engine file.** `tsc -p tsconfig.engine.json`
     fails with "No inputs were found" while `src/rules/`, `src/bots/` and `src/shared/` are
     empty, and ESLint fails on every file when that `tsconfig` is in `tsconfigProjects`. Options:
     a placeholder file (against Q1), or wire it in with the first file in those folders. Chosen:
     the helper that adds the first file there adds `tsc -p tsconfig.engine.json` to `typecheck`
     and `./tsconfig.engine.json` first in ESLint's `tsconfigProjects`. Until then the root
     `tsconfig.json` type-checks those folders.
  3. **`tsconfig.json` leaves out `src/server/`.** The server code needs the Workers types from
     `worker-configuration.d.ts`, not Node's, so `tsconfig.server.json` type-checks it, its tests
     included (they use only `vitest` and `cloudflare:workers`). ESLint reads `src/server/` with
     `tsconfig.server.json`, and allows the default export of `src/server/worker.ts` (the Worker
     entry must have one).
  4. **Local D1 id.** Until the owner creates the database, `wrangler.jsonc` carries the id
     `00000000-0000-4000-8000-000000000000`, which works for `wrangler dev`, the tests and
     `npm run db:migrate:local`, but not for a deploy.
  5. **knip and `cloudflare:` modules.** knip reads `import ... from "cloudflare:workers"` as the
     npm package `cloudflare`, which the project does not use, and reports it unlisted.
     `knip.json` ignores the dependency name `cloudflare`. Other option: list the npm package,
     which would be an unused dependency.
  6. **`compatibility_date`** is `2026-11-23`, the date of the `workerd` release that wrangler
     4.168.0 brings.
- **Where:** `wrangler.jsonc`, `tsconfig.json`, `tsconfig.server.json`, `eslint.config.js`,
  `vitest.config.ts`, `knip.json`, `package.json`, `src/server/`, `migrations/0001_initial.sql`.

## Q26. The client toolchain (phase 01, item 1.2)

- **From:** building phase 01, Progress item 1.2 (2026-12-11).
- **Questions and solutions:**
  1. **Dependencies**, each the newest release at least 14 days old, pinned. In the client
     bundle: `react` 19.3.1 and `react-dom` 19.3.1 (2026-10-14: the UI), together about 68 KB
     gzipped of the 200 KB `initial-download` budget; without them the UI would be written
     against the DOM by hand. Dev only (0 KB in the bundle): `vite` 8.4.0 (2026-11-26: client
     build and dev server), `@vitejs/plugin-react` 6.3.0 (2026-11-09), `@types/react` 19.3.3
     (2026-11-25), `@types/react-dom` 19.3.0 (2026-09-09), `@testing-library/react` 16.3.3
     (2026-08-27) and its required peer `@testing-library/dom` 10.4.2 (2026-09-13, not named in
     the module's list), `jsdom` 31.0.1 (2026-11-13: the client tests' DOM), `size-limit` and
     `@size-limit/file` 14.3.0 (2026-10-22: the `initial-download` budget, FE-09).
  2. **Where the page lives.** `index.html` at the project root, the entry
     `src/client/main.tsx`, built by `vite build` into `dist/client` (the Worker's assets) with a
     manifest, which `.size-limit.js` reads. The page now shows the heading "Dawn of Man";
     item 4 adds the narrow-screen message and the browser test.
  3. **`tsconfig.json`** keeps `src` whole (client tests included, since `tsconfig.client.json`
     leaves tests out) and gains `DOM`, `DOM.Iterable`, `jsx: "react-jsx"`, `vite/client` types
     and `e2e`; `*.config.ts` already covers the Vite and Playwright configs. ESLint reads
     `src/client/` with `tsconfig.client.json`, listed before `tsconfig.json`.
- **Where:** `package.json` (`build`, `size` last in `check`, `tsc -p tsconfig.client.json` in
  `typecheck`), `vite.config.ts`, `index.html`, `src/client/`, `.size-limit.js`,
  `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`.

## Q27. The layer checks (phase 01, item 2)

- **From:** building phase 01, Progress item 2 (2026-12-11).
- **Questions and solutions:**
  1. **Dependency.** Dev dependency `dependency-cruiser` 18.9.0 (2026-11-22: the layer check of
     AR-01, `npm run arch`), the newest release at least 14 days old (18.9.1 is from
     2026-12-08), pinned. 0 KB in the client bundle. Without it: no check that a layer imports
     only what AR-01 allows.
  2. **Where it runs.** `arch` (`depcruise src`, with `.dependency-cruiser.cjs` as kept from the
     module) runs in `check` right after `lint`. The AR-02 purity rules come unchanged from the
     kit's `multiplayerConfig` ESLint part, which already applies to `src/rules/**/*.ts`.
  3. **Tried on a scratch branch, never committed:** a `src/client/` file importing from
     `src/rules/` made `npm run check` fail at `arch`
     (`client-imports-only-shared-and-hosts`), and a `Math.random()` in `src/rules/` made it fail
     at `lint` (`no-restricted-properties`), each on its own.
- **Where:** `package.json` (`arch`, `check`), `package-lock.json`.

## Q28. The harness runner wired in (phase 01, item 3.1)

- **From:** building phase 01, Progress item 3.1 (2026-12-11).
- **Questions and solutions:**
  1. **How the harness runs.** `tools/harness/runProjectHarness.test.ts` calls the kit's
     `runHarness` with the project's `HarnessSetup` (`tools/harness/createHarnessSetup.ts`) and
     expects no problems. It runs under its own Vitest config, `vitest.harness.config.ts` (new,
     protected), so `npm run test` does not run it a second time; the `engine` project leaves the
     file out. `kit.json` `harness.command` is `vitest run --config vitest.harness.config.ts`
     (protected), and `check` runs `npm run harness` right after `harness:check` (protected).
     Options: a Vitest project in `vitest.config.ts`, which `npm run test` would also run. Why:
     one harness run per check.
  2. **What the drivers handle in phase 01.** The `game` and `site` drivers handle no `given`
     field, step or `then` field yet, so every scenario is "not yet" with what is missing. Each
     phase adds the fields and steps it builds; the site driver starts the Worker, with its test
     clock, storage and email, once it gets its first step. The project checks report no
     invariant and no measurement until the simulator exists (phase 02). Options: fake clock,
     storage and email now, which nothing would use (against Q1).
  3. **Budget limits** are read from the `limit` of each entry in `harness/budgets.yaml`, in the
     unit written there; a measurement is given in the same unit.
  4. **Step kinds.** The kit's runner names a step by its `action` field or else its first key;
     this project's steps name their action in `do`, so every step's kind is `do`, and a driver
     can handle either every action or none. Left for phase 02, whose game driver is the first
     to handle steps. The easy option is a `HARNESS:` change renaming `do` to `action` in the
     scenarios, `scenario-format.yaml` and `HARNESS.md`; the other is a kit change at the next
     kit sync.
  5. **Tried on a scratch branch, never committed:** with a scratch driver that played the
     `moving` scenarios and returned nothing, and the `moving` entry without a phase,
     `npm run check` failed at `harness` on those scenarios. With the entry in phase `"01"`, an
     ordinary `npm run harness` passed and showed them as "fails, not yet required" in
     `harness/report.html`, and `npm run harness:phase-end` failed on them.
- **Where:** `tools/harness/`, `vitest.harness.config.ts`, `vitest.config.ts`, `kit.json`,
  `package.json` (`check`).

## Q29. The check timer and the phase's budgets (phase 01, item 3.2)

- **From:** building phase 01, Progress item 3.2 (2026-12-11).
- **Questions and solutions:**
  1. **The check launcher.** `npm run check` is `node tools/check/checkTool.ts` (protected, a
     check script), which runs the same steps as before, in the same order, each as `npm run
     <step>`, and stops at the first that fails. It prints the time taken and, when every step
     passed, fails a run that is not on CI (`CI` unset) and took longer than the `check-time`
     limit in `harness/budgets.yaml` (5 minutes). Options: time the check in a wrapper around
     the old `&&` chain. Why: one Node script works the same in `cmd` on Windows and `sh` on
     GitHub (TE-08).
  2. **Measured values in the report.** After a green check the launcher saves the check time
     and the initial download (`size-limit --json`, about a second, no new build) to
     `node_modules/.cache/check/measurements.json`; the harness's project checks read that file,
     so `harness/report.html` shows the values of the last green check, or none before the
     first. The harness runs inside the check before the client is built, so it cannot show the
     current run's values. Options: measure in the harness (rejected in Q24.3). Why: each budget
     is checked by the tool that can measure it, and the report still shows a number. This
     changes Q28.2's "no measurement until phase 02" for these two budgets.
  3. **Checked elsewhere.** `check-time` and `initial-download` are listed in the
     `HarnessSetup`'s `budgetsCheckedElsewhere`, so a phase-end run shows them as "checked
     elsewhere" rather than "no check yet".
  4. **The steps stay in the `check` script (review finding F1).** The kit's protection tool
     tracks the scripts it reaches through `npm run X` in `check`; with the steps in a list
     inside the launcher it reached none of them. `check` now names every step itself
     (`node tools/check/checkTool.ts "npm run protected" "npm run typecheck" ...`) and the
     launcher runs its arguments in order; `tools/check/CHECK_STEPS.ts` is gone. `kit.json`
     `protectedPaths` gains `tools/check/`, `tools/harness/` and `vitest.harness.config.ts`, the
     project's own check scripts and the harness's config, which `npm run check` runs. Options:
     keep the list in the launcher and protect only its folder (the scripts it calls, such as
     `lint`, would still change unseen). Why: every step and the code that runs it is protected
     again (WF-04); `npm run protected` lists them.
- **Where:** `tools/check/`, `tools/harness/createHarnessSetup.ts`,
  `tools/harness/runProjectChecks.ts`, `package.json` (`check`), `kit.json` (`protectedPaths`).

## Q30. The first page and its browser test (phase 01, item 4)

- **From:** building phase 01, Progress item 4 (2026-12-11).
- **Questions and solutions:**
  1. **The larger-screen message has a heading.** The axe check fails a page without a level-one
     heading (`page-has-heading-one`), so the message of Q24.2 is split: its first sentence,
     "Dawn of Man needs a larger screen.", is the page's only heading, and "Please use a browser
     window at least 1280 pixels wide." follows as text. Same words as Q24.2, still only the
     message. Options: the whole message as one paragraph and axe's best-practice rule turned
     off (weakens a check, WF-06). Why: the page stays accessible and the axe check stays whole.
  2. **The width is read in the client.** `useIsScreenLargeEnough` follows the media query
     `(min-width: 1280px)` and `App` renders either the heading or the message, so nothing hidden
     stays in the page. Options: both in the page, one hidden by a CSS media query (the unit test
     could not see it). Why: the unit test and the browser test check the same thing.
  3. **Design tokens and fonts.** The tokens are CSS custom properties in
     `src/client/styles/designTokens.css` (FE-08), with the colours of the approved game screen
     design (D12); components use CSS Modules. The design's fonts (Alegreya SC, Alegreya Sans)
     are named but not loaded yet, so the page falls back to Georgia and Segoe UI; loading them
     (self-hosted, within `initial-download`) waits for the first real screen. Options: load them
     from Google Fonts now (a request to another site on every visit). Why: the first page needs
     no web font.
  4. **Dependencies.** Dev dependencies `@playwright/test` 1.65.1, `playwright-core` 1.65.1 and
     `@axe-core/playwright` 4.14.1 (with `axe-core` 4.14.1), the newest releases at least 14
     days old, for the browser tests and their accessibility check; 0 KB in the client bundle.
     No alternative: the `desktop-web` module's browser tests are built on them.
  5. **Protected file and scripts.** New `playwright.config.ts`, the kit's starter as it stands.
     `package.json` gains `dev` (`vite build && wrangler dev`, the `cloudflare` module's) and
     `e2e` (`playwright test`); neither is in `npm run check`, the branch check runs the browser
     tests (item 5). `e2e` first carried `--pass-with-no-tests`; review finding F2 removed it,
     because a missing or misnamed spec file then turned the browser tests green with nothing
     run (WF-06, TE-04).
  6. **Screenshots start no branch check (review finding F3).** `check.yml` ignores pushes that
     change only `harness/screens/**`, as `deploy.yml` already does: the screenshots are taken
     from a run, and committing them changes nothing a check tests. Options: a full branch check
     for every screenshot commit. Why: it spends GitHub minutes on a run that tests nothing new.
- **Where:** `src/client/`, `e2e/`, `playwright.config.ts`, `package.json`.

## Q31. The project's own Cloudflare account (phase 01)

- **From:** the owner, 2026-12-11, while phase 01 was built.
- **Question:** which Cloudflare account the project deploys to, and who sets it up.
- **Solution:** the owner made a Google account for the project and, with it, a Cloudflare
  account of its own (Free plan, no payment method). The owner runs `wrangler login` on it and
  makes the one API token of Q24.6 there. Claude does the rest: reads the account id with
  `npx wrangler whoami` and puts it into `.github/workflows/deploy.yml` in place of the id Q3
  wrote (a protected change), creates the D1 database `dawn-of-man` with `wrangler d1 create`,
  and puts its id into `wrangler.jsonc`. Options: the owner's existing account, shared with
  other projects. Why: the project gets its own free daily limits (CF-02), and the owner's part
  shrinks to the steps that need a person.
- **Where:** phase 01, Waiting for the owner 1 and 2, item 5; `deploy.yml`, `wrangler.jsonc`.

## Q32. The workflows and the deploy script (phase 01, item 5)

- **From:** building phase 01, Progress item 5 (2026-12-11).
- **Questions and solutions:**
  1. **The branch check's browser tests** run in their own job beside `npm run check`:
     `npx playwright install --with-deps chromium`, `npm run db:migrate:local`, `npm run e2e`
     (Playwright starts `npm run dev` itself). Screenshots are kept for 7 days and failure traces
     for 3, both `continue-on-error` (CF-09). Options: one job doing both (slower, one failure
     hides the other). Why: both run at once and fail on their own.
  2. **The live check (CF-08)** compares the deployed page with the bundle just built: the live
     page must carry the title "Dawn of Man" and the hashed script name in `dist/client/index.html`,
     and that script must contain "Dawn of Man". The address is `kit.json` `liveUrl`, or the
     `workers.dev` address `wrangler deploy` prints while `liveUrl` is empty. Options: a text
     each phase names in the workflow (to be changed every phase). Why: the hashed script name
     proves the new bundle is live in every phase without changing the workflow.
  3. **The Deploy workflow applies D1 migrations** (`npm run db:migrate:remote`) after Build and
     before `wrangler deploy` (D1-01), with the job's `CLOUDFLARE_API_TOKEN` and account id.
  4. **`npm run deploy`** is `verifyProtectedTool.ts --required && npm run check && wrangler
     deploy` (the `cloudflare` module's), for a deploy from this computer.
  5. **The project's own account (Q31).** After the owner's `wrangler login`, `npx wrangler
     whoami` names the account `a49d645f64ce156feaa9d086af03fc46`, which replaces Q3's in
     `deploy.yml`; the D1 database `dawn-of-man` was created there
     (`215ae754-133b-488d-aa67-5db0f37967ab`, region EEUR) and its id replaces the local-only one
     in `wrangler.jsonc` (Q25.4).
- **Protected changes:** `.github/workflows/check.yml` (the browser-test job),
  `.github/workflows/deploy.yml` (migrations step, live check, account id), `package.json`
  (`deploy`).
- **Where:** `.github/workflows/`, `package.json`, `wrangler.jsonc`, `docs/enforcement.md`.

## Q33. Settled at the start of phase 02

- **From:** the starter of phase 02, reading the phase file, its scenarios and the rules it covers
  (2026-12-11).
- **Questions and solutions:**
  1. **The question to accept the start (RM1.9).** The phase file starts the match as soon as
     the room is full, "without the question to accept", but the required scenario "When the
     room is full and both players accept, the match starts" (`first-path.yaml`) answers the
     question with `answer_start`. Solution: phase 02 builds the question: when the room is full
     every player is asked, sees who has accepted, and the match starts when all have said yes.
     Answering no, the 20 seconds and RM1.10 come in phase 12; until then a no is refused with
     `unknown_action`. Options: start at once (the scenario could not pass). Why: the spec and
     the required scenario win over the phase file (WF-03); the yes path is small.
  2. **Room sizes.** The scenario "A second player joins a waiting room with its code" gives a
     room of size 3. Solution: rooms and the engine take 2 to 4 players (RM1.2, S1.1), and the
     placeholder island has fixed start hexes for 4 players; the lobby offers only size 2 and
     private rooms in this phase. Options: size 2 only (that scenario could not run).
  3. **A room code is not proof of identity (RM8.2).** The scenario sends `send_chat` from an
     account not in the room. Solution: the room checks that the sender is in it before it reads
     what the message asks, for every message, chat included, and refuses `not_in_room`. The chat
     itself is phase 12; until then a member's `send_chat` is refused with `unknown_action`.
  4. **Players online in phase 02.** The scenario "A player who closes their browser is away and
     keeps their seat" compares `online`. Solution: in phase 02 the server reads it from the
     rooms' open connections (a player connected to a running match is `in_a_match`); the list
     on the site (AC3) and its own source come in phase 11. Options: leave the scenario not yet
     (it is required in phase 02).
  5. **Steps are named by `action`, not `do` (Q28.4).** The kit's runner picks a driver by its
     steps' kinds, taken from a step's `action` field; with `do` every step's kind is "do", so a
     driver could only claim every action or none. Solution: a harness change renames `do` to
     `action` in every scenario file, `scenario-format.yaml` and `HARNESS.md`. Options: a kit
     change at the next kit sync (waits for the kit). Why: easy to undo, works now.
  6. **Message fields in game scenarios.** The `messages.yaml` scenarios give only a map and
     tribes, so they are game scenarios, but their steps carry `protocol_version`, `token`,
     `action_id`, `state_version` and `raw`, and `resync`, which the engine alone cannot check.
     Solution: the game driver plays every game step as a message to the room's message handling
     (the same code the Durable Object calls), in memory, with storage replaced by a test double;
     `HARNESS.md` says game scenarios run against the engine through the room's message
     handling. Options: run those scenarios on the site driver against the Worker (slower, and
     every game scenario later would need a choice of driver).
  7. **Usernames and the first D1 tables.** Solution: the first migration adds `accounts`
     (username unique with capital letters ignored, AC2.2, so phase 11 needs no change of the
     column; the SHA-256 of the session token, never the token itself, AC-01) and `rooms` (code,
     size, public, state, players in seat order, the Durable Object's name). The username is
     checked against AC2.1 at the boundary; the prefilled random name, "Deleted player" and the
     human check come in phase 11. **Hard to undo:** a migration on the live database; later
     changes only add (D1-02).
  8. **The site's secret** is the Worker secret `SITE_SECRET` (RM6.1, RM9, RM10), set by the
     owner, who keeps its value; locally a value in the gitignored `.dev.vars`. Without it, or
     with a wrong one, the replay export answers as if the address did not exist (RM9.1).
- **Where:** phase 02 Progress items 1 (5, 6), 3 (2), 4 (3, 6), 5 (8), 6.1 (1, 2, 7), 6.2 (4)
  and 7.2 (1, 2); `harness/scenarios/`, `harness/scenario-format.yaml`, `harness/HARNESS.md`.

## Q34. Shared types and schemas (phase 02, item 2)

- **From:** the builder of phase 02 item 2 (2026-12-11).
- **Questions and solutions:**
  1. **Dependency `valibot` 1.5.0** (2026-09-09; 1.6.0 is 7 days old). Purpose: the schemas that
     read every message at the boundary (AR-08). Client bundle: 0 KB now; about 2.7 KB gzipped
     once the client reads the server's messages (item 7.1), as it is tree-shaken. Without it:
     `zod` (larger) or hand-written checks (more code to test).
  2. **The message format.** Messages are flat JSON objects named by `type` (as the scenarios'
     `raw` messages are), with `protocolVersion`, `token`, and for actions `actionId` and
     `stateVersion` (RM8.1 to RM8.4); `PROTOCOL_VERSION` is 1. A message is read in this order:
     text that is not JSON, or has no `type`, is `malformed_message`; a `protocolVersion` that is
     there and is not the current one is `wrong_protocol_version`, before the type is looked at,
     so an old page is always told to reload; an unknown `type` is `unknown_action`; any other
     missing or wrong field is `malformed_message`. Why: the scenarios' raw messages
     `{"type":"teleport",...}` (unknown action) and `{"type":"move","from":"0,0"}` (malformed)
     carry no protocol version and must get those answers. Options: the protocol version first
     even when missing (those scenarios could not pass).
  3. **The server's messages and the view.** The server sends `view` (the `PlayerView`),
     `accepted` and `rejected` (with the action id, or `null` for a message without one, and the
     reason code), each with `protocolVersion` (AR-10). The `PlayerView` of this phase holds the
     seat, the player's state version, the round, whose turn it is, every hex (position, number,
     land type) and every tribe (seat, Action, units with kind, position and moves used); later
     phases add to it, raising `PROTOCOL_VERSION`. The reason codes are those this phase uses:
     the brief's list plus `username_invalid`, `room_full`, `no_such_unit`, `no_move_left`,
     `cannot_enter` and `hex_face_down` for the account, room and move rules.
  4. **The `GameHost` interface comes with item 7.1**, with `RemoteGameHost`, its first user.
     Written now, it would be a file nothing uses, which `knip` fails. Options: an ignore entry
     in `knip.json` (a protected change made only to get green, against WF-06).
  5. **The engine type check is wired in** (Q25.2): `tsc -p tsconfig.engine.json` in the
     `typecheck` script and `./tsconfig.engine.json` first in ESLint's `tsconfigProjects`, both
     protected (WF-04), now that `src/shared/` has its first files.
- **Where:** phase 02 Progress item 2; `src/shared/`, `package.json`, `eslint.config.js`.

## Q35. The engine's first shape (phase 02, item 3)

- **From:** the builder of phase 02 item 3 (2026-12-11).
- **Questions and solutions:**
  1. **`apply(state, action)` takes no random numbers yet.** AR-02 writes the transition as
     `apply(state, action, rng)`, but neither `move` nor `end_turn` draws at random, and an unused
     parameter fails the lint (`no-unused-vars`), which only a suppression would quiet (WF-06).
     The `rng` parameter comes with the first action that draws at random. The seeded RNG
     (`createSeededRng(seed)`, mulberry32, numbers from 0 up to 1) is in `src/rules/` now, for
     the room's draw of the turn order (RM1.13, item 6.1). Options: an unused parameter with a
     suppression (against WF-06).
  2. **`viewFor(state, seat, stateVersion)`.** The player's state version belongs to the state
     the room keeps (RM8.4, MP-04), not to the rules, so the room passes it in and `viewFor`
     still builds the whole `PlayerView` (AR-06). Options: a view without the version that the
     room completes (a second place that builds views).
  3. **The placeholder island.** Hexes 1 to 84 of `data/hexes.yaml`, in that order, on the rings
     around `"0,0"` out to 5 steps, with 7 places of the outer ring left out (84 of 91). The start
     hex pairs (seats 1 to 4: `-4,4`/`3,2`, `4,-2`/`0,-5`, `-2,-2`/`-2,5`, `-4,1`/`3,-5`) are
     4 and 5 from the centre, 7 apart, at least 3 from other players' start hexes, and on land a
     unit may enter (S2.4); "the same start for every player", S2.2 and S2.3 are not followed,
     as the island is a placeholder until phase 03 builds it from the seed.
  4. **The order of a move's checks**, each the first that fails: `not_your_turn`,
     `no_such_unit`, `not_neighbouring`, `cannot_enter` for a place off the island (the open sea,
     M1.6), `hex_face_down`, `cannot_enter` for Mountain Belt and Sea (M4.1, M4.2: crossing the
     sea cannot be unlocked yet), `hex_occupied`, `no_move_left`, `cannot_pay`. M4.3 (no step
     from one Mountain or Waterbody hex straight to another) comes with phase 05's moves.
  5. **Moves used are cleared in the player's morning**, with the Action refill (T3.2, U4.2: a
     move per turn of the unit's own player). The Action count is 1 per unit (TB4.2).
  6. **Face-down hexes are left out of the `PlayerView`** (V2.1) until phase 03 gives the view a
     form for them (M3.3); the placeholder island has none.
- **Where:** phase 02 Progress item 3; `src/rules/`.

## Q36. The room's message handling and the game driver (phase 02, item 4)

- **From:** the builder of phase 02 item 4 (2026-12-11).
- **Questions and solutions:**
  1. **The room's pure part.** `handleRoomMessage(room, raw, accountOf)` in `src/server/` takes
     the room's match (state, players with seat, account and state version, action log, rejected
     actions), the raw text and a function that names the account of a session token, and
     returns the new room, the reply to the connection that sent the message, the views for
     the seats whose view changed, and the accepted action for the log. The Durable Object
     (item 5) gives it the token lookup (from D1, through the token's hash) and saves when an
     action was accepted. Options: the room reading D1 itself inside the pure part (not pure).
  2. **The order of the checks**: reading the message (Q34.2), then the token
     (`invalid_token`), then that the account is in the room (`not_in_room`, Q33.3), then what
     the message asks (resync, chat, an action); for an action, the action id before the state
     version, so an action resent after it was accepted gets its original result and not
     `stale_state` (RM8.3), then the state version, then the engine.
  3. **State versions** start at 1 for every player and move by one when their own action is
     accepted or when their view changes (RM8.4: `viewFor` before and after compared). Any other
     version than the player's current one, older or newer, is `stale_state`.
  4. **Results of resent actions.** Action ids are per player. An accepted action's result is
     found in the action log; a rejected action's in a list the room keeps in memory and does
     not save (DO-03: no writes for rejections), so after the room is evicted a resent rejected
     action is checked again. Options: saving rejections (a row written per rejection).
     Review finding F2 (2026-12-12): this differed from RM8.3, which promised the original
     result for every resent id, so RM8.3 now says it: only accepted actions are saved, and a
     rejected action resent after the room was reloaded from storage is checked again like a
     new action (a `HARNESS:` commit). Saving rejections was not chosen: DO-03 allows writes
     only for accepted actions, and a hostile client could make the room write a row per
     message. Tested in `src/server/Room.test.ts`.
  5. **The game driver's message fields.** Each seat connects with a resync when the session
     starts. `protocol_version: old` sends the current version minus 1, `unknown` the current
     plus 1000; `token: forged` an unknown token, `other` another seat's; `state_version: old`
     one less than the version of the latest view the player received. `then.rejected` is the
     reason of the last step's reply, and a rejected step that changed the match is reported
     as a problem. `given` tribe or unit fields the driver does not handle yet leave the scenario
     "not yet"; `then` tribe and view fields it does not handle yet stop it with their names.
- **Where:** phase 02 Progress item 4; `src/server/handleRoomMessage.ts` and its files,
  `tools/harness/GAME_DRIVER.ts` and its files.

## Q37. The room Durable Object (phase 02, item 5)

- **From:** the builder of phase 02 item 5 (2026-12-11).
- **Questions and solutions:**
  1. **How the room stores a match (AR-09, DO-03). Hard to undo:** a saved format. The room's
     SQLite holds one `saved_match` row (save format version, seed, setup with the seats and
     their accounts, state with the game state and every player's state version, and the number
     of accepted actions), replaced at every accepted action, and one `action_log` row per
     accepted action, keyed by seat and action id in a table without row ids, so no index row is
     written: 2 rows written per accepted action, in one transaction, before the reply is sent
     (MP-03). `loadSavedMatch` reads it back as `{ schemaVersion, seed, setup, actionLog, state }`.
     Options: the state and log in one value (the row grows with the match). AR-09 lets the
     format change without a migration until version 1. **A room saved in another version**
     (changed at the phase 02 review, finding F1) closes when it loads: it closes every open
     connection with code 4000 `room_closed`, closes every later connection the same way at once,
     refuses every message with `not_in_room`, and keeps its storage, so its replay can still be
     exported. In D1 it frees itself in one batch: its players whose `room_id` still names it get
     `room_id` cleared, and its `rooms` row is deleted, so its code is free again and its players
     are back in the lobby and can create or join a room (RM2.1). The match itself is lost for its
     players, not kept as a saved game; this only happens before version 1, since from version 1
     an older save is migrated (AR-09). The room knows its D1 id from its own name
     (`ctx.id.name`: every room is addressed by `getByName(<room id>)`). The replay export now
     reads the seed and the action log as they are stored, without checking them against the
     current game, and carries the save's `schemaVersion`, so an outdated room's replay can be
     read: `{ schemaVersion, seed, actionLog }`. Its room id is no longer in D1, so the people who
     run the site export it by the id they already know. Options: deleting the room's storage
     (the replay lost, as first built); keeping the `rooms` row with a new `closed` state (the
     code-to-id link kept, but a new stored value that every room reader must handle); leaving
     D1 as it is (its players stuck as `already_busy` in a room that sends nothing).
     No spec rule is added: AR-09 asks the room to close itself, and RM2.1 already frees players
     who are in no waiting room and no running match.
  2. **What the room reads when it wakes.** Only the `saved_match` row (1 row read), not the
     action log: a resent action id is looked up by its key (1 row read) before the message
     handling runs, so the room's in-memory action log holds only the entries it has met.
     Options: loading the whole log at every wake (a match of 1,000 actions would read about
     500,000 rows a day per busy room; the plan allows 5 million for the account).
  3. **How a connection proves its account (RM8.2, AC-01).** The Worker opens a connection to
     the room after it has checked the session token (item 6.1), with the account and the token
     in two headers only the Worker can set (`roomConnectionRequest`). The room keeps both in the
     connection's attachment and accepts a message only with that token (another account's
     valid token on the same connection is `invalid_token`). Any account can connect; only the
     match's players get their view on connect, and others are refused with `not_in_room`
     (Q33.3). Until a match starts, every message is refused with `not_in_room`. Options: the
     room reading D1 for every message's token (a D1 read per message).
  4. **Starting the match.** `startMatch(accounts)` (called by item 6.1) draws a 32-bit seed with
     `crypto.getRandomValues`, and from it, with the seeded RNG, the order of the seats, which is
     the turn order (RM1.13); calling it again returns the seats already drawn.
  5. **The replay export (RM6.1 in part, Q33.8).** `GET /site/rooms/<room>/replay` with the
     header `Authorization: Bearer <SITE_SECRET>` answers `{ seed, actionLog }` as JSON; the
     secret is compared through SHA-256 digests in constant time; a missing or wrong secret, or a
     room without a match, answers 404 like any unknown address. `wrangler.jsonc` names
     `SITE_SECRET` under `secrets.required`, so its type does not depend on a local `.dev.vars`.
  6. **Players online (Q33.4).** `connectedAccounts()` lists the accounts with a connection open
     to the room, for item 6.2. A closed connection decides nothing (RM3.2, MP-06): the player
     keeps their seat and gets the current view when they connect again.
- **Where:** phase 02 Progress item 5; `src/server/Room.ts` and its files, `src/server/worker.ts`,
  `wrangler.jsonc`.

## Q38. Guests and rooms on the Worker (phase 02, item 6.1)

- **From:** the builder of phase 02 item 6.1 (2026-12-11).
- **Questions and solutions:**
  1. **The first D1 tables (Q33.7). Hard to undo:** a migration on the live database.
     `migrations/0002_guests_and_rooms.sql` adds `accounts` (id, username unique with
     `COLLATE NOCASE`, the SHA-256 of the session token, unique, `registered`, `room_id` of the
     room the account waits or plays in, created time) and `rooms` (id, which is also the Durable
     Object's name, code unique, size, public, state `waiting` or `running`, players as JSON
     `{ account, username }` in join order and in seat order once the match runs, accepted
     accounts as JSON, created time). Every query reads by primary key or a unique index (D1-04).
     A username is kept in the room as it was when the player joined (AC2.3). Options: a table
     of room places (more rows written per join), the players looked up through `accounts` (a
     read per player).
  2. **The site intents.** One route, `POST /api/site`, takes JSON intents named by `type` with
     `protocolVersion`, read in the same order as room messages (Q34.2, shared code
     `parseTypedMessage`): `make_guest` (`username`), and, with the session `token`, `open_site`,
     `create_room` (`isPublic`, `size` 2 to 4), `join_room` (`code`), `answer_start` (`answer`).
     It answers `guest_made` (with the token, once), `site_view` (username, registered, and the
     account's room: code, size, public, state, players, whether the start is being asked, who
     has accepted), or `rejected` with status 400. The screen follows from the view: no room is
     the lobby, a waiting room the waiting room, a running room the game. Options: one REST route
     per intent (a second reading order to keep in step).
  3. **The session token** is 256 random bits from `crypto.getRandomValues` as 64 hex
     characters, sent back once; only its SHA-256 is stored (AC-01). A guest's token does not
     expire in this phase (AC1.16's 90 days comes in phase 11), so the "expired token" case of
     AC-04 is tested as the token of an account that no longer exists: `invalid_token`.
  4. **Usernames (AC2.1, AC2.2).** Checked on the server: 3 to 20 of A–Z, a–z, 0–9, space,
     hyphen, underscore, no space at either end or twice in a row; "Deleted player" with any
     capitals is `username_invalid`; a name taken with any capitals is `username_taken` (the
     insert finds the unique index taken). The prefilled random name is phase 11 (Q33.7).
  5. **One room at a time (RM2.1).** A player who waits in a room or plays a running match is
     refused another with `already_busy`, through `accounts.room_id`; the guarded writes run in
     one D1 batch, so two requests at once cannot seat a player twice or overfill a room. A join
     is refused in the order `already_busy`, `room_not_found`, `room_not_waiting`, `room_full`.
     New reason codes `already_busy`, `room_not_waiting`, `no_question_open` from `HARNESS.md`.
     Options: no check (a player could wait in several rooms; the screen would be ambiguous).
  6. **The question to accept (RM1.9, Q33.1).** Asked while a waiting room is full;
     `answer_start` with `yes` records the player; when all have said yes the Worker calls the
     room's `startMatch`, which draws the turn order (RM1.13), and marks the room `running` with
     its players in seat order. Seat 1 to 4 is the turn order, so the colours blue, red, purple,
     yellow follow from the seat (drawn by item 7.3). An answer when no question is open, or from
     a player not in the room, is `no_question_open`; a `no` is `unknown_action` until phase 12.
  7. **Room codes (RM1.5).** 6 characters from `ABCDEFGHJKMNPQRSTUVWXYZ23456789`, drawn without
     bias; a code an existing room has is drawn again (up to 5 times; the unique index decides).
  8. **Opening a room connection.** `GET /api/rooms/<code>/connect` as a WebSocket, with the
     token in `Sec-WebSocket-Protocol: dawn-of-man, <token>` (a browser cannot set headers on a
     WebSocket, and a token in the address could reach logs, AC-03). The Worker checks the token
     (401 otherwise) and the code (404), then opens the room's connection (Q37.3) and answers
     with the protocol `dawn-of-man`. Any account may connect; the room refuses non-members
     (Q33.3).
  9. **Protocol version.** The site intents and replies carry `protocolVersion` 1 like the room's
     messages; nothing with version 1 has been deployed yet, so the new reason codes and
     messages do not raise it (AR-10 applies from the first deploy).
  10. **Protected change (WF-04):** `vitest.config.ts` reads `migrations/` with
      `readD1Migrations` and gives the server tests a `TEST_MIGRATIONS` binding and the setup
      file `src/server/testing/applyMigrations.ts`, so the server tests run against the real D1
      tables. Options: tests that create the tables themselves (a second copy of the schema).
- **Where:** phase 02 Progress item 6.1; `migrations/0002_guests_and_rooms.sql`,
  `src/server/serveSite.ts`, `handleSiteIntent.ts`, `makeGuest.ts`, `createRoom.ts`,
  `joinRoom.ts`, `answerStart.ts`, `connectToRoom.ts`, `src/shared/parseSiteIntent.ts`,
  `vitest.config.ts`.

## Q39. The site driver (phase 02, item 6.2)

- **From:** the builder of phase 02 item 6.2 (2026-12-11).
- **Questions and solutions:**
  1. **How the site driver reaches the Worker (Q28.2).** It starts the real Worker once per
     harness run with wrangler's local test server (`createTestHarness` from the `wrangler`
     package already in the project: the Worker, its Durable Objects and a local D1 with the
     migrations applied) and empties the `accounts` and `rooms` tables at the start of every
     site scenario. Every step goes through the Worker's own routes: `POST /api/site` and the
     room connection at `/api/rooms/<code>/connect`; the driver reads D1 only to check `then`,
     to give a room the code written in `given`, and to find a room's players online. Options:
     running the harness inside the Workers test pool (the kit's runner reads and writes files,
     which the Workers runtime cannot); a fresh server per scenario (about a second each).
  2. **`given` is made through the site itself.** Each account is made with `make_guest`; a
     room is created by its first player, given its code, joined by the others, and for
     `state: running` accepted by all, so the room draws the turn order as in play (RM1.13).
     The players of a running room are then connected to it, as players at the game screen
     are. A `match` with `turn` is reached by the players ending their turns. Other `match`
     fields and the states `ended` and `saved` leave a scenario "not yet".
  3. **A running room's players are compared as a group.** HARNESS.md lists a room's players
     owner first, but a running room keeps its players in seat order (Q38.1), which is drawn at
     random (RM1.13). For a running room, `then.rooms` `players` passes when the same names are
     there in any order; a waiting room's players are compared in order. Options: a fixed seed
     for the draw in the harness (a test-only path in the room).
  4. **`screen`** is what the server tells the account when it opens the site at the moment of
     checking (`open_site`): no room is `lobby`, a waiting room `waiting_room`, a running one
     `game`. **`delivered`** is the chat messages that reached the account's connection after
     `given` (none exist before phase 12). **`online`** is the accounts that a running room
     lists as connected, all `in_a_match` (Q33.4). **`rejected`** is the reason of the last
     step's answer, from the site route or the room connection; a rejected step that changes
     the `accounts` or `rooms` table is reported as a problem.
  5. **Steps.** `open_site` without an account sends nothing (the browser has no token yet);
     `connect` opens the site and, in a running room, the room connection, and waits for the
     match's view; `disconnect` closes it and waits until the room no longer lists the
     account; `send_chat` goes over the account's room connection, opened to the scenario's one
     room for an account that has none. **`wait` changes nothing yet**: wrangler's test server
     has no clock to move, and nothing on the server depends on time in phase 02. The phase
     that adds the first rule about time (time limits, phase 10) gives the server a clock the
     driver can move. Options: making the room hibernate during a wait (each forced
     hibernation took 10 seconds on the local server and tests nothing a rule asks for now).
  6. **Protected changes (WF-04):** the site driver's files in `tools/harness/`
     (`SITE_DRIVER.ts` and the files it uses; `driverHandlingNothingYet.ts` deleted, as no
     driver uses it now), and `tools/harness/runProjectHarness.test.ts` closes the local
     server after the run. The harness run takes about 20 seconds longer.
- **Where:** phase 02 Progress item 6.2; `tools/harness/SITE_DRIVER.ts` and its files.

## Q40. `RemoteGameHost` and the client store (phase 02, item 7.1)

- **From:** the builder of phase 02 item 7.1 (2026-12-11).
- **Questions and solutions:**
  1. **The `GameHost` interface** (`src/shared/GameHost.ts`, AR-04): `sendIntent(intent)`
     returns the action id it chose, `requestResync()`, `subscribe(listener)` returns an
     unsubscribe, and `close()` ends the connection when the player leaves the game screen. The
     events are `view`, `accepted`, `rejected` (action id or `null`, reason) and `connection`,
     whose status is `connecting`, `connected`, `reconnecting`, `outdated` or `closed`. A new
     subscriber hears the current status and the latest view at once. The contract tests are
     `src/hosts/testing/GAME_HOST_CONTRACT.ts`, run against `RemoteGameHost`. Options: the four
     calls of item 2's note only (no way to stop reconnecting when the screen closes).
  2. **Resync on connect is the room's view.** The room already sends the player's view on every
     connection it opens (item 5), so the browser sends no `resync` on connect or reconnect; it
     sends one when an action is rejected with `stale_state` (RM8.4) and when the UI asks. Every
     view is whole, so a gap in state versions is closed by the next view. Why: one message less
     per connection (`room-requests-per-session`, DO-05). Options: a `resync` on every connect
     (one more request each time, the same view twice).
  3. **Reconnecting.** A lost connection is retried after 1, 2, 4, 8 and 16 seconds, then every
     30 seconds, without end (MP-06: a disconnect is normal); the wait starts again at 1 second
     after a connection opens. Actions the room has not answered are sent again, with the same
     action id and state version, when the connection opens (RM8.3 makes a repeat harmless).
     No heartbeats (DO-05). Options: giving up after some tries; dropping unanswered actions.
  4. **An outdated page.** A `wrong_protocol_version` rejection, or any server message with
     another protocol version, makes the host `outdated`: it closes the connection and never
     reconnects. The client shows `ReloadRequest` ("Dawn of Man has been updated." "Reload the
     page to keep playing." and a Reload button, RM8.1); items 7.2 and 7.3 show it on their
     screens.
  5. **One store** (`src/client/GameStore.ts`, FE-03): the view, the connection status, the
     pending actions and the rejection to show. An intent is pending from sending until the
     room accepts or rejects it; a rejection removes the pending mark and keeps the reason and
     the intent until dismissed (FE-04). The client never changes the view itself (FE-02), so
     rolling back is removing the pending mark. Components read it with `useGameStoreState`.
  6. **Shared names.** `ROOM_SOCKET_PROTOCOL` moved from `src/server/` to `src/shared/`, and
     `ACTION_ID_SCHEMA` is one shared schema, so the server and the browser use the same ones.
  7. **valibot in the client bundle** (Q34.1) arrives when a screen opens the host (items 7.2
     and 7.3); nothing in `main.tsx` imports it yet.
- **Where:** phase 02 Progress item 7.1; `src/shared/GameHost.ts`, `src/hosts/`,
  `src/client/GameStore.ts`, `src/client/ReloadRequest.tsx`.

## Q41. The lobby and the waiting room (phase 02, item 7.2)

- **From:** the builder of phase 02 item 7.2 (2026-12-11).
- **Questions and solutions:**
  1. **How often the waiting room asks again.** Nothing pushes joins or answers to the waiting
     room (Q38), so it sends `open_site` every 3 seconds while its room waits and the page is
     visible, and once more when the page becomes visible again. The lobby and the game screen
     never ask again. Cost: 20 Worker requests a minute per waiting player, about 1 per 3
     seconds on top of a lobby visit's own requests (`open_site`, `make_guest`, `create_room`
     or `join_room`, `answer_start`: at most 4), so `worker-requests-per-visit` (10) holds when
     the room fills within about 15 seconds; item 7.4 measures it. Why: RM1.9 gives 20 seconds
     to accept (phase 12), so a player must see the question within a few seconds. Options: 1
     second (60 a minute), 10 seconds (a third of the 20 seconds gone before the question
     shows), a connection to the room before the match starts (new server work, later if the
     cost shows up in the budgets). Where: `src/client/useWaitingRoomRefresh.ts`,
     `WAITING_ROOM_REFRESH_MS`.
  2. **One store for the site** (FE-03): `SiteStore` holds the session token, the site view,
     whether an action is being sent, the rejection to show and a failure (`outdated` or
     `unreachable`); `GameStore` holds the match while the game screen is open (item 7.3). A
     refresh that an action overtook is dropped, and a refresh never shows or clears a
     rejection.
  3. **hard to undo.** **The guest's token in the browser** (AC-01): `localStorage` under the
     key `dawn-of-man.session-token`. Renaming the key later loses every guest's way back into
     their account. A token the server does not know (`invalid_token`) is forgotten, and the
     lobby asks for a username again. Options: `sessionStorage` (lost with the tab), a cookie
     (sent with every asset request).
  4. **The guest is made on the first create or join** (AC1.2): the lobby shows the username
     field only to a player without an account; Create room or Join room sends `make_guest`
     first and then the room intent. No prefilled random name until phase 11 (Q33.7). The room
     code is written in capitals as typed; the server still decides (FE-02).
  5. **Words for every reason code:** `src/client/REASON_TEXTS.ts` covers the whole union, so
     item 7.3 reuses it for game rejections. An unreachable site shows "The site could not be
     reached. Check your connection and try again."; nothing retries it but the next action or
     the waiting room's next refresh.
  6. **An outdated page** (RM8.1): a `wrong_protocol_version` rejection or a reply of another
     protocol version replaces the screen with `ReloadRequest`, and the store sends nothing
     more.
  7. **A running room** shows "The match has started." with its players until item 7.3's game
     screen takes its place.
  8. `REJECTED_MESSAGE_SCHEMA` is one schema for the room's and the site's rejections; valibot
     now reaches the first screen's bundle (Q34.1).
- **Where:** phase 02 Progress item 7.2; `src/client/` (`SiteStore`, `SiteScreens`, `Lobby`,
  `WaitingRoom`), `src/hosts/createSitePost.ts`, `src/shared/parseSiteReply.ts`.

## Q42. The placeholder game screen (phase 02, item 7.3)

- **From:** the builder of phase 02 item 7.3 (2026-12-11).
- **Questions and solutions:**
  1. **Dependencies `three` 0.187.0** (2026-10-30) **and `@react-three/fiber` 9.8.2**
     (2026-10-14), with **`@types/three` 0.187.0** (2026-10-30) for the type check only; each
     the newest release, pinned, more than 14 days old. Purpose: the 3D map (`docs/stack.md`).
     Client bundle: loaded only when a match opens, as one chunk of 243 KB gzipped
     (`game-screen-code`, 600 KB, is measured from phase 08); the first screen stays at 79.6 KB
     gzipped of its 200 (`initial-download`). Without them: plain `three` drawn imperatively
     (a little smaller, more code), or an SVG map (no 3D, which the design needs later).
  2. **Protected change (WF-04):** `eslint.config.js` lets `react/no-unknown-property` accept
     React Three Fiber's props (`args`, `intensity`, `position`, `rotation`, `scale`) in
     `src/client/map/` only. Reason: there the JSX elements are three.js objects, not HTML, and
     the rule knows only HTML properties; every other client file keeps the rule as it was.
  3. **Moving by mouse and by keyboard (FE-06).** On the map, clicking one's own unit selects it,
     clicking it again clears the selection, and with a unit selected, clicking any other hex
     sends the move; the room decides whether it is legal (FE-02). The side panel lists the
     player's units as buttons, and for the selected one, its neighbouring hexes that are on the
     map (the 6 steps of `HARNESS.md`), with any unit standing there, all of them, without
     leaving out Sea or occupied hexes. Options: list only enterable hexes (the client would
     decide legality), list every hex (84 buttons).
  4. **Player colours (RM1.13).** Seats are in turn order, so seats 1 to 4 are blue, red,
     purple and yellow. The colours of the players and of the 10 land types are design tokens in
     `src/client/styles/designTokens.css`; the map reads them from the page (FE-08: one file).
  5. **Pending and rejected actions (FE-04).** The map never moves a unit before the room
     answers (FE-02); a pending action is a line in the status area ("Moving the unit.",
     "Ending the turn."), gone when the room accepts or rejects it; a rejection is shown in
     words (`REASON_TEXTS`) until the player dismisses it. Lost connections are shown there
     too; an outdated page shows `ReloadRequest`.
  6. **Placeholder only.** Whose turn, the round and each tribe's Action show in a top bar and a
     side panel; zooming, dragging and everything else of UI2 wait for phases 08 and 09.
- **Where:** phase 02 Progress item 7.3; `src/client/GameScreen.tsx`, `GameSession.tsx`,
  `UnitControls.tsx`, `src/client/map/`, `src/client/main.tsx` (the lazy map),
  `eslint.config.js`, `package.json`.

## Q43. Browser tests of the first path (phase 02, item 7.4)

- **From:** the builder of phase 02 item 7.4 (2026-12-11).
- **Questions and solutions:**
  1. **The waiting room's asking does not fit `worker-requests-per-visit` for a realistic
     wait.** Measured by `e2e/firstPath.spec.ts`: a visit (open the site, make the guest, create
     or join, accept, open the match) is 4 Worker requests for each player, of the 10 allowed;
     the waiting room asks again 19 times a minute (measured over a 15-second wait; 20 at most).
     Counted together, a visit stays within 10 only when the room fills within about 18
     seconds, and a friend who gets the code and joins takes minutes. Decided: the budget
     `worker-requests-per-visit` counts a visit without the waiting room's refreshes, and a new
     budget `waiting-room-requests-per-minute` (20) counts them; both are checked by the browser
     test at every window size. Daily cost: 200 players waiting 2 minutes each make 8,000 of the
     50,000 requests; one waiting room left open in a visible tab makes 28,800 a day, so the
     waiting room's room connection of phase 12 (RM1.11) must replace the asking; the budget's
     `why` says so. Options: asking every 10 seconds (6 a minute, still over 10 after a minute
     of waiting, and a third of RM1.9's 20 seconds gone before the question shows), stopping
     the asking after a few minutes with a button to look again (a new screen behaviour), the
     room connection now (phase 12's server work). Harness change in its own commit.
     Review finding F4 (2026-12-12): phase 12's Builds item 1 now says that the room connection
     replaces the asking and that `waiting-room-requests-per-minute` is then tightened, or
     retired with the owner's approval (TE-04), in a `HARNESS:` commit on the record. Options:
     leaving it to phase 12's builder (the budget could stay at 20 unnoticed).
  2. **Restarting a room between two actions** (exit criteria, DO-02, MP-03, MP-05):
     `POST /site/room-codes/<code>/restart` with the site's secret (Q33.8) resets the room's
     Durable Object (`ctx.abort()`): its connections break, the players' pages reconnect, and
     the next message wakes a new instance from storage, as an eviction or a deploy does.
     Without the secret, or for a code no room has, it answers 404. It is a tool of the people
     who run the site, not part of the game, so no spec rule names it (like the replay export
     of item 5). Options: restarting `wrangler dev` itself (slow, and it breaks the rooms of the
     other tests running at the same time), a route only in local runs (a variable the deployed
     Worker lacks; the generated `Env` type would not know it). Where: `src/server/restartRoom.ts`,
     `Room.restart()`.
  3. **Protected change (WF-04):** `.github/workflows/check.yml` writes a random `SITE_SECRET`
     into `.dev.vars` before the browser tests. Reason: the restart route needs the site's
     secret, and GitHub's check has no `.dev.vars`. Locally the test reads the secret from
     `.dev.vars`.
  4. **Protected change (WF-04):** `tools/harness/createHarnessSetup.ts` names the browser tests
     as the check of `worker-requests-per-visit` and `waiting-room-requests-per-minute`.
     Reason: they are measured in a browser, like `initial-download` by size-limit. And
     `tools/harness/readBudgetLimits.test.ts` expects 18 budgets, the new one included.
  5. **The leak check (MP-09):** every reply from `/api/` and every room message a window
     receives is searched for the other player's session token, its SHA-256 and a `seed`
     field. Nothing else is hidden in this phase (V1.2).
  6. **The path test** runs at the three window sizes: guests, create, join after 15 seconds,
     accept, a move, a second move of the same unit rejected and shown (FE-04), the room
     restarted, End turn, a refresh of the other window, its move and End turn into round 2,
     with axe and screenshots of the lobby, the waiting room and the game screen.
- **Where:** phase 02 Progress item 7.4; `e2e/firstPath.spec.ts` and its helpers,
  `harness/budgets.yaml`, `harness/required.yaml`, `src/server/restartRoom.ts`.

## Q44. Simulator, leak test, invariants and budgets (phase 02, item 8)

- **From:** the builder of phase 02 item 8 (2026-12-12).
- **Questions and solutions:**
  1. **Where the simulator lives.** In `tools/simulator/`, outside the protected
     `tools/harness/`, so only its entry point is a protected change:
     `tools/harness/runProjectChecks.ts` calls `runSimulation(isPhaseEnd)` and reports its
     invariants, budgets, problems and a "Simulator" section of the report. The bot is in
     `src/bots/chooseRandomIntent.ts` (`PlayerView` in, intent out, AR-01). Options: everything
     in `tools/harness/` (every file a protected change), `src/simulator/` (not in AR-01's
     layout).
  2. **Saving without a Durable Object.** The room's save functions (`saveNewMatch`,
     `saveAcceptedAction`, `loadSavedMatch` and the readers they use) take a `RoomSql`, the
     part of Cloudflare's `SqlStorage` they use, instead of `SqlStorage` itself; the room passes
     `ctx.storage.sql` as before. The simulator saves every accepted action through the same
     functions into an in-memory database of Node's built-in SQLite (`node:sqlite`, no new
     dependency) and counts rows written from SQLite's changes: 2 per action, as item 5's server
     test measures in workerd. Options: running the simulator inside workerd (one WebSocket
     message per step through the site server, minutes per run), a fake storage that only
     counts (it would not prove that the save loads).
  3. **What the simulator plays.** Seeded matches through `handleRoomMessage`: 10 matches each
     of 2, 3 and 4 players of 200 steps (40 each at phase end), a fifth of the steps hostile
     (out of turn, stale state version, a repeated action id, a forged token, a malformed
     message, a wrong protocol version, a resync), and one 4-player session of 300 accepted
     actions without hostile steps for the session budgets. The counts are in
     `tools/simulator/SIMULATION_COUNTS.ts` (MP-08). Every measured invariant is checked after
     every step; `saved-state-loads` and `replay-is-exact` after every accepted action, by
     loading the save and replaying its setup and action log through the engine. The engine
     uses no randomness yet (Q35.1), so the replay needs the seed only for the seat draw, which
     the setup already holds.
  4. **A violation's minimal seed** (TE-03, MP-08): matches run in rising seed order, a match
     stops at its first violation, and each invariant reports its first violation: the seed,
     the player count, the step and every step before it. The seed replays the match exactly
     (a test checks that the same seed plays the same match).
  5. **The leak test (MP-09)** is the check of `views-hide-hidden-information`: every message to
     a seat (the view on connecting, replies, views) is searched for a `seed` field, another
     player's session token, and a face-down hex in a view. Nothing is face down in this phase
     (V1.2), so a unit test shows the check catches one. `views-show-open-information`
     compares each seat's latest delivered view with the match itself, not through `viewFor`,
     including that its state version is the player's current one.
  6. **The budgets, as measured:** `rows-written-per-action` 2 (limit 2);
     `room-requests-per-session` 20 (limit 200): one connect per player plus the session's
     incoming messages at 1 request per 20, no alarms yet, reconnects not simulated;
     `server-cpu-per-action` 0.2 ms (limit 10): handling and saving one accepted action, wall
     clock in Node, the session played 5 times, each action's fastest time, the slowest of
     those (TE-09); `state-row-size` 5.53 KB (limit 512): the bytes of the saved row's setup and
     state; `saved-match-size` 0.02 MB (limit 1): the row plus every action-log entry, at the end
     of the longest simulated match (the session). Values are rounded up to hundredths.
  7. **Protected change (WF-04):** `tools/harness/runProjectChecks.ts` reports the simulator's
     results. Reason: the kit's runner takes invariants and project budgets only from it.
- **Where:** phase 02 Progress item 8; `tools/simulator/`, `src/bots/`, `src/server/RoomSql.ts`,
  `tools/harness/runProjectChecks.ts`.

## Q45. Settled at the start of phase 03

- **From:** the starter of phase 03, reading the phase file, its scenarios and the rules it covers
  (2026-12-12).
- **Questions and solutions:**
  1. **The tab icon's spec rule needs coverage (D14).** The phase writes a new rule for the tab
     icon into `screens.md`. No scenario can see a browser tab icon, and `npm run harness:check`
     fails on a rule whose only coverage is an exception the owner has not approved, so the rule
     cannot be committed with an unapproved exception without turning the branch check red.
     Solution: the new rule UI3.2 is covered by an exception of kind `instead` ("A browser test
     checks that the page links the SVG icon and the PNG fallback and that both load; the owner
     confirms the drawing with the phase's approval"), and the owner is asked to approve that
     exception now, under Waiting for the owner. The builder commits the rule and the exception
     together once the owner has approved it, with the date of the approval; every other item
     goes on meanwhile. Options: commit the rule with an unapproved exception (every check red
     until the phase approval); a site scenario that reads the page's icon links (the site
     driver's Worker serves no built client, CF-07); the icon without a rule (against the phase
     file and WF-03). Why: keeps the check green and the owner's approval real.
  2. **The saved format changes.** The state gains the island with face-down hexes, the decks,
     the card row, the event spots and the tribe's board, so `SAVE_SCHEMA_VERSION` rises and the
     view's shape changes (`PROTOCOL_VERSION` rises, AR-10). Rooms saved by phase 02 on the live
     site close themselves on load (AR-09: no migration before version 1). **Hard to undo:** a
     change to the saved format. Options: a migration of phase 02 saves (their placeholder
     island has no face-down hexes and cannot become a new island). Why: AR-09 allows it before
     version 1; the only live rooms are test matches.
  3. **The tribe's whole board is in the state and the view now.** The required scenario "Every
     player sees the whole board of every other tribe" (`visibility.yaml`, V1.1) gives and checks
     Health, resources, experience, marked boxes and held cards with their discovered techs,
     which the phase file does not list (it names Food, Action, Influence and craft). Solution:
     every value of S3.1 and TB8.1 that a phase 03 scenario names is in the state, in the
     scenario's `given` and in the view, set by the setup (S3.1) or by `given`; only scouting
     and the morning change any of them in this phase. Options: leave the scenario failing (it
     is required in phase 03). Why: the spec and the required scenario win over the phase file.
  4. **"Scouting +1 hex" (U6.4) waits for techs.** No tech exists before phase 06, and U6.4's
     scenario is in `techs.yaml` (phase 06). Solution: phase 03 builds scouting with 2 hexes;
     phase 06 adds 1 hex per "Scouting +1 hex" tech the tribe has discovered (its Builds already
     name the tech effects on scouting). Options: none that phase 03 can test.
  5. **The number of event cards left is shown (V2.2).** The scenario "The order of the decks is
     hidden" checks `event_deck: hidden`, while V2.2 shows the number of cards left in every
     deck. Solution: the view carries the number of cards left in each discovery deck and in the
     event deck, never their cards or order; the scenario's `hidden` means the view holds no
     event deck cards. Options: no event deck count (against V2.2).
  6. **The turn order is drawn by the engine's setup (S1.2, RM1.13).** Since phase 02 the room
     draws the seat order (`startRoomMatch`), while the approved coverage exception of RM1.13
     names an engine test. Solution: the setup of a match (`createMatch`) takes the match seed
     and draws, in a fixed order from one seeded RNG, the turn order, the island, the discovery
     decks and the event deck; the room gives it the accounts and keeps the seed (AR-09), so a
     replay from seed and action log is exact (MP-07). Options: keep the draw in the room and
     test it there (differs from the exception's wording, and the draw is a rule, AR-07).
- **Where:** phase 03 Progress items 1.1 to 7; `harness/spec/screens.md`,
  `harness/coverage-exceptions.yaml` (item 7), `src/rules/`, `src/server/`, `src/shared/`.

## Q46. What the island test measures (phase 03, item 1.1)

- **From:** the builder of item 1.1, making S2.1 to S2.3 checkable for 1,000 seeds (2026-12-12).
- **Questions and solutions:** S2.1 and S2.2 use words a test cannot measure as written. The
  island maker and its test (`src/rules/createIsland.ts`, `createIsland.test.ts`) read them as:
  1. **"One piece with no gaps":** every hex reaches the centre from neighbour to neighbour, and
     every place off the island reaches the open sea, so the island has no lakes of open sea.
  2. **"Roughly as wide as it is tall":** the island's width divided by its height, with the
     hexes drawn as on the game screen (pointed top), lies between 0.8 and 1.25.
  3. **"An uneven coast":** the coast hexes (those touching the open sea) lie at no fewer than 3
     different distances from the centre; a regular hexagon has 1.
  4. **"The pockets are spread over the island":** the hexes of every land type reach at least 5
     hexes apart, about half the island's width, so no land type sits in one corner.
  5. **Mountain Belt and Sea:** the 2 Mountain Belt hexes go on any two neighbouring inland
     hexes, and the 4 Sea hexes on any 4 coast hexes, which may neighbour each other; S2.3 sets
     no other condition.
  Options: looser or stricter numbers (each is one constant in the maker and one in the test);
  writing the numbers into S2.1 and S2.2 (the spec's words stay as the owner wrote them; the
  numbers are how the check reads them). Why: each number is clearly met by the islands the maker
  draws, and the maker redraws a shape or a land layout that misses one, so the check is exact
  for every seed. Easy to undo: no saved data depends on them.
- **Where:** phase 03 Progress item 1.1; `src/rules/createIslandShape.ts`,
  `src/rules/placeLandPockets.ts`, `src/rules/createIsland.ts`.

## Q47. How the start hexes are drawn and checked (phase 03, item 1.2)

- **From:** the builder of item 1.2, making S2.4 hold for every seed (2026-12-12).
- **Questions and solutions:**
  1. **"The same list of numbers for every player":** read strictly. For every player, the
     sorted distances from their start hex 4 from the centre to all other players' start hexes
     are the same, and so are those from their start hex 5 from the centre. This also meets the
     looser reading (all distances of both start hexes in one list).
  2. **How starts are found:** a one-off search of every pair of places 4 and 5 from the centre
     and 7 apart found all valid layouts: 50 for 2 players, 1 for 3 players and 5 for 4
     players, counted once per turn and mirror image. They are kept as a constant
     (`START_LAYOUTS.ts`); each match picks one at random, turns it by one of 6 turns and
     mirrors it or not, so 3 players get one of 12 versions of the same layout. The island's
     shape must hold the start places, and Mountain Belt and Sea never go on them.
  Options: the looser reading (more layouts for 3 players); searching for starts on each new
  island instead (slower, and the island rarely reaches 5 hexes out in every direction). Why:
  the strict reading is fair in both readings, and a fixed list makes every start provably
  valid; the island test checks S2.4 on 1,000 islands for each player count. Easy to undo: no
  saved data depends on how the starts were found.
- **Where:** phase 03 Progress item 1.2; `src/rules/START_LAYOUTS.ts`,
  `src/rules/drawStartLayout.ts`, `src/rules/createIsland.ts`, `createIsland.test.ts`.

## Q48. The tribe's board, the turn order draw and the game driver (phase 03, item 2.1)

- **From:** the builder of item 2.1, putting S3.1, TB8.1 and RM1.13 into the engine (2026-12-12).
- **Questions and solutions:**
  1. **How the turn order reaches the room.** `createMatch(players, seed)` draws the turn order
     first from the match's seeded RNG (the island and the decks follow in items 2.2 and 3) and
     returns it as `turnOrder`, the joining positions of the players in turn order; the room
     seats the account at each position on seat 1, 2, … in that order (`startRoomMatch`). Seats
     are the turn order (S1.2), and the colours stay tied to seats (RM1.13); `PLAYER_COLOURS`
     moved from `src/client/` to `src/shared/` so the engine test of RM1.13's exception can
     check them. Options: the engine taking the accounts themselves (it would then know
     accounts, AR-03). Easy to undo.
  2. **The protocol and save versions rise now.** The view and the saved state gain the
     tribe's board, so `PROTOCOL_VERSION` and `SAVE_SCHEMA_VERSION` go from 1 to 2 in this
     change (AR-10 asks for it in the same change). This is the change Q45.2 describes (**hard
     to undo**, rooms saved by phase 02 close on load); item 3 changes the shapes again before
     the phase deploys, and needs no second rise, since only deployed versions meet.
  3. **Given resources are the whole pool.** A scenario's `given` `resources` sets the pool:
     resources not named are 0 (the Production of T2.1 too). The `then` `resources` shows only
     the resources the tribe holds, so `resources: {}` means an empty pool. Options: adding the
     given resources to the starting pool (the foraging scenarios, which spend a given pool down
     to `{}`, would then be wrong).
  4. **Tapped units are in the state and the view** (TB8.1, the V1.1 scenario), set only by
     `given` in this phase. Refusing to move a tapped unit (U3.2, `unit_tapped`) and untapping
     in the upkeep step (U3.3) come with their scenarios in phase 05.
  5. **The counts.** The Action count is worked out again every morning from the units (TB4.2,
     TB4.5), as in phase 02, and kept in the state for the view. The Influence count starts at 1
     and stays as set until TB4.3's conditions are built; the morning refill of Influence is item
     4 (T3.2).
  6. **The locked parts** a tribe can have unlocked are the 10 of AG1.3, written as the card data
     writes them ("trade", "hex exhaustion", "Warrior", "hex recovery", "settlement", "Leader",
     "village", "domestication", "city", "crossing the sea").
  7. **Held cards** are a card number and the names of its discovered techs; until item 2.2 brings
     the card data into the engine, the names are not checked against `data/cards.yaml`.
  8. **Not in the view yet:** the upkeep cost (worked out from the level, TB7.4), the exhaustion
     counters on the map (only the 3 in supply), settlements, traditions, spirit guidance,
     domestications and what each forage type gives; each comes with the phase that builds it.
- **Where:** phase 03 Progress item 2.1; `src/rules/createMatch.ts`, `src/rules/TRIBE_START.ts`,
  `src/rules/tribeFromGiven.ts`, `src/shared/TribeView.ts`, `src/shared/TRIBE_VIEW_SCHEMA.ts`,
  `src/server/startRoomMatch.ts`, `tools/harness/GIVEN_MATCH_SCHEMA.ts`,
  `tools/harness/tribesForThen.ts`.

## Q49. The decks, the card row and the event spots (phase 03, item 2.2)

- **From:** the builder of item 2.2, putting S4.1 to S4.3, V1.2, V2.2 and V2.3 into the engine
  (2026-12-12).
- **Questions and solutions:**
  1. **The card data in the engine.** The engine holds each card's number and the names of its 3
     techs, one constant per age (`AGE_0_CARDS` to `AGE_6_CARDS`, joined in `DISCOVERY_DECKS`); a
     data test checks them against `data/cards.yaml`. The tech effects come with the phases that
     use them. Held cards' tech names given by a scenario are now checked against this data
     (Q48.7): a tech the card does not have, or a card number not in the data, stops the scenario.
  2. **The event cards are their types.** The 24 cards of E2.1 are kept as their type names, the
     5 Empty cards as five equal entries (`EVENT_CARDS` in `src/shared/`); "3 different cards" in
     the invariant `event-cards-conserved` means 3 cards in the 3 spots, which may be 3 Empty.
  3. **The draw order.** `createMatch` deals from the same seeded RNG after the turn order: the 7
     age decks in age order, each shuffled on its own, then the event cards. Item 3 puts the
     island's draw between the turn order and the decks (Q45.6), which changes every seed's deck
     order; no scenario depends on one seed's order (the setup scenario counts cards).
  4. **What the view shows.** The deck in play, the cards taken so far (D2.2; public, every take
     is seen), the card row, the discards, the 3 event cards, the number of cards left in each
     age deck (`decksLeft`, by age) and in the event deck (`eventDeckLeft`); never a deck's cards
     or the seed (Q45.5). The view's shape changes without a new `PROTOCOL_VERSION` or
     `SAVE_SCHEMA_VERSION`: both rose to 2 in item 2.1 for this phase, and only deployed versions
     meet (Q48.2).
  5. **Given cards in a scenario.** A given `card_row`, `discards` and the cards held by given
     tribes are taken out of the decks; the dealt card row goes back on top of the deck in play
     first, and when no `card_row` is given the row is dealt again from it, so every card stays in
     one place (`discovery-cards-conserved`). Given `events` fill the spots and the other 21
     cards stay in the event deck. A card given twice, or an event card more often than the 24
     hold it, stops the scenario. Options: given cards on top of the dealt ones (cards in two
     places).
  6. **How the game driver reads them.** A then or view `decks` entry is read as `{ left: n }`, or
     as the deck's cards in order when the scenario writes a list (the later discovery scenarios
     do, at the top level only); a view's `event_deck: hidden` and `seed: hidden` hold when the
     view has no event deck cards and no seed field.
  7. **The leak test** (`views-hide-hidden-information`) also reports a deck card shown in a
     view's card row, discards or held cards, and any message holding the first 3 cards of a deck
     or the event deck in their order.
  Easy to undo: nothing is deployed with this shape yet.
- **Where:** phase 03 Progress item 2.2; `src/rules/dealCards.ts`, `src/rules/cardsFromGiven.ts`,
  `src/rules/DISCOVERY_DECKS.ts`, `src/shared/EVENT_CARDS.ts`, `src/shared/PlayerView.ts`,
  `src/rules/viewFor.ts`, `tools/harness/decksForThen.ts`, `tools/simulator/findCardProblems.ts`,
  `tools/simulator/findLeaks.ts`.

## Q50. Face-down hexes in the view and the new island in every match (phase 03, item 3)

- **From:** the builder of item 3, putting the island maker into `createMatch` and face-down
  hexes into `viewFor` (2026-12-12).
- **Questions and solutions:**
  1. **The shape of a hex in the view.** A view hex is either `{ kind: "face_up", at, hex,
     land }` or `{ kind: "face_down", at }` (M3.3, V2.1): a face-down hex carries its place and
     nothing else. Every hex of the island is in the view, so the outline is known from the start.
     No new `PROTOCOL_VERSION` or `SAVE_SCHEMA_VERSION` (Q48.2); the saved hexes keep their shape.
     Options: leaving face-down hexes out of the view (against M3.3), or one hex shape with
     optional fields (TS-07).
  2. **Who turns the start hexes face up.** The island maker turns the start hexes face up and
     leaves every other hex face down; `createMatch` puts the 2 Humans of seat n on the start hexes
     of the layout's n-th player (S2.5). The island test checks the face-up hexes for 1,000 seeds
     per player count, and an engine test checks for 200 seeds per player count that every
     face-up hex holds a Human and no Human stands elsewhere (S2.5's approved exception).
  3. **The screen and the bot until scouting.** Until items 4 and 5.1, the game screen draws only
     face-up hexes and offers "Move to" only for face-up neighbours, and the bot moves only onto
     face-up hexes, as before this item. A new match's units therefore cannot move until scouting
     exists, and the browser test that moves a Human (`e2e/firstPath.spec.ts`) fails until items
     5.1 and 5.2 add scouting to the screen and the test.
  4. **How the game driver reads view hexes.** A then `view` `hexes` entry is matched by its
     place; a face-down hex reads `face_down: true` and `hidden` for its number, land and forage
     type; a face-up hex reads `face_down: false`, its number and land. The forage type of a
     face-up hex is not in the view yet (item 4's scenario needs it).
  5. **The leak test** (`views-hide-hidden-information`) reports any view hex at a face-down
     place that carries more than its kind and place. The invariant `face-up-stays-face-up` is
     checked after every simulated step (`findStepProblems`) and is now measured.
  6. **The room's own tests** use an ended turn as their accepted action, since a new match's
     start hexes have only face-down neighbours.
  Easy to undo: nothing is deployed with this shape yet.
- **Where:** phase 03 Progress item 3; `src/shared/HexView.ts`, `src/shared/FaceUpHexView.ts`,
  `src/shared/FaceDownHexView.ts`, `src/shared/SERVER_MESSAGE_SCHEMA.ts`, `src/rules/viewFor.ts`,
  `src/rules/createMatch.ts`, `src/rules/createIsland.ts`, `tools/harness/hexesForThen.ts`,
  `tools/simulator/findLeaks.ts`, `tools/simulator/findStepProblems.ts`.

## Q51. Scouting, the forage type and the morning's Influence (phase 03, item 4)

- **From:** the builder of item 4, adding the `scout` intent, the forage type of every hex and
  the Influence refill in the morning (2026-12-12).
- **Questions and solutions:**
  1. **The forage type in the state, the save and the view.** Every hex carries its forage type
     (`work` in `data/hexes.yaml`, 13 values from Food to None, `FORAGE_TYPES`) in the engine's
     hex data, the state, the saved state and a face-up view hex (`forage`); a face-down hex still
     shows only its place (V2.1). No new `PROTOCOL_VERSION` or `SAVE_SCHEMA_VERSION` (Q48.2):
     nothing with version 2 is deployed yet. Options: looking the forage type up by hex number in
     `viewFor` only (the saved hexes already copy the land the same way).
  2. **Which reason code for which wrong choice** (U6.2, U6.3; the scenarios name some):
     the first hex not next to the unit is `not_neighbouring`; a first or second hex that is face
     up or off the island is `not_face_down`; a second hex not next to the first, a missing second
     hex where one can be turned, or more than 2 hexes is `invalid_choice`; a move onto a hex the
     scout did not turn up is `invalid_choice`, onto a turned-up hex not next to the unit
     `not_neighbouring`, onto one it cannot enter `cannot_enter` or `hex_occupied`. The checks run
     in the order unit, hexes, move, the unit's moves (`no_move_left`), cost (`cannot_pay`), like
     a move's. Options: `not_neighbouring` for a second hex not next to the first (the scenario
     names `invalid_choice`).
  3. **The message's limit.** A `scout` message turns up 1 to 6 hexes (`MOST_SCOUTED_HEXES`),
     so "Scouting +1 hex" (U6.4, phase 06, Q45.4) needs no new message shape; the engine refuses
     more than it allows with `invalid_choice`. Options: exactly 1 or 2 in the schema.
  4. **The morning** refills Influence to the Influence count, as it refills Action (T3.2 in
     part; the summer Idea comes in 04).
  5. **The bot** scouts about half the time when its tribe has Food and Influence and a unit with
     a move stands next to a face-down hex; it picks the hexes at random among the face-down ones
     and moves onto the first one half the time, which the engine may refuse (Sea or Mountain
     Belt), as any player's choice can be.
  6. **The game driver** takes the step `{ action: scout, unit, reveal, move_to }` and reads a top
     level `then` `hexes` from the state (`face_down`, number, land, forage), and a view hex's
     forage type.
  7. **Rejection texts** for `not_face_down` and `invalid_choice` are in `REASON_TEXTS` now (the
     type needs them); item 5.1 words them for the screen, and the `cannot_pay` text still says
     "Action".
  Easy to undo: nothing is deployed with this shape yet.
- **Where:** phase 03 Progress item 4; `src/rules/scoutHexes.ts`, `src/rules/findEntryRejection.ts`,
  `src/rules/endTurn.ts`, `src/rules/HEXES.ts`, `src/shared/ScoutIntent.ts`,
  `src/shared/SCOUT_INTENT_ENTRIES.ts`, `src/shared/FORAGE_TYPES.ts`, `src/shared/FaceUpHexView.ts`,
  `src/bots/chooseRandomIntent.ts`, `tools/harness/GAME_STEP_SCHEMA.ts`,
  `tools/harness/startGameSession.ts`, `tools/harness/viewsForThen.ts`.

## Q52. The tab icon's rule, its exception and the icon files (phase 03, item 7)

- **From:** the builder of item 7, writing rule UI3.2 and adding the tab icon (2026-12-12).
- **Questions and solutions:**
  1. **The rule and its exception** (Q45.1, WF-05). Rule UI3.2 is added to
     `harness/spec/screens.md` with the text the owner was shown under Waiting for the owner, and
     its `instead` exception to `harness/coverage-exceptions.yaml` with `approved: "2026-12-12"`,
     the day the owner answered "approved".
  2. **The icon files.** The owner's approved drawing (`tent.svg`, written by the Blender script
     `art/blender/tent_icon.py`) is served unchanged as `/favicon.svg`; the PNG fallback
     `/favicon.png` is the same drawing rasterised at 32 x 32 px with a transparent background.
     Both live in `public/`, which Vite copies into the client build. Options: a larger PNG
     (browsers scale it down), a `.ico` file (needs a converter). Why: 32 px is the size tabs use
     on high-density screens, and the SVG serves every other size.
  Easy to undo: two static files and two links in `index.html`.
- **Where:** phase 03 Progress item 7; `harness/spec/screens.md`, `harness/coverage-exceptions.yaml`,
  `index.html`, `public/`, `art/blender/tent_icon.py`, `e2e/firstPage.spec.ts`.

## Q53. The order of the view's hexes (phase 03, review finding R1)

- **From:** the fixer of the phase 03 review findings (2026-12-12).
- **Question:** the island's hexes are kept in hex number order, and `viewFor` kept that order,
  so the position of a face-down hex in the view's list gave away its number, land and forage
  (V2.1, MP-02). The spec does not say in which order a view lists the hexes.
- **Solution:** `viewFor` lists the hexes by place (q, then r; `src/rules/comparePlaces.ts`),
  which every player already sees, whatever order the state holds them in. The simulator's
  `views-show-open-information` check expects that order, and `views-hide-hidden-information`
  (`findLeaks`, also used by the browser tests) reports a view whose hexes are not listed by
  place. Options: sort the state's hexes by place in `createIsland` (a state built from
  `given`, or a later change to the state's order, could leak again). The message shape is
  unchanged, so `PROTOCOL_VERSION` stays. Easy to undo: one sort in `viewFor`.
- **Where:** phase 03 Finish, R1; `src/rules/viewFor.ts`, `src/rules/comparePlaces.ts`,
  `tools/simulator/findLeaks.ts`, `tools/simulator/findViewProblems.ts`.

## Q54. Settled at the start of phase 04

- **From:** the starter of phase 04, reading the phase file, its scenarios (`turns.yaml`,
  `tribe.yaml`, `upkeep.yaml`) and the rules it covers (2026-12-13).
- **Questions and solutions:**
  1. **The saved format and the view change.** The state gains what the end of the turn and the
     tribe need (the waiting choice, the Influence left unspent, the Strength in effect, the
     times box 10 was used, a gain waiting for room), and the view shows them, so
     `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise once in this phase (AR-09, AR-10).
     Rooms saved by phase 03 on the live site close themselves on load. **Hard to undo:** a
     change to the saved format. Options: a migration of phase 03 saves (AR-09 allows none
     before version 1; the only live rooms are test matches). Why: as Q45.2.
  2. **A resource gained in the morning while the pool is full** (TB1.2, D5.1, T1.3). TB1.2 lets
     the player make room for a gain in their own morning, but the morning needs no step from
     the player, so nothing can carry their answer. Solution: when the summer Idea meets a full
     pool (and the tribe holds no Idea, TB1.3), the player's actions begin with a waiting choice
     `make_room`: give up one resource they hold for the Idea, or let the Idea go. Until they
     answer, any other action of theirs is rejected with `invalid_choice`, and other players'
     with `not_your_turn`. The choice is made in the player's own turn, so their turn clock runs
     on it (phase 10: no TL2 time of its own; at a time-out the Idea is lost with the turn).
     Harness: the pending kind `make_room` and its step are added to `HARNESS.md` and
     `scenario-format.yaml`, with a new scenario in `turns.yaml` on the required list (phase
     04). Options: a spec change that a morning gain into a full pool is lost (takes away a
     choice the spec gives); a gain that waits through the actions until the pool has room (an
     extra free action the spec does not list). Why: closest to the spec, easy to undo.
     Built in item 3 with five `turns.yaml` scenarios: the choice waits, the player gives up a
     resource, the player lets the Idea go, another action while it waits is `invalid_choice`,
     and giving up a resource not held is `pool_full`.
  3. **`make_room` when the pool has room.** A `make_room` given with an action whose gain fits
     in the pool is ignored: nothing is given up. Options: rejecting it with `invalid_choice`.
     Why: giving up a resource that need not be given up is never what the player wants, and the
     bot can send it freely.
  4. **Health losses beyond 0** (TB3.3, T5.11, T5.13). When a payment takes Health to 0 with
     more still to lose (Health 1, 3 Food short), Health stops at 0, the rest of that loss is not
     carried over, and Health becomes 6 at once while the unit choice waits (the scenario shows
     Health 6 while `lose_unit` waits). A later step of the same end of turn can take it to 0
     again, and the player then chooses again. Options: carry the rest over to the new 6. Why:
     "reaches 0" reads as a track that stops there; easy to undo. Extended for the upkeep step by
     Q59.1: each payment of the upkeep is one payment here.
  5. **A unit lost in the feeding step** (T5.6, T5.11). Feeding counts the units at the start of
     T5.6; when Health reaches 0 during feeding, the unit lost was already counted (the scenario
     pays 3 Food for 2 units, then the choice waits). A unit lost in the upkeep step (T5.5) is
     not fed. After the choice the remaining steps follow (T5.9, T5.10).
  6. **Which Strength counts** (TB4.3, TB4.5, TB7.1). The tribe keeps its Strength as shown on
     its board (TB8.1) and the Strength in effect, taken from it at the tribe's morning; combat
     (05) uses the one in effect. The Influence count's "Strength higher than every other
     tribe's" compares Strengths in effect at the tribe's morning, its own just updated. The
     upkeep level counts the board's Strength, since it is computed from what the tribe holds
     (TB7.1), not a count. Options: compare board Strengths (a gain in another tribe's turn
     would then count for this tribe before it counts for that tribe). Why: TB4.5 says Strength
     takes effect from the next morning.
  7. **Box 10's lower upkeep.** The tribe counts how many times it has used box 10 (TB7.1 "each
     time used"); clearing the marks keeps that count. A `given` `marked_boxes` with 10 counts as
     one use. Options: a `given` field for the count (no scenario needs it yet).
  8. **The first player's morning at the start of the match.** `createMatch` gives every tribe
     its Production (T2.1) and then runs the first player's morning of round 1, a summer round,
     so that player also receives the Idea (T1.3). The scenarios' `given` keeps `1 Production`
     as its default resources, since `given` is the state after the morning (HARNESS.md).
  9. **T1.4 is built in phase 07.** Drawing the next event cards at the start of a winter round
     needs E1.3's reshuffle when the event deck runs out (a seeded draw during the end of the
     turn), and its only scenario is in `events.yaml` (phase 07). Phase 07 builds it with the
     events; phase 04 leaves the event spots as they are. Options: build the draw now without
     the reshuffle (the bots' 200 rounds run the deck out by round 14).
  10. **The past tense (T4.1) is built with its first effect in phase 06.** Phase 04 builds the
      end of the turn with the T5.4 step in its place, doing nothing yet; the record of the turn
      that past-tense effects read (what moved where, what was hunted) and the effects come in 06
      with the first past-tense tech (D7.9), whose scenarios are in `techs.yaml`. Options: keep a
      record of moves now with nothing reading it (dead code, and 05 and 06 decide what it must
      hold). Why: the phase file names the mechanism, but nothing in this phase can test it.
  11. **The placeholder boards.** The board shows every value of TB8.1 the state holds in this
      phase; settlements, traditions, spirit guidance, domestications, complete cards and what
      each forage type gives appear with their phases. Every tribe's board can be opened, not
      only the player's own (V1.1); the shared board of TB8.2 lists every tribe's Influence
      count, Strength and victory points with the round, the season, whose turn it is, the card
      row and the 3 event cards.
  12. **The exit criterion's 200 rounds.** "Bots play 200 seeded rounds for 2, 3 and 4 players"
      is measured by the simulator in phase-end mode as the rounds played over all its matches of
      each player count; the simulator reports the rounds per player count, and its counts are
      raised if they fall short (never lowered).
- **Where:** phase 04 Progress items 1 to 7; `harness/HARNESS.md`,
  `harness/scenario-format.yaml`, `harness/scenarios/turns.yaml`, `harness/required.yaml`
  (item 3), `src/rules/`, `src/shared/`, `src/bots/`, `src/client/`, `tools/harness/`,
  `tools/simulator/`.

## Q55. The bots' new choices, the simulator's hostile steps and the rounds (phase 04, item 6)

- **From:** the builder of phase 04 item 6 (2026-12-13).
- **Questions and solutions:**
  1. **When the bot uses its board.** When it would end its turn (no unit left to move, or a
     quarter of the time), the bot first, half of the time, takes one board action it can pay
     for: Influence into craft, experience on an unmarked box it holds enough experience for
     (giving up a random held resource when its pool is full), or clearing the marks with 6
     experience. Bots import only `shared/` (AR-01), so the clearing cost of 6 is written in the
     bot, as scouting's costs already are. Options: a fixed share of every step (bots would
     spend their Influence before scouting).
  2. **Rounds counted.** A match counts the rounds it completed (the round it ended in, less
     one). At phase end the simulator reports a problem for a player count whose matches
     completed fewer than 200 rounds (`phaseEndRoundsPerPlayerCount`), so the exit criterion is
     checked, not only reported. Options: only the report's table.
  3. **The hostile steps of the choices.** Four new hostile kinds: a box already marked
     (`box_marked`), `make_room` giving up a resource not held (`pool_full` while a gain waits,
     `invalid_choice` otherwise), `lose_unit` sent by another seat (`not_your_turn`) and
     `lose_unit` on a hex without the player's unit (`no_such_unit` while the choice waits,
     `invalid_choice` otherwise). A kind with nothing to aim at (no marked box, every resource
     held) plays a normal step, as a repeated action id with no earlier message does. "Any
     action while another player's choice waits" is the existing out-of-turn step: a choice
     waits only for the player whose turn it is. Options: a separate kind sent only while a
     choice waits.
  4. **Health 0 in `tracks-within-bounds`.** The check accepts Health 0 only while that tribe's
     `lose_unit` choice waits, as the invariant says; the engine sets Health to 6 as soon as it
     reaches 0 (Q54.4), so the simulator does not meet 0 today.
- **Where:** phase 04 Progress item 6; `src/bots/`, `tools/simulator/`.

## Q56. The placeholder boards (phase 04, item 7.1)

- **From:** the builder of phase 04 item 7.1 (2026-12-14).
- **Questions and solutions:**
  1. **Season and upkeep cost come from the view.** The view gains `season` (summer or winter,
     from the round) and every tribe's `upkeepCost` (Food, Culture and Opportunity paid at the
     tribe's upkeep level, TB7.4), both computed by the engine, so the client computes no rule
     (FE-02). The protocol version stays 3 (Q54.1). Options: the client works out the season
     from the round's parity and the cost from the level.
  2. **Opening another tribe's board.** Each tribe in the tribes list is a button; choosing it
     shows that tribe's whole board below the list, one board at a time, the player's own first
     (V1.1). Options: every board open at once (too long for the side panel).
  3. **The shared board.** The tribes list shows each tribe's Influence count, board Strength,
     victory points and age (TB8.2, UI2.4); the Action left moves from the list to the board.
     The round, the season, whose turn it is and the event spots are in the top bar, the card
     row below the controls. The exhaustion counters show the number in supply only, since none
     is placed on the map before phase 05.
- **Where:** phase 04 Progress item 7.1; `src/client/TribesPanel.tsx`, `TribesList.tsx`,
  `TribeBoard.tsx`, `TribeHoldings.tsx`, `TurnBar.tsx`; `src/rules/seasonOf.ts`,
  `upkeepCostOf.ts`.

## Q57. The board actions, the waiting choices and their texts (phase 04, item 7.2)

- **From:** the builder of phase 04 item 7.2 (2026-12-14).
- **Questions and solutions:**
  1. **Where the board actions are.** Turning 1 Influence into craft, spending experience on
     each box and clearing the marks are buttons under "Board actions" on the player's own board
     only, shown whether or not it is their turn (like End turn; the server answers
     `not_your_turn`). A marked box or a cost the tribe cannot pay is not hidden or disabled:
     the server refuses it and the screen shows the reason (FE-02: the client decides nothing).
     Options: disable the buttons from the view's marks and counts.
  2. **The resource to give up when the pool is full.** One choice above the box buttons, "Give
     up when the pool is full", lists Nothing and every resource the tribe holds; a box spent
     with a resource chosen sends it, and the engine ignores it when the gain fits (Q54.3). The
     client never works out whether the pool is full. Options: ask only after a `pool_full`
     refusal (two requests); show the choice only when the pool looks full (a rule in the
     client).
  3. **The waiting choices.** While a choice waits for the player, the side panel shows it in
     place of the unit controls and End turn, and the board actions are hidden: for `make_room`
     a button per held resource ("Give up Culture") and "Let the Idea go"; for `lose_unit` a
     button per unit ("Human on Hex 12, Meadows"). Every other player sees one line saying whose
     choice waits and what it is ("Ann's Health reached 0: Ann is choosing a unit to lose.").
     The unit to lose is chosen from the list, not on the map. Options: choosing on the map as
     well (the map's clicks select units for moving today).
  4. **Texts.** `cannot_pay` now reads "Your tribe does not hold enough to pay that cost." (any
     cost), `box_marked` names both of its cases, `pool_full` says to choose a held resource to
     give up. `invalid_choice` keeps its scouting text, since the screen offers no other action
     while the player's own choice waits.
- **Where:** phase 04 Progress item 7.2; `src/client/BoardActions.tsx`, `GiveUpChoice.tsx`,
  `TurnControls.tsx`, `WaitingChoiceControls.tsx`, `waitingChoiceNotice.ts`, `REASON_TEXTS.ts`;
  `e2e/tribeBoards.spec.ts`.

## Q58. GitHub artifact uploads in the branch check (phase 04, the coordinator)

- **From:** the owner and the coordinator (2026-12-14), after the finisher's screenshot upload
  failed with "Artifact storage quota has been hit".
- **Question:** GitHub's artifact storage is shared by every project on the owner's account
  (CF-02) and fills quickly. Which uploads does the branch check keep?
- **Solution (the owner chose to do it in this phase):** the screenshots upload (every push, 7
  days) and the harness report upload (every push, 3 days) are removed from
  `.github/workflows/check.yml`. The failure traces upload stays, only on a failed browser test,
  kept 1 day instead of 3. Screenshots are made locally by the finisher
  (`npx playwright test e2e/firstPage.spec.ts e2e/firstPath.spec.ts e2e/tribeBoards.spec.ts
  --workers=2`) and committed in `harness/screens/`; the harness report is made locally by
  `npm run harness`. Options: keep every upload with shorter retention (still one copy of every
  screenshot per push); remove the failure traces too (no way left to see why a browser test
  failed on GitHub).
- **Where:** `.github/workflows/check.yml` (protected, WF-04); a `core` proposal in
  `docs/plan/proposed-rules.md` changes the finisher's step 4 in the kit.

## Q59. The phase review's findings (phase 04, the fixer)

- **From:** the fixer of phase 04, findings R1, R2, R4, R5, R9 of the phase review (2026-12-14).
- **Questions and solutions:**
  1. **Health reaching 0 in the middle of the upkeep** (T5.5, T5.11, TB3.3; extends Q54.4). Each
     Food, Culture or Opportunity of the upkeep cost is its own payment, made in the order of the
     upkeep track; the cost is set by the upkeep level when the upkeep step begins. When a
     payment takes Health to 0, TB3.3 applies at once: Health becomes 6, and with more than one
     unit the `lose_unit` choice waits before the next payment. Once the unit is chosen, the
     rest of the payments are made against the new Health (a second 0 asks again), then the
     tapped units are untapped and feeding follows. Health 2, upkeep level 10, no Food and no
     Culture: 1, 0, then 6, 5, 4. The saved end-of-turn steps gain one step per payment and the
     untapping (no new save version: phase 04's version is not deployed yet, Q54.1). Options:
     make every payment of the step first and let the choice wait after them (a second 0 in the
     same step would need two units chosen at once); keep the losses after 0 uncounted (the
     review: not what "at once" says). Why: closest to "TB3.3 applies at once"; easy to undo.
  2. **Unspent Influence is kept until the tribe's next morning** (T5.9). "Until their next
     turn" ends when that turn begins, so the tribe's morning sets its Influence left unspent
     back to 0, with its Action and Influence. Options: keep it until the tribe's next end of
     turn (it would raise the cost of stealing during the tribe's own turn). Why: what T5.9 says.
  3. **The upkeep level in `tracks-within-bounds`.** The upkeep level is never stored: it is
     computed from what the tribe holds and limited to -5 to 16 by the engine itself (TB7.2),
     so that part of the invariant holds by construction. The simulator keeps the check, which
     fails if the computation ever stops limiting the level. Options: drop that part of the
     check.
  4. **`pending` in `HARNESS.md`.** The row no longer calls every waiting choice a TL2 choice:
     `lose_unit` and `escape` are, `make_room` is made in the player's own turn on its clock
     (Q54.2). A wording change only.
  5. **T1.4 and T4.1 in the phase files.** Phase 04's Covers and Builds no longer claim T1.4
     (built in 07, Q54.9) and T4.1 (built in 06, Q54.10); both are in its Known gaps and in the
     Covers of phases 07 and 06.
- **Where:** phase 04 Finish (R1, R2, R4, R5, R9); `src/rules/continueEndOfTurn.ts`,
  `src/rules/upkeepStepsOf.ts`, `src/rules/beginMorning.ts`, `src/rules/endTurn.test.ts`,
  `harness/HARNESS.md`, `tools/simulator/findTribeProblems.ts`, `docs/plan/phase-04`, `-06` and
  `-07`.

## Q60. Settled at the start of phase 05

- **From:** the starter of phase 05, reading the phase file, its scenarios (`units.yaml`,
  `moving.yaml`, `foraging.yaml`, `combat.yaml`, `trade.yaml`, `meeting.yaml`) and the rules it
  covers (2026-12-14).
- **Questions and solutions:**
  1. **The saved format and the view change.** The state gains what units, foraging, combat and
     trade need (each hex's food or extra type and effect, its exhaustion counter and recovered
     mark, a unit created this turn, the tribe's upgrades, complete cards and tribes traded
     with, the escape choice), and the view shows them, so `SAVE_SCHEMA_VERSION` and
     `PROTOCOL_VERSION` rise once in this phase, to 4, in the first item that changes a shape
     (AR-09, AR-10). Rooms saved by phase 04 on the live site close themselves on load. **Hard to
     undo:** a change to the saved format. Options: a migration of phase 04 saves (AR-09 needs
     none before version 1; the only live rooms are test matches). Why: as Q54.1.
  2. **The hexes' data.** `HEXES` gains each hex's food or extra type (`extra` in
     `data/hexes.yaml`) and its effect, read as gains and costs; the 4 Sea hexes count as
     Waterbody and the 2 Mountain Belt hexes as Mountain (M1.5). Each face-up hex in the view
     carries its food or extra type and its printed effect (M1.2), so the screen and the bots can
     show and use them without the engine. Amounts improved for one player (the [Leader]'s
     +1 Food, W3.3's rising upgrade cost, techs) are shown from phase 08 (UI2.5); the placeholder
     screen shows the printed effect. Options: the view carries each player's own amounts now
     (more view code before the design needs it).
  3. **A unit created this turn** (U5.2). The unit is marked as new until its tribe's next
     morning. Every action that names it is refused with `unit_just_created`: move, scout,
     forage, hunt, train, attack, and being a parent of `create`. It still counts wherever only
     its place matters: connections for trade range, meeting, exhausting and recovering, the
     [Leader]'s bonus, and being attacked. Options: only moving refused (U5.2 says "move or
     act"). Why: "act" covers every action of the unit; its place is not an act.
  4. **Costs in Health and Food** (W1.2, W2.1, A1.5). A cost in Food or Health needs that much
     Food or Health. Paying Health down to 0 is allowed, and TB3.3 applies at once (Q54.4): Health
     becomes 6 and, with more than one unit, the `lose_unit` choice waits in the player's own
     turn. Gains of Food above the Food limit and of Health above the Health limit are lost
     (TB2.1, TB3.1). Options: refuse a cost that takes Health to 0 (A1.5 asks only for payment in
     full).
  5. **The [Leader]'s +1 Food** (U1.4, C5.2). "Its hunting and its food hexes connected to the
     [Leader]" is read as the tribe's: a hunt on a hex connected to the tribe's [Leader], and the
     foraging of a food hex connected to it (by a unit or by an attack, W1.4), give 1 Food more;
     the [Leader]'s own hex counts (the scenarios). Options: only the [Leader]'s own hunting.
     Why: the sentence's subject is the tribe, as in its first half.
  6. **Escaping** (C3.1 to C3.4). The straight line away continues the direction from the
     attacker's hex to the attacked hex. "Not back toward the attacker" leaves out only the line
     whose first hex is the attacker's hex, so 4 other lines can be chosen. Every hex of an
     escape must be one the unit could move onto (face up, no unit, M4 with M4.3 between its two
     steps, crossing the sea for Sea); the edge of the map blocks. When the line away is free,
     the unit escapes along it at once, with no choice. When it is blocked and another line or
     a path is free, the owner chooses with the `escape` step, even when only one option is free
     (the scenario of C3.2). A path of C3.3 is 2 steps to neighbouring hexes that does not enter
     the attacker's hex or go back to the unit's own. When nothing is free, the unit is lost and
     its tribe gains 6 Health within the Health limit (C3.4), also when it is the tribe's last
     unit: TB3.3 keeps the last unit only when Health reaches 0. A tribe with no unit left plays
     on with the actions that need none. Options: an attack on a last unit that cannot escape
     is refused (the spec names no such limit).
  7. **The order of an attack** (C2.4 to C2.7, W1.4). The cost is paid; the attacked tribe loses
     Health (C2.5; at 0, Health becomes 6 at once and the `lose_unit` choice is due, Q54.4); the
     attacked unit escapes, at once or through the `escape` choice; the attacker moves onto the
     hex using a move, forages it if the hex can be foraged and its cost paid, and is tapped; the
     attacking tribe earns 1 experience; then the tribes that now meet share their parts
     (item 10). While the escape choice waits, the rest of the attack waits with it. A
     `lose_unit` choice due from C2.5 waits after the attack, for the attacked player (TL2.1).
     The Strength of each unit is its tribe's Strength in effect (Q54.6). Since the attacker is
     tapped, a [Leader]'s other move can be used only before its attack (C2.2).
  8. **Choices made by another player** (TL2.1). A waiting choice can belong to a player whose
     turn it is not (`escape`, and `lose_unit` after an attack). While it waits, every other
     player's action is `not_your_turn` (the scenario "The attacker waits"), and the choosing
     player's other actions are `invalid_choice`, as in phase 04 (Q54.2). An `escape` with no
     escape waiting is `invalid_choice`, as `make_room` and `lose_unit` are.
  9. **Age from complete cards** (C5.3). The game driver reads `given` `complete`; the tribe
     keeps its complete card numbers and its age is the highest age among them (AG1.1). Their
     techs take effect with phase 06. The game driver is protected (WF-04).
  10. **Meeting** (AG1.2). After every accepted action and every answered choice, every two
      tribes with a unit connected to each other's share their unlocked parts, repeated until
      nothing changes (a tribe that meets two others passes on what it received). Tribes that
      were connected already share again, which changes something only when a part was newly
      unlocked. Options: only units newly connected by the action (the same result in every
      scenario; more state to track).
  11. **Exhaustion counters** (W4). The counter lies on the hex, with the seat it belongs to,
      and a recovered hex carries a mark that is cleared when the turn ends; the tribe's supply is
      3 less its counters on the map. Any tribe's counter can be recovered (the scenarios).
      Exhausting a hex that already has a counter is refused with `cannot_exhaust`, whose row in
      `HARNESS.md` gains that case (a `HARNESS:` commit in item 2.2); recovering a hex with no
      counter is `invalid_choice`. Options: `invalid_choice` for both (a less exact reason).
  12. **Trade** (TR1.2, TR1.3, TR1.5). The two [Human] must be within distance 1 plus the trading
      tribe's trade range, which is 0 until techs raise it (06). Only the trading tribe needs
      trade unlocked. A trade gives the chosen Food or Action only; tech rewards and the
      Influence they cost (the step's `resources`) come with their techs in 06. The tribes traded
      with are forgotten at the end of the trading tribe's turn.
  13. **Bots with every part unlocked** (exit criterion). The simulator plays part of its matches
      from a start where every tribe has every part unlocked, through `createStateFromGiven`'s
      `unlocked`, and reports how many attacks, escapes and trades they made; a phase-end run
      fails when any of the three is 0. Options: a match setting in the engine (rules code for
      the simulator only).
- **Where:** phase 05 Progress items 1.1 to 7; `harness/HARNESS.md` (item 2.2), `src/rules/`,
  `src/shared/`, `src/server/`, `src/bots/`, `src/client/`, `tools/harness/`,
  `tools/simulator/`.

## Q61. Moving with every restriction (phase 05, item 1.1)

- **From:** the builder of phase 05 item 1.1 (2026-12-14).
- **Questions and solutions:**
  1. **Where the printed effect is kept.** Each hex's food or extra type is kept on the map's hex
     in the state (M4.3 needs it); its printed effect is fixed data, so the engine looks it up
     by the hex's number (`HEX_EFFECTS`) and the saved state does not repeat it. The view's
     face-up hexes carry both (Q60.2). Options: copy the effect into every saved hex (Q60.1's
     wording; 84 copies of fixed data in every save). Why: smaller saves, one source for the
     data; the view is the same either way.
  2. **A tapped unit cannot scout** (U3.2: "cannot move, act"). The same check as moving refuses
     a scout by a tapped unit with `unit_tapped`, right after `no_such_unit`. Options: only
     moving refused in this item. Why: scouting is an act and can move the unit; one check for
     every unit action, which later items extend (`unit_just_created`, Q60.3).
  3. **M4.3 reads the food or extra type** (M1.5). A hex is Mountain or Waterbody when its extra
     type is; Sea has Waterbody and Mountain Belt Mountain. M4.3 checks only the hex the unit
     stands on and the one it enters, so M4.5 holds: a unit may leave a hex it could not enter.
- **Where:** `src/rules/findActingUnit.ts`, `findEntryRejection.ts`, `hexEffectOf.ts`,
  `HEX_EFFECTS.ts`; phase 05 Progress item 1.1.

## Q62. Creating and training units (phase 05, item 1.2)

- **From:** the builder of phase 05 item 1.2 (2026-12-14).
- **Questions and solutions:**
  1. **Where the new [Human] may go** (U5.1: "next to either of them that the new unit could
     move onto"). The hex must be next to at least one parent, and the entry check (M4) must
     pass from at least one parent next to it; M4.3 reads the parent's hex as the hex moved
     from. Options: check from both parents, or from neither (only the entered hex). Why: the
     new unit "could move onto" the hex from that parent's place, the way U5.1 reads.
  2. **The unit limits when a tribe is already outside them** (U2.2, U2.3, TB3.4). Creating or
     training is `unit_limit` only when it makes a limit worse: more of a kind than its maximum,
     more [Warrior] than [Human], or more [Leader] than [Warrior], counted after the change
     against before it. A tribe left with more [Warrior] than [Human] by a loss can still train
     a [Warrior] into a [Leader] when that breaks nothing further. Options: refuse any create or
     train that leaves the tribe outside the limits. Why: U2.3 forbids creating or training
     "its way" past the limits; TB3.4 allows being outside them after a loss.
  3. **Training a [Leader], and a tapped unit.** A [Leader] has no stronger kind: training it is
     `no_such_unit` ("not of the kind the action needs"). Training does not look at tapping
     (U7.3 keeps a tapped unit tapped); a unit created this turn is `unit_just_created` (Q60.3),
     for training and as a parent of `create`.
  4. **The order of the checks.** Create: each parent (`no_such_unit` for none or not a
     [Human], `unit_just_created`), the parents neighbouring (`not_neighbouring`),
     `unit_limit`, the hex next to a parent (`not_neighbouring`), the entry check
     (`hex_face_down`, `cannot_enter`, `hex_occupied`), then Birth (`cannot_pay`). Train: the
     unit (`no_such_unit`, `unit_just_created`), a [Leader] (`no_such_unit`), `not_unlocked`,
     `unit_limit`, `cannot_pay`. Why: the unit first, then what is allowed, the cost last, as
     moving and scouting do (Q33.4).
  5. **The new mark in the state and the view.** Each unit carries `isNew`, set when created and
     cleared at its tribe's next morning; the view shows it to every player. Saved format and
     view are version 4, already raised in this phase (Q60.1); no further raise.
  6. **The game driver** (protected, WF-04): steps `create` (`parents`, `at`) and `train`
     (`at`) in `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts` and `GAME_DRIVER.ts`.
- **Where:** `src/rules/createHuman.ts`, `trainUnit.ts`, `findOwnUnit.ts`, `breaksUnitLimits.ts`,
  `unitLimitExcesses.ts`, `isUnlocked.ts`; `tools/harness/`; phase 05 Progress item 1.2.

## Q63. Foraging and the upgrade hexes (phase 05, item 2.1)

- **From:** the builder of phase 05 item 2.1 (2026-12-14).
- **Questions and solutions:**
  1. **The order of the forage checks.** The unit (`no_such_unit`, `unit_just_created`,
     `unit_tapped`), a [Warrior] (`no_such_unit`, U1.2), a hex that is never foraged
     (`cannot_forage`: forage type None, that is Mountain Belt and Sea; exhausted hexes join in
     item 2.2), the cost in full (`cannot_pay`), then the gains (`pool_full` when `make_room`
     names a resource the tribe does not hold). Why: the unit first, the cost last, as moving
     and training do (Q33.4, Q62.4).
  2. **Making room when foraging** (TB1.2). The `forage` intent carries an optional `makeRoom`,
     as `spend_experience` does; a resource gained while the pool is full gives up one of that
     resource, or is lost when none is named. A hex that gives 2 of a resource gives up one for
     each. Options: a `make_room` waiting choice after the forage (one more message for the
     player). Why: the player knows before foraging whether the pool is full.
  3. **The upgrade counts in the state and the view** (W3.2). Each tribe keeps `upgrades`
     (`Influence`, `Strength`, `Action`), shown to every player. The Action and Influence counts
     add their upgrades from the next morning (TB4.2, TB4.3); a Strength upgrade raises the
     board Strength at once and the Strength in effect from the next morning (Q54.6). A `given`
     tribe's `upgrades` do not change its given `strength`. The saved format and the view are
     version 4, already raised in this phase (Q60.1); no further raise.
  4. **The rising cost** (W3.3). An upgrade hex's cost rises by 3 for every upgrade of its kind
     the tribe holds; each upgrade hex has one cost, so the rise applies to it. A cost above the
     resource limit can never be held and is `cannot_pay` (W3.4).
  5. **The game driver** (protected, WF-04): step `forage` (`at`, `make_room`), and `given` and
     `then` tribes `upgrades` (`GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`,
     `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`,
     `tribesForThen.ts`). Its test `createHarnessSetup.test.ts` used `forage` as its example of
     a step no driver handles; it now uses `receive_spirit_guidance`, with the same assertion.
- **Where:** `src/rules/forageHex.ts`, `forageHexForTribe.ts`, `forageEffectOf.ts`,
  `gainFood.ts`, `gainHealth.ts`, `isConnectedToLeader.ts`, `tapUnit.ts`; `tools/harness/`;
  phase 05 Progress item 2.1.

## Q64. Exhausting and recovering hexes (phase 05, item 2.2)

- **From:** the builder of phase 05 item 2.2 (2026-12-14).
- **Questions and solutions:**
  1. **The order of the exhaust checks.** Hex exhaustion unlocked (`not_unlocked`), the hex on
     the map (`cannot_exhaust` for a place that is not), face up (`hex_face_down`), connected to
     one of the tribe's units (`not_neighbouring`), no counter on it yet (`cannot_exhaust`,
     Q60.11), a counter left in the supply (`limit_reached`), then the cost (`cannot_pay`). Why:
     what the tribe may do first, the cost last, as the other actions do (Q33.4, Q62.4).
  2. **The order of the recover checks.** Hex recovery unlocked (`not_unlocked`), connected to
     one of the tribe's units (`not_neighbouring`), a counter on the hex (`invalid_choice`,
     Q60.11), then the cost (`cannot_pay`).
  3. **Any unit connects** (W4.1, W4.4). A tapped unit, or one created this turn, still connects
     a hex to its tribe: exhausting and recovering are the tribe's actions, not the unit's, so
     they do not tap a unit. Options: only untapped units (no rule asks for it).
  4. **Where the counters show** (V1.2). Each face-up hex in the state and the view carries
     `exhaustedBy` (a seat or none) and `isRecovered`; the supply is not stored, it is 3 less the
     tribe's counters on the map. The saved format and the view are version 4, already raised
     in this phase (Q60.1); no further raise. A recovered hex is also refused for foraging
     (`cannot_forage`) until the turn ends, when every recovered mark is cleared.
  5. **The game driver** (protected, WF-04): steps `exhaust` and `recover` (`at`), and `given`
     and `then` hexes `exhausted_by` and `recovered` (`GAME_STEP_SCHEMA.ts`,
     `clientMessageForStep.ts`, `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`,
     `startGameSession.ts`, `viewsForThen.ts`). `clientMessageForStep.ts` sends the steps that
     carry only `at` through one branch, so its function stays within the complexity limit.
- **Where:** `src/rules/exhaustHex.ts`, `recoverHex.ts`, `exhaustionCountersOnMap.ts`,
  `isConnectedToUnit.ts`, `forageHexForTribe.ts`, `continueEndOfTurn.ts`;
  `src/shared/isAtOnlyIntent.ts`; `tools/harness/`; phase 05 Progress item 2.2.

## Q65. Hunting (phase 05, item 3.1)

- **From:** the builder of phase 05 item 3.1 (2026-12-14).
- **Questions and solutions:**
  1. **The order of the hunt checks.** The unit (`no_such_unit`, `unit_just_created`,
     `unit_tapped`), a food hex (`not_a_food_hex`), a [Human] from age 2 (`cannot_hunt`), then
     the cost (`cannot_pay`). Why: the unit first and the cost last, as the other unit actions do
     (Q62.4, Q63.1).
  2. **A food hex** (C5.1) is a hex whose forage type is Food; an exhausted or recovered food hex
     can be hunted on (W4.2). Food above the Food limit is lost (TB2.1), as in foraging.
  3. **The age from `given` `complete`** (Q60.9). The game driver reads `complete` into the
     given tribe, and the tribe's age is set to the highest age among those cards (0 with none);
     an unknown card number stops the scenario. The complete card numbers themselves are not
     kept in the state yet: nothing in this phase reads them, and keeping them (with their techs
     in effect) belongs to completing cards in phase 06. No change to the saved format or the
     view (the age is already in both). Options: keep `complete` in the state and the view now.
  4. **The game driver** (protected, WF-04): the step `hunt` (`at`, sent through the steps that
     carry only `at`) and `given` tribes `complete` (`GAME_STEP_SCHEMA.ts`, `GAME_DRIVER.ts`,
     `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`).
- **Where:** `src/rules/huntOnHex.ts`, `ageOfCompleteCards.ts`, `tribeFromGiven.ts`,
  `apply.ts`; `src/shared/AT_ONLY_INTENT_TYPES.ts`; `src/client/pendingIntentText.ts`;
  `tools/harness/`; phase 05 Progress item 3.1.

## Q66. Strength and attacking (phase 05, item 3.2)

- **From:** the builder of phase 05 item 3.2 (2026-12-14).
- **Questions and solutions:**
  1. **The order of the attack checks.** The unit (`no_such_unit`, `unit_just_created`,
     `unit_tapped`), a [Human] (`no_such_unit`), a neighbouring hex (`not_neighbouring`), a unit
     of another tribe on it (`no_enemy_there`), a hex the attacker could move onto apart from
     that unit (`cannot_enter`), a move left (`no_move_left`), a higher Strength
     (`strength_too_low`), then the cost (`cannot_pay`). Why: the unit first and the cost last,
     with the move checks in the order moving uses (Q33.4, Q62.4).
  2. **Strength in combat** (C1.1, C1.2). Each unit's Strength is its tribe's Strength in effect
     (Q54.6), halved and rounded down for a [Human], then +1 when it is connected to its tribe's
     [Leader] where it stands (the attacker on the hex it attacks from), and +1 for the attacked
     unit only on a hex of its tribe's home terrain (M5.3: "when it is attacked"). Settlement and
     tech bonuses come in 07 and 06.
  3. **Making room in the attack's forage** (W1.4, TB1.2). The `attack` intent carries an
     optional `makeRoom`, as `forage` does (Q63.2). A forage that is `cannot_forage` or
     `cannot_pay` is left out and the attack goes on (W1.4); a `makeRoom` naming a resource the
     full pool does not hold refuses the whole attack with `pool_full`. Options: no `makeRoom`
     (a resource gained into a full pool would always be lost).
  4. **Health 0 from an attack** (C2.5, Q60.7). Health becomes 6 at once; the `lose_unit` choice
     waits after the attack for the attacked player when the tribe still has more than one unit
     after its escape (a unit lost by C3.4 is already gone). `apply` takes actions only from the
     seat a waiting choice belongs to while it waits, so the attacked player answers during the
     attacker's turn and the attacker's actions are `not_your_turn` (Q60.8); built here because
     the `lose_unit` after an attack needs it. Known gap for item 3.3: when the attacker's own
     forage of the attacked hex also brings its Health to 0 with a choice due, only the
     attacker's choice waits, since the state holds one waiting choice.
  5. **The escape until item 3.3.** The unit escapes along the straight line away when it is
     free, and is lost with +6 Health (within the limit) when no line or path is free (C3.4).
     When the line away is blocked and another option is free, the unit escapes along the first
     free one (another line, else a path) until item 3.3 replaces this with the `escape` choice.
     `freeEscapePaths` already gives the options 3.3 checks a choice against.
  6. **The game driver** (protected, WF-04): the step `attack` (`from`, `to`, `make_room`) and
     `given` tribes `home_terrain` (`GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`,
     `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`).
- **Where:** `src/rules/attackUnit.ts`, `resolveAttack.ts`, `combatStrengthOf.ts`,
  `escapeAttackedUnit.ts`, `freeEscapePaths.ts`, `apply.ts`; `src/shared/AttackIntent.ts`;
  `tools/harness/`; phase 05 Progress item 3.2.

## Q67. The escape choice (phase 05, item 3.3)

- **From:** the builder of phase 05 item 3.3 (2026-12-14).
- **Questions and solutions:**
  1. **What the escape choice holds.** The `escape` waiting choice (state and view) names the
     attacked player (`by`), the attacked unit's hex (`at`) and the escapes it may choose
     (`paths`: the free straight lines other than back, else the free paths of 2 steps, Q60.6),
     so the screen and the bots offer exactly those without working out any rule (FE-02,
     AR-05). The rest of the attack (the attack itself, the attacked seat, whether a
     `lose_unit` is due) waits in the state (`attackAwaitingEscape`), outside the view, so the
     attacker's `makeRoom` stays its own. Options: the whole attack in the choice and the view.
     The saved state and the view change shape; both stay at version 4, raised once in this
     phase and not yet live (Q60.1).
  2. **What happens before the choice** (Q60.7). The attack's cost is paid and the attacked tribe
     loses Health before the choice waits; the attacker's move, forage, tapping and experience
     wait for the answer. The attacker's forage is checked when the attack is made, so a
     `makeRoom` the full pool does not hold still refuses the attack (`pool_full`, Q66.3) rather
     than failing after the escape. While the choice waits the attacker's unit stays on its own
     hex and the attacked unit on its hex.
  3. **Two `lose_unit` choices due from one attack** (Q66.4's gap). The state keeps the choices
     due after the waiting one in `queuedChoices` (saved, not in the view). After an attack, the
     attacked player's `lose_unit` (C2.5) waits first, then the attacker's own when its forage of
     the attacked hex took its Health to 0; each accepted answer brings the next. Options: the
     view shows every due choice at once.
  4. **The `escape` intent.** `path` is a list of 1 to 6 hexes in order (the schema); any path
     that is not one of the offered escapes, a longer one included, is `invalid_choice`. Techs
     (C3.6, phase 06) add longer offers.
  5. **The client and the bots ahead of items 6.2 and 7.** Because every switch over the waiting
     choices is exhaustive, the placeholder screen already offers each offered escape as a
     button and the notice names the choosing player, and a bot answers with one of the offered
     escapes at random. Item 6.2 tests the screen; item 7 has the bots reach it.
  6. **The game driver** (protected, WF-04): the step `escape` (`path`) in
     `GAME_STEP_SCHEMA.ts`, `GAME_DRIVER.ts` and `clientMessageForStep.ts`, which sends the
     choice steps (`make_room`, `escape`) through one branch to stay within the complexity limit.
- **Where:** `src/rules/resolveAttack.ts`, `escapeAttackedUnit.ts`, `finishAttack.ts`,
  `answerEscape.ts`, `apply.ts`, `GameState.ts`; `src/shared/EscapeChoice.ts`,
  `EscapeIntent.ts`, `WAITING_CHOICE_SCHEMA.ts`; `src/server/SAVED_ROOM_STATE_SCHEMA.ts`;
  `tools/harness/`; phase 05 Progress item 3.3.

## Q68. Trade (phase 05, item 4)

- **From:** the builder of phase 05 item 4 (2026-12-14).
- **Questions and solutions:**
  1. **A trade with no other tribe.** A `with` that names the trading tribe's own seat or a seat
     with no tribe in the match is `invalid_choice` (TR1.2 needs "another tribe"). Options:
     `out_of_trade_range`. Why: the seat is not one of the allowed options, which is what
     `invalid_choice` says.
  2. **The order of the checks.** `not_unlocked`, then `invalid_choice`, then `limit_reached`
     (already traded with that tribe this turn), then `out_of_trade_range`, then `cannot_pay`.
     Options: the cost first. Why: the rejection names the rule the player broke before the
     cost, as for the other actions.
  3. **Distance for trade range** (TR1.2, TR1.3). Two [Human] are in range when their hex
     distance is at most 1 plus the trade range (0 until 06, Q60.12), counted over any hexes,
     as "connected" is (M2.3). Food gained above the Food limit is lost (TB2.1), and the Action
     is still paid.
  4. **The tribes traded with in the state and the view.** Each tribe carries `tradedWith` (the
     seats, in order), saved and shown to every player, since a trade is public. The saved state
     and the view change shape; both stay at version 4, raised once in this phase and not yet
     live (Q60.1).
  5. **The game driver** (protected, WF-04): the step `trade` (`with`, `gain`) in
     `GAME_STEP_SCHEMA.ts`, `GAME_DRIVER.ts` and `clientMessageForStep.ts`, and `given`/`then`
     tribes `traded_with` (`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`,
     `tribesForThen.ts`). The step's `resources` waits for the trade techs in 06.
     `clientMessageForStep.ts` sends the steps that carry no field (`influence_to_craft`,
     `clear_marks`, `end_turn`) through one branch, to stay within the complexity limit.
  6. **Tapped [Human] still trade** (TR1.2 against U3.2; phase 05 review R3, 2026-12-14). Every
     [Human] counts for trade range, tapped or created this turn, on both sides. Options: only
     the trading tribe's untapped [Human] count (U3.2's "cannot act"). Why: a trade is the
     tribe's action, not a unit's: it names no unit, taps none, costs the tribe's Action, and
     TR1.2 asks only where the [Human] stand, as exhausting and recovering (Q64.3) and a
     parent of `create` (Q62.3) look at where units stand, not whether they are tapped; the
     other tribe's [Human] do nothing (TR1.6). No spec change: TR1.2 and A1.4 already ask for
     no untapped unit. Pinned by a unit test in `src/rules/tradeWithTribe.test.ts`.
- **Where:** `src/rules/tradeWithTribe.ts`, `continueEndOfTurn.ts`; `src/shared/TradeIntent.ts`,
  `TRADE_INTENT_ENTRIES.ts`, `TribeView.ts`, `TRIBE_VIEW_ENTRIES.ts`; `tools/harness/`; phase 05
  Progress item 4.

## Q69. The unit actions on the placeholder screen (phase 05, item 6.1)

- **From:** the builder of phase 05 item 6.1, reading UI2.5, UI2.7 and the item (2026-12-14).
- **Questions and solutions:**
  1. **What the controls offer.** The client decides nothing (FE-02), so a selected unit offers
     Forage the land, Hunt on this hex and Train the unit whatever its kind, and the server
     refuses the rest with its reason. Attack lists the neighbouring hexes with another tribe's
     unit; Create a Human lists the player's units next to the selected one as the second
     parent, then the face-up hexes next to either parent; Trade lists every other tribe, for
     Food or for Action, while any unit is selected (a trade names no unit). Options: filter by
     unit kind (a rule in the client), or offer trade on the board. Why: what the view shows
     (places, neighbours, tribes) narrows the lists; rules stay on the server.
  2. **The selected hex** is the selected unit's hex, as before: the placeholder selects only the
     player's own units, and its panel shows the food or extra type, the forage type and the
     printed effect, gains with + and costs with -, in the order of `HEX_EFFECT_NAMES`.
     Selecting any hex waits for the design (08). Options: select every hex now (a change to how
     the map's clicks move units).
  3. **Making room.** A "Give up when foraging fills the pool" choice beside the unit actions
     goes with Forage the land and Attack as their `makeRoom` (Q63.2, Q66.3), like the board's
     choice for experience. Options: no `makeRoom` from the screen (a full pool then refuses the
     forage).
  4. **Shown on the board and the lists.** Units read "tapped" and "new"; each tribe's board
     gains the row "Hex upgrades" (the upgrades above 0, or None).
- **Where:** `src/client/UnitActions.tsx`, `AttackChoices.tsx`, `CreateChoices.tsx`,
  `TradeChoices.tsx`, `SelectedHexPanel.tsx`, `tribeBoardRows.ts`, `unitText.ts`; phase 05
  Progress item 6.1.

## Q70. Exhaustion, the escape choice and the browser tests (phase 05, item 6.2)

- **From:** the builder of phase 05 item 6.2, reading W4.1, W4.4, UI2.5, C3.2, C3.3 and the
  item (2026-12-14).
- **Questions and solutions:**
  1. **Which hexes exhaust and recover offer.** The selected unit's own hex and its face-up
     neighbours (M2.3's "connected"): Exhaust lists those without a counter, Recover those with
     one, whoever owns it (W4.4). The server refuses the rest (locked part, no counter left,
     settlement, cost). Options: offer every connected hex in both lists (refusals the view
     already predicts). Why: the view shows the counters, so the lists stay short; rules stay
     on the server (FE-02, as Q69.1).
  2. **How a counter and the recovered mark show.** The selected hex panel gains the row
     "Exhaustion": "<player>'s counter", "Recovered this turn" or "None"; the map draws a small
     disc in the counter owner's colour on the hex. A tribe's supply was already on its board.
     Options: a mark on the map only (not readable by tests or screen readers).
  3. **What the browser tests reach.** A live match reaches foraging, so `e2e/unitActions.spec.ts`
     forages with a unit whose start hex costs only Health (a new tribe holds nothing else the
     printed costs ask for); when none of the four start hexes qualifies, it checks the
     `cannot_pay` refusal instead. Creating a [Human] needs two [Human]s next to each other and
     2 Birth, which a live match reaches only after many random turns (the start hexes are 7
     apart), and the escape needs a [Warrior], locked in live matches: both are tested with the
     fake host (`GameScreenUnitActions.test.tsx`, `GameScreenChoices.test.tsx`), not in the
     browser. Options: a test-only way to start a match from a given state (a new server route,
     larger than this item).
- **Where:** `src/client/ExhaustionChoices.tsx`, `SelectedHexPanel.tsx`,
  `map/ExhaustionCounterMarker.tsx`, `e2e/unitActions.spec.ts`; phase 05 Progress item 6.2.

## Q71. Bots, the simulator and the invariants (phase 05, item 7)

- **From:** the builder of phase 05 item 7, reading Q60.13, W4.1, U2.2, C1, C3, TR1 and the
  item (2026-12-14).
- **Questions and solutions:**
  1. **What the matches with every part unlocked start with.** Every other simulated match
     starts, through `createStateFromGiven` and the first morning, with every part unlocked and
     each tribe stocked: its first start unit a [Warrior], a Strength upgrade (Strength 1), an
     Action upgrade, and 2 Opportunity, 2 Skill and 2 Morale in its pool. The replay check
     replays from the same start. Options: only every part unlocked (Q60.13 as written). Why:
     with only the parts unlocked, training a [Warrior] and raising Strength take most of a
     match, and the bots made no attacks; stocked, the normal run's 15 such matches make about
     20 attacks. Simulator only (`tools/simulator/STOCKED_TRIBE.ts`); nothing in the engine.
  2. **What counts as an escape.** The simulator counts accepted `attack` and `trade` actions,
     and an escape for every accepted attack after which the attacked tribe still has as many
     units (it escaped along the free line or waits to choose its path, C3.2, C3.3). The counts
     are in the harness report; a phase-end run reports a problem when any of the three is 0.
     Options: count only answered escape choices (rarer; a free line away needs no choice).
  3. **The exhaustion supply is kept in step** (W4.1, a bug found by
     `exhaustion-counters-conserved`). Q64.4 said the supply is not stored, but the tribe kept
     `exhaustionCounters` from its start, and the board always showed 3. Exhausting now takes a
     counter from the tribe's supply, recovering gives it back to the counter's owner, and a
     `given` map sets each supply to 3 less the tribe's counters on it. The saved format and the
     view keep their shape (version 4). Covered by a unit test and the invariant; no scenario,
     since the game driver has no `then` field for the supply. Options: drop the stored field
     and compute it for the view (a change to the saved format).
  4. **Who acts in the simulator.** The seat a waiting choice belongs to, else the seat whose
     turn it is, so an attacked player answers its escape or `lose_unit` in another's turn.
  5. **Hostile escape steps** (MP-10). `escape_by_other_seat` sends the first offered path from
     another seat (`not_your_turn`); `escape_off_path` sends the attacked hex itself as the path
     (`invalid_choice`). With no escape choice waiting both are refused as well.
  6. **What the invariant checks read.** `unit-limits` checks the counts of
     `harness/invariants.yaml` (3 [Human], 2 [Warrior], 1 [Leader]), not the order of U2.2,
     which a loss may break (TB3.4, Q62.2). `units-on-face-up-hexes` allows Sea once the tribe
     has unlocked crossing the sea, as the invariant says.
  7. **How the bots play** (from the `PlayerView` only). They answer their choices, then pick
     among weighted groups: Food first when short (hunting, Food hexes), attacks on a weaker
     neighbouring unit (Strength as C1 counts it, without home terrain), trades with a tribe
     whose [Human] stands next to theirs, foraging what they can pay (keeping 4 Health, giving
     up their most held resource), [Warrior]s and [Leader]s moving toward other tribes' units,
     scouting, wandering, training, creating, exhausting and recovering. They end the turn
     early one time in ten. `HARD_TO_CROSS_EXTRAS` and `heldAmountOf` moved to `src/shared/` so
     the bots reuse them.
- **Where:** `src/bots/`, `src/shared/HARD_TO_CROSS_EXTRAS.ts`, `src/shared/heldAmountOf.ts`,
  `src/rules/exhaustHex.ts`, `recoverHex.ts`, `createStateFromGiven.ts`, `tools/simulator/`;
  phase 05 Progress item 7.

## Q72. Rejection texts for the reasons phase 05 widened (phase 05, review R2)

- **From:** fixer B of phase 05, reading the review's R2 (2026-12-14).
- **Questions and solutions:**
  1. **Texts that name every case.** Phase 05 gave three reason codes new cases, and their texts
     in `REASON_TEXTS` now name them, as `cannot_enter` and `limit_reached` were widened:
     `no_such_unit` says "None of your units of the kind that action needs stands there."
     (a unit of the wrong kind, Q62.3, Q62.4, Q63.1, Q66.1); `not_neighbouring` names moving,
     scouting, attacking, the parents and hex of a new [Human], and the hex connected for
     exhausting or recovering (Q62.4, Q64.1, Q64.2); `invalid_choice` names a waiting choice to
     answer first, scouting, an escape off the offered paths, recovering a hex without a
     counter and a trade with no other tribe (Q64.2, Q67.4, Q68.1). This replaces Q57.4's "keeps
     its scouting text". Options: a separate reason code per case (a protocol change).
- **Where:** `src/client/REASON_TEXTS.ts`, `src/client/GameScreenUnitActions.test.tsx`; phase 05
  Progress, Finish, R2.

## Q73. The `limit_reached` row covers exhaustion counters (phase 05, review R6)

- **From:** fixer C of phase 05, reading the review's R6 (2026-12-14).
- **Questions and solutions:**
  1. **The reason for no counter left.** Exhausting a hex when the tribe has no exhaustion
     counter left in its supply is refused with `limit_reached` (Q64.1), but the code's row in
     `harness/HARNESS.md` named only abilities, traditions, spirit guidance, domestication and
     trade. The row now also names a tribe with no exhaustion counter left (W4.1), in its own
     `HARNESS:` commit (WF-05). No change to the code, the scenarios or the protocol. Options: a
     new reason code (a protocol change for one case).
- **Where:** `harness/HARNESS.md` (Reason codes); phase 05 Progress, Finish, R6.

## Q74. Settled at the start of phase 06

- **From:** the starter of phase 06, reading the phase file, its scenarios (`discovery.yaml`,
  `techs.yaml`, `ages.yaml`), the rules it covers and the 152 cards of
  `harness/spec/data/cards.yaml` (2026-12-15).
- **Questions and solutions:**
  1. **The saved format and the view change.** The state gains what cards, techs and ages need
     (each held card's mastered techs and chosen options, the tribe's mastered ages, the
     abilities used this turn, the purchases made, Gathering's choice, the past-tense moves and
     hunts of the turn, whether the tribe drew a card this turn), and the view shows what the
     player may see of them, so `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise once in this
     phase, to 5, in the first item that changes a shape (AR-09, AR-10). Rooms saved by phase 05
     on the live site close themselves on load. **Hard to undo:** a change to the saved format.
     Options: a migration of phase 05 saves (AR-09 needs none before version 1; the only live
     rooms are test matches). Why: as Q54.1 and Q60.1.
  2. **How many techs a discovery names** (D5.2). A `discover` names exactly 2 techs when the
     player's held cards have 2 or more techs left to discover, and exactly 1 when they have 1.
     Any other number, or the same tech twice, is `invalid_choice`; a tech not on a held card, or
     already discovered, is `tech_not_held`. A "Choose one:" tech needs its option in `choices`,
     one of the options printed (`invalid_choice` otherwise, the scenario). Options: allow 1
     tech when 2 are left (D5.2 says 2). Why: D5.2's "or the only one left" is the only
     exception it names.
  3. **Mastering a card** (D6.1, A2). A card with no "Master:" tech can be mastered only once
     all 3 of its techs are discovered; before that, and for a card with a "Master:" tech, it is
     `nothing_to_master`. Options: master the card at any time. Why: whether a card has a
     "Master:" tech is known only once its "Choose one:" techs are chosen (D6.3), at discovery.
  4. **Mastering a tech on a complete card** (A2.3, D6.2). A card completes once each of its
     techs is in effect, so a tech "can be mastered twice" or with "Master again:" completes its
     card at its first mastering; its second mastering is still allowed after that, from the
     complete card, which stays the player's. A tech whose chosen option is not a "Master:" one,
     a tech not discovered, and a third mastering are `nothing_to_master`. Options: the card
     waits for both masterings (A2.3 does not say the second is needed to be in effect).
  5. **Mastering an age** (AG1.2, AG1.3). `master` with `age` takes an age from 1 to the tribe's
     age that it has not mastered; age 0 unlocks nothing, so it and an age not reached are
     `nothing_to_master` (the scenario).
  6. **Gathering** (D7.26). A tech another player has is one of theirs that is in effect and
     whose effect (or chosen option) reads exactly "<food type> +1 Food" for one of the 7 food
     types of M1.4; the player must not already have that effect. When another player has one
     at the discovery, the choice is made then, in `choices`, and leaving it out is
     `invalid_choice`; when none has, the discovery needs no choice and the choice is made later
     once with `choose_later`, at no cost: before any other player has one, or with a tech that
     does not qualify, it is `invalid_choice`, and a second time `limit_reached`. Options: the
     later choice also when one was offered at discovery (D7.26 gives the later choice only when
     none was there).
  7. **Drawing a card** (D7.27). Drawing from an empty deck in play is `card_not_available`; it
     never brings the next age's deck into play (D2.3 does that only for a card taken from the
     row). The draw counts as receiving a card (D2.5). After a draw, `trade` is `limit_reached`
     for the rest of the turn, and a tribe that has traded this turn gets `limit_reached` for
     the draw (the scenarios).
  8. **Brackets** (D7.6). The first tech in effect with a text before the brackets gives that
     effect; every further one with exactly the same text gives the bracket effect instead. So
     the first boat tech (Raft, Logboat, Hide Boat) gives M4.4 and each further one +1 Food on
     Waterbody hexes.
  9. **Readings of effects the D7 rules do not spell out.** "Opportunity +1" in "Choose one: hex
     exhaustion costs 0 Opportunity or Opportunity +1" is "Opportunity +1 Opportunity" (D7.1);
     "hex exhaustion costs 0 Opportunity" makes the whole Opportunity cost of exhausting 0, the
     counters' part included (W4); "hex recovery costs 0 Culture" removes recovery's Culture
     cost; "Increase Food limit by 3" raises the Food limit by 3 (as D7.12, TB2.1); "Trade range
     +N" adds N to the trade range (TR1.3); "[Leader] second move is free" makes the [Leader]'s
     second move of the turn cost no Action (as D7.23); "Attack +X" gives X more on every attack
     (D7.1), an Action spendable at once (D7.29); "Attacked enemy loses 1 Health more" adds 1 to
     C2.5's Health loss; "Earn 1 extra experience from attack" adds 1 experience for every
     attack; "When attacked the attacker receives -1 Health" takes 1 Health from the attacking
     tribe at once (D7.11; TB3.3 at 0); "Every mastering +1 Morale" gives 1 Morale on every
     mastering of a tech, card or age (A2); "Waterbody food hexes" are Waterbody hexes whose
     forage type is Food. The builder of item 3.1 writes these readings into the spec as one new
     rule, D7.32, before building them, in a `HARNESS:` commit, with a scenario in `techs.yaml`
     for each reading as the item that builds it reaches it (WF-03, WF-05). Options: leave them
     as readings in the code (WF-03 asks for the spec first).
  10. **Escape techs** (C3.6). With a tech that lets the owner choose the direction (Planning)
      or move an extra hex (Watch Tower), the escape always waits for the owner's `escape`
      step, even when the straight line is free (the scenarios). With an extra-hex tech, a line
      or a path may be 2 or 3 hexes, each a hex the unit could move onto; longer is
      `invalid_choice`. Watch Tower's +1 Opportunity comes with every escape of the tribe's
      units.
  11. **Effects whose parts come in 07.** The texts that name settlements, villages, cities,
      home terrain, domestication, "Every build" and "Every train" (D7.8, D7.17, D7.25,
      D7.28 to D7.30, and the "connected to your home terrain", "once you have village/city"
      and "Domestication range" texts) are read into known effects now and do nothing until 07
      builds their parts. The exit criterion's test names them. The cards hold 212 different
      tech texts, not 219: the exit criterion's count is corrected in the phase file. Options:
      leave those texts unread until 07 (the test would then have to list them as unknown).
  12. **Bots through the ages** (exit criterion of item 5). The simulator reports the cards
      taken, techs discovered, cards completed and ages mastered over its matches, and the
      highest age reached; a phase-end run fails when any of the four counts is 0. Options: no
      new counts (the phase's goal could then fail unseen).
- **Where:** phase 06 Progress items 1.1 to 5; `harness/spec/discovery.md` (D7.32, item 3.1),
  `harness/HARNESS.md`, `src/rules/`, `src/shared/`, `src/server/`, `src/bots/`, `src/client/`,
  `tools/harness/`, `tools/simulator/`.

## Q75. Taking, holding and stealing cards (phase 06, item 1.1)

- **From:** the builder of phase 06 item 1.1, reading D1 to D4, D2.5, A1.4, T5.9, Q74 and the
  item's 15 scenarios (2026-12-15).
- **Questions and solutions:**
  1. **The order of the refusals.** `take_card` checks the card row (`card_not_available`), the
     holding places (`holding_places_full`), then the Influence (`cannot_pay`); `steal_card`
     checks that another tribe holds the card with no tech discovered (`card_not_available`,
     also for a card of the player's own or one no tribe holds), then the holding places, then
     the cost of 3 plus the owner's `unspentInfluence`. Options: the cost first (no scenario
     tells them apart).
  2. **The age 6 deck running out** (D2.3, D2.4). With no next age's deck, taking a card from
     the row of an empty age 6 deck leaves the other cards in the row and refills nothing; the
     game's end is 07's (D2.4). Options: discard the row (D2.3 names a next deck that does not
     exist). Pinned by a unit test.
  3. **Techs in effect, for now.** Until item 3.1's reader, a tech is in effect when it is
     discovered on a held card and its effect does not start with "Master:"
     (`techEffectsInEffectOf`); item 2 adds mastered techs and complete cards, item 3.1 the
     chosen options. Holding places (D3.1) and the bonus "When you receive a discovery card"
     (D2.5) read it. The bonus is a gain like a hex's (`gainHexEffect`, taken out of
     `forageHexForTribe`), so a full pool works as elsewhere: `take_card` and `steal_card` take
     `makeRoom` (HARNESS.md: every game step may carry `make_room`), and without it the gain
     is lost (TB1.2).
  4. **The view and the save** (Q74.1). Each tribe in the view carries `holdingPlaces`,
     computed, not saved; `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise to 5 here.
  5. **The game driver** (protected, WF-04): `given` `decks` (per age, top first, each card of
     that age), `cards_taken` and tribe `unspent_influence`; a held card's `discovered` may be
     left out (none); the steps `take_card` and `steal_card` (`card`, `make_room`); `then`
     `card_row`, `discards` and tribe `holding_places`. Files: `GAME_DRIVER.ts`,
     `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`, `GAME_STEP_SCHEMA.ts`,
     `clientMessageForStep.ts`, `startGameSession.ts`, `tribesForThen.ts`.
- **Where:** `src/rules/takeCard.ts`, `stealCard.ts`, `cardRowAfterTaking.ts`,
  `holdingPlacesOf.ts`, `receiveDiscoveryCard.ts`, `techEffectsInEffectOf.ts`,
  `cardsFromGiven.ts`; `src/shared/` (the intents, `REASON_CODES`, `TribeView`); `tools/harness/`.

## Q76. Discovering techs (phase 06, item 1.2)

- **From:** the builder of phase 06 item 1.2, reading D5.2, D5.3, D5.5, D6.1, D6.3, D7.5, AG1.2,
  Q74.2 and the item's 11 scenarios (2026-12-15).
- **Questions and solutions:**
  1. **The order of the refusals.** `discover` checks that each tech named is still to discover
     on a held card (`tech_not_held`), then the count (2 different techs, or the only one left)
     and the choices (`invalid_choice`), then the cost of 1 Idea and 1 Action (`cannot_pay`).
     Options: the cost first (the scenarios give the player the Idea in every refusal but the
     cost's own). Pinned by the scenarios and unit tests.
  2. **The choices.** A "Choose one:" tech (also "Master: choose one:") needs exactly one of the
     two options printed after "choose one:", split at " or ", written as printed ("Culture +1
     Culture"; "master: increase Action count by 1" for the "Birth +1 Food or master: …" tech).
     A choice for a tech that offers none, or for a tech not discovered in the step, is
     `invalid_choice`. Gathering is not a "Choose one:" tech, so until item 3.2 a choice for it is
     `invalid_choice`. Options: ignore extra choices (a client error would go unnoticed).
  3. **Unlocking by tech** (AG1.2). Each discovered tech's `unlocks` is added to the tribe's
     `unlocked` at once, after the parts it already has and only once; the next accepted action
     shares it with the tribes met (phase 05's meeting step, already run after every action).
  4. **The held card and the view.** A held card keeps `discovered` (in the order discovered),
     `mastered` (empty until item 2) and `chosen` (tech name to the option, as HARNESS.md's
     `cards`); each tribe in the view and the save also keeps `complete`, the card numbers of its
     complete cards (given `complete` now kept, not only its age), so item 2 can complete cards
     and `then` `complete` can be checked. Both are new shapes within version 5 (Q74.1, raised
     in item 1.1 and not yet deployed).
  5. **The game driver** (protected, WF-04): the step `discover` (`techs`, `choices`), a held
     card's `mastered` and `chosen` in `given` (both may be left out), and `then` tribe
     `complete`. Files: `GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`,
     `GIVEN_MATCH_SCHEMA.ts`, `tribesForThen.ts`.
- **Where:** `src/rules/discoverTechs.ts`, `choiceOptionsOf.ts`, `cardTechsOf.ts`;
  `src/shared/` (`DiscoverIntent`, `HeldCard`, `TribeView`, `REASON_CODES`); `tools/harness/`.

## Q77. Mastering, completing cards and ages (phase 06, item 2)

- **From:** the builder of phase 06 item 2, reading A2.1 to A2.3, D3.3, D6.1 to D6.3, AG1.1 to
  AG1.4, Q74.3 to Q74.5 and the item's scenarios (2026-12-15).
- **Questions and solutions:**
  1. **The `master` intent.** It carries one `target`: `{ kind: "tech", tech }`,
     `{ kind: "card", card }` or `{ kind: "age", age }`, so a mastering names exactly one thing
     (TS-07). The game driver turns the step's `tech`, `card` or `age` into it. Options: three
     optional fields side by side (a message with none or two would need its own refusal).
  2. **The order and reach of the refusals.** `master` checks first that the target can be
     mastered (`nothing_to_master`), then the cost of 1 Action and 1 Production (`cannot_pay`).
     A tech not discovered, or on no card of the tribe's, a card the tribe does not hold and age
     0 are `nothing_to_master` (HARNESS.md: "needs no mastering"). Options: `tech_not_held` or
     `card_not_available` for those (they are about holding, not mastering).
  3. **Complete cards keep their techs.** A tribe's `complete`, in the save and the view, is
     the list of its complete cards with their `discovered`, `mastered` and `chosen`, not only
     their numbers, so their techs stay in effect (D6.2) and a tech that can be mastered twice
     can be mastered again from its complete card (Q74.4). A `given` `complete` card number
     becomes a card with all 3 techs discovered and each "Master:" tech mastered once, with no
     choice made; `then` `complete` compares the numbers. The tribe also keeps `masteredAges`.
     Both are new shapes within version 5 (Q74.1, not yet deployed). Options: keep the numbers
     and lose the masterings and choices of complete cards.
  4. **The age and the upkeep level.** Completing a card sets the tribe's age to the higher of
     its age and the highest age among its complete cards (AG1.1); the upkeep level is lowered
     by the tribe's age, counted from age 0 (AG1.4), within TB7.1's bounds. A card completes at
     once when its last "Master:" tech is mastered or, with D6.3's choice, when the non-Master
     option is chosen at discovery.
  5. **Effects in effect.** Until item 3.1 reads the effects, the techs in effect are the
     discovered non-"Master:" techs of held and complete cards plus, for each mastering of a
     "Master:" tech, its effect after "Master:".
  6. **HARNESS.md's `card` in `mastered`.** A card's own mastering completes it at once, so a
     held card never keeps `card` in `mastered`; the game driver does not read it. Options:
     keep a card-mastered mark (it would never be seen on a held card).
  7. **The game driver** (protected, WF-04): the step `master` (`tech`, `card`, `age`), tribe
     `mastered_ages` in `given` and `then`, and `then` `complete` as card numbers. Files:
     `GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`,
     `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`, `tribesForThen.ts`.
- **Where:** `src/rules/masterTarget.ts`, `completeCard.ts`, `completeFinishedCards.ts`,
  `isCardComplete.ts`, `masteringsOf.ts`, `AGE_UNLOCKS.ts`, `upkeepLevelOf.ts`,
  `techEffectsInEffectOf.ts`, `tribeFromGiven.ts`; `src/shared/` (`MasterIntent`,
  `MasterTarget`, `TribeView`, `REASON_CODES`); `tools/harness/`; `tools/simulator/intentStep.ts`.

## Q78. Reading the tech effects (phase 06, item 3.1)

- **From:** the builder of phase 06 item 3.1, reading D5.5, D7.1 to D7.21, A2.3, Q74.8, Q74.9,
  Q74.11 and the item's scenarios (2026-12-15).
- **Questions and solutions:**
  1. **D7.32 in the spec** (Q74.9, WF-03, WF-05). Q74.9's readings are written into
     `discovery.md` as one rule, D7.32, a table of each text and its effect, before any is
     built. Four scenarios in `techs.yaml` cover the readings this item builds: "Increase Food
     limit by 3 raises the Food limit", "Every mastering gives 1 Morale", "Opportunity plus 1 as
     a choice is a bonus to Opportunity hexes" and "A Waterbody food hexes bonus adds to food
     hexes of the extra type Waterbody", each in `required.yaml` under phase 06 (protected,
     WF-04). Items 3.3 and 3.4 add the scenarios of the attack, trade range and [Leader]
     readings. The rulebook page is republished with D7.32. Options: leave the readings in the
     code (WF-03 asks for the spec first).
  2. **One reader for all texts** (Q74.11). `readTechEffect` reads a text into a list of typed
     effects (`TechEffect`, a union on `kind`); every one of the 212 texts is read, the 07 texts
     (settlements, home terrain, domestication, "Every build", "Every train") included, so no
     text is left on a list for 07, and a test fails on any text not read. A text joined by "and"
     ("Herds +1 Food and Hunting connected to Herds +1 Food") gives both effects. Options: a list
     of unread 07 texts.
  3. **What is in effect.** A discovered tech gives its text; a "Master:" text gives nothing
     until mastered, then its text once per mastering ("can be mastered twice": twice; "Master
     again:": the first text, then the second); a "Choose one:" tech gives only its chosen option
     (an option starting with "master:" once mastered). A card in `given` `complete` has no
     choice made, so its "Choose one:" techs give nothing. Held cards come first, then complete
     cards, each tech top to bottom.
  4. **Brackets** (D7.6, Q74.8). In that order, the first text with a part before the brackets
     gives that part; each further one with exactly the same part gives the bracket. A bracket
     that starts with a number keeps the subject: "Production +1 Skill (+1 Food)" a second time
     is "Production +1 Food". "(limit N)" is not a bracket effect.
  5. **Limits, counts and the upkeep level are worked out from the techs.** The Food limit, the
     resource limit, the Action and Influence counts (D7.14, D7.20) and the upkeep level (D7.13)
     add the techs in effect to what the tribe has without them each time they are read, so a
     tribe given with cards has them at once; the stored limits stay the tribe's own, which 07's
     traditions raise. "+1 Strength" (D7.21) is added to the tribe's Strength when the tech
     comes into effect (discovering or mastering), like Strength from experience, so a given
     tribe's Strength is as written. Options: store every limit and count (a given tribe would
     need them written out).
  6. **Forage bonuses** (D7.1, D7.16). A hex's printed costs are checked and paid first; the
     tech bonuses are gained with its gains, so a bonus never pays the hex's own cost.
     "Connected" looks at the hex and its neighbours on the map. "Settlement" matches no hex
     until 07; "your home terrain" matches hexes of the tribe's home terrain land type, once it
     has one.
  7. **"Every mastering +1 Morale" and a full pool.** `master` takes no `make_room`, so with a
     full pool the Morale is lost (TB1.2). "While you have no [Leader]" gives its Food in the
     morning, before the counts are refilled.
- **Where:** `harness/spec/discovery.md` (D7.32), `harness/scenarios/techs.yaml`,
  `harness/required.yaml`, `docs/rulebook/published.json`; `src/rules/readTechEffect.ts`,
  `TechEffect.ts`, the `*_EFFECT_RULES.ts` files, `effectTextsOfTech.ts`, `resolveBrackets.ts`,
  `techEffectsOf.ts`, `techForageGainsOf.ts`, `techBonusOf.ts`, `countBonusOf.ts`,
  `foodLimitOf.ts`, `resourceLimitOf.ts`, `withStrengthOfNewTechs.ts`, `beginMorning.ts`,
  `masterTarget.ts`; `tools/simulator/findTribeProblems.ts`.

## Q79. Abilities, purchases, Gathering and drawing a card (phase 06, item 3.2)

- **From:** the builder of phase 06 item 3.2, reading D7.2, D7.4, D7.15, D7.24 to D7.27, D2.5,
  Q74.6, Q74.7 and the item's scenarios (2026-12-15).
- **Questions and solutions:**
  1. **The new intents** (AR-08). `use_ability` (`tech`, `unit`, `choice`, `makeRoom`), `pay`
     (`tech`) and `choose_later` (`tech`, `choice`) join the card intents. `use_ability` also
     takes `makeRoom`, as every gain in the actions part may make room (TB1.2, HARNESS.md lets
     every step carry `make_room`). `use_ability` has no `at` yet: the abilities that name a
     settlement hex (D7.25) come in 07. Options: no `makeRoom` (a gain into a full pool would be
     lost). Protected file change: the game driver (`GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`,
     `clientMessageForStep.ts`) gains the three steps and the step field `choice`; its step list
     and step schema share one list made from `CLIENT_MESSAGE_TYPES` (`GAME_STEP_ACTIONS.ts`).
  2. **What is used and bought is kept in the tribe**, within save and protocol version 5 (Q74.1,
     not yet deployed): `abilitiesUsed` (one tech name per use this turn, cleared when the turn
     passes, like `tradedWith`) and `purchases` (the techs bought, for good). Both are in the view:
     every player may see them. Whether the tribe drew a card this turn is read from
     `abilitiesUsed` (a draw tech in it), not stored. Options: a separate drawn flag.
  3. **Which tech and which ability.** A tech whose ability (or purchase, or Gathering) is not in
     effect for the tribe, a tech the tribe does not have included, is `invalid_choice`; so is an
     ability with "or" without `choice`, or a `choice` naming neither gain. `choice` names the
     gain (`Morale` or `Opportunity`). Each tech counts its own uses against its own limit (D7.15).
     Options: `tech_not_held` for a tech not held (its text speaks of discovering).
  4. **Gains and costs.** An ability's cost is paid like a hex's printed cost (`cannot_pay` when
     the tribe lacks it; Health paid can bring TB3.3); an Action or Influence an ability gives is
     added to the points of this turn, not to the count. Options: treat it as an upgrade like a
     hex's printed Action.
  5. **Tap abilities** (D7.24). `unit` names the hex of the unit to tap: none is
     `invalid_choice`, no unit of the tribe there is `no_such_unit`, a unit of another kind is
     `invalid_choice`, a tapped unit `unit_tapped`. They have no limit per turn beyond the units.
  6. **Abilities that need a settlement** (D7.25): `invalid_choice` until 07 builds settlements.
  7. **Purchases** (D7.4). `pay` pays the cost once (`limit_reached` the second time); a morning
     gain comes in every later morning of the tribe with the "While you have no [Leader]" gain,
     before the counts are refilled; an Influence count rise counts from the next morning (TB4.5).
  8. **Gathering** (D7.26, Q74.6). A qualifying tech is one another tribe has discovered, in
     effect, whose printed effect is exactly "<food type> +1 Food" for a food type of M1.4, and
     whose text the player does not already have in effect; another player's Gathering copy does
     not qualify. The copy is kept as the tech name in the Gathering card's `chosen`, and its
     text is in effect from then on.
  9. **Drawing** (D7.27, Q74.7). Checked in this order: the tech's draw used this turn or a trade
     made (`limit_reached`), no free holding place (`holding_places_full`), an empty deck in play
     (`card_not_available`). Two draw techs each draw once a turn (D7.15).
  10. **Hex exhaustion and recovery costing 0** (D7.32) are not abilities or purchases, so item
      3.4 builds them, with a scenario each.
- **Where:** `src/rules/useAbility.ts`, `payForAbility.ts`, `tapUnitForAbility.ts`,
  `drawDiscoveryCard.ts`, `payForTech.ts`, `chooseLater.ts`, `gatheringOptionsOf.ts`,
  `effectTextsOfTech.ts`, `namedTechEffectsOf.ts`, `purchasedRewardsOf.ts`, `beginMorning.ts`,
  `countBonusOf.ts`, `tradeWithTribe.ts`, `discoverTechs.ts`; `src/shared/` (the intents, their
  schemas, `TribeView`); `src/server/`; `tools/harness/`; `tools/simulator/intentStep.ts`.

## Q80. Past tense, starved, attacked, combat and escaping (phase 06, item 3.3)

- **From:** the builder of phase 06 item 3.3, reading T4.1, T5.4, T5.6, T5.13, D7.9 to D7.11,
  D7.18, D7.21, D7.32, C1.2, C2, C3.6, Q74.9, Q74.10 and the item's scenarios (2026-12-15).
- **Questions and solutions:**
  1. **The attack readings' scenarios** (Q74.9, WF-05). D7.32 already lists the readings; four
     scenarios in `techs.yaml` now cover "Attack +X" (with War Capture's Action spent at once),
     "Attacked enemy loses 1 Health more", "Earn 1 extra experience from attack" and "When
     attacked the attacker receives -1 Health", each in `required.yaml` for phase 06 (protected,
     WF-04). Options: no scenarios (the readings would be untested).
  2. **The turn's moves and hunts** (T4.1, D7.18). Each tribe keeps the moves of its turn (the
     unit's kind, from, to) and the number of its hunts, in the save within version 5 (Q74.1),
     not in the view, cleared when its turn passes. A unit's moves are followed from hex to hex,
     so "once for every [Human] that made such a move" counts units, not moves. An attack moves
     the attacker (C2.1), so it counts as a move of a [Warrior] for "[Warrior] moved to your home
     terrain". "Into" reads as "to". "Were connected" and "was connected" look at the units'
     places at the end of the turn; "[Leader] was connected to settlement" matches nothing until
     07. Options: count moves rather than units (D7.18 says every unit).
  3. **When starved** (D7.10). The tribe is starved when it was short of Food in the upkeep's
     Food or in feeding (T5.13); the gain comes right after feeding. Like every gain in the end
     of the turn, a resource gained into a full pool is lost (T5.1).
  4. **When attacked** (D7.11). The attacked tribe's gains and the attacker's Health loss
     (Throwing) come at once in the attack, before the escape choice waits; a resource gained
     into a full pool is lost (the attacked player cannot make room in another player's turn).
     When the attacker's Health reaches 0 so, TB3.3 applies: its Health is set as after a unit
     loss and its `lose_unit` choice is due after the attacked player's. Options: the loss after
     the escape.
  5. **Attack bonuses** (D7.1, D7.29, D7.32). "Attack +X" is gained when the attack finishes,
     after the attacker's forage, with the experience: an Action is added to this turn's Action
     (spendable at once), a resource into a full pool is lost. "Attacked enemy loses 1 Health
     more" adds to C2.5's loss, also for whether a unit is lost; "Earn 1 extra experience from
     attack" adds to C2.7. The home terrain experience (D7.30) comes in 07.
  6. **Combat bonuses** (D7.21, C1.2). "[Human] +1 Strength" adds 1 to each [Human] in combat,
     attacking or attacked; "[Leader] and all [Human] connected to [Leader] +1 Strength" adds 1
     to the [Leader] and to every [Human] connected to it. "Hexes connected to settlement +1
     Strength" adds nothing until 07.
  7. **Escape techs** (C3.6, Q74.10). With Planning or Watch Tower the escape always waits for
     the owner's choice. With Planning, every free straight line other than back toward the
     attacker is offered; without it, the line away from the attacker is the only one offered
     while it is free (C3.1). With Watch Tower, every line or path offered of 2 hexes is also
     offered with a third hex when that hex is free for it. Watch Tower's +1 Opportunity comes
     every time one of the tribe's units escapes (not when it is lost), lost with a full pool.
- **Where:** `src/rules/` (moves, hunts, `continueEndOfTurn.ts`, the attack and escape files,
  `combatStrengthOf.ts`); `src/server/TRIBE_SCHEMA.ts`; `harness/scenarios/techs.yaml`,
  `harness/required.yaml`.

## Q81. Moving, scouting, hunting and trading techs (phase 06, item 3.4)

- **From:** the builder of phase 06 item 3.4, reading D7.1, D7.22, D7.23, D7.31, D7.32, U6.2 to
  U6.4, M4.3, M4.4, TR1.3 to TR1.8, W4.1, W4.4, Q60.12, Q74.9 and the item's scenarios
  (2026-12-15).
- **Questions and solutions:**
  1. **The scenarios of D7.32's remaining readings** (Q74.9, Q79.10, WF-05). Four scenarios in
     `techs.yaml` cover "Trade range +N", "[Leader] second move is free", "Hex exhaustion costs 0
     Opportunity" (with a counter already on the map and 1 Opportunity, so the counters' part is
     free too) and "Hex recovery costs 0 Culture" (with no Culture at all), each in
     `required.yaml` for phase 06 (protected, WF-04). Options: no scenarios (the readings would
     be untested).
  2. **Second moves** (D7.22, D7.15). A second-move tech lets a [Human] or [Warrior] that has
     made its one move move again with `move`; scouting and attacking still need a move left
     (U6.1, C2). Each second move of the turn takes the cheapest second-move tech of that kind not
     yet used, so with Footwear (-2) and Horseback Riding (-1) the first costs 1 and the second 2;
     the techs used are counted from the units of that kind that have moved twice this turn, with
     no new field. Options: the player names the tech (a new intent field for no gain).
  3. **Free moves** (D7.23, D7.32). The first moves of the turn cost no Action, as many as the
     tribe's "1 free move" techs, whatever their price (a second move included). The tribe keeps
     `freeMovesUsed` in the save (not in the view), within version 5 (Q74.1), cleared when its turn
     passes. The [Leader]'s second move with "[Leader] second move is free" costs nothing and
     leaves a free move unused. "Moving to and from settlement is free" waits for 07's
     settlements. Options: the player chooses which move is free (a new intent field).
  4. **Boats** (M4.4). With a boat tech only a move straight from Waterbody to Waterbody is
     allowed; a move between Waterbody and Mountain, or Mountain and Mountain, is still
     `cannot_enter` (the scenario). It holds for escapes too, which use the same entry check.
  5. **Trade rewards** (TR1.5, TR1.7, Q60.12). `trade` takes `resources` (the resources taken
     from the techs' rewards, none when left out) and `makeRoom`. A listed resource that no tech
     of the tribe gives in trade, or one listed twice, is `invalid_choice`. Food (and any
     non-resource) rewards are always taken. The cost is 1 Influence per different resource
     taken, less "Trade costs 1 Influence less" (never below 0), and none while the turn's trades
     so far (`traded_with`) are fewer than the "trades do not cost Influence" count; a tribe short
     of it is `cannot_pay` and lists fewer. Options: take every reward and pay what it can (the
     player could not leave a resource).
  6. **Trade range** (TR1.3, TR1.8, D7.32). The trading tribe's range is 1 plus its "Trade range
     +N" techs; "All Waterbody count as trade range" is the trading tribe's tech and needs each of
     the two [Human] connected to a hex of the extra type Waterbody.
  7. **Hunting and scouting bonuses** (D7.1, D7.31, U6.4). A hunt's tech bonuses come after its
     Food; "Hunting connected to X" looks at the hunted hex; "connected to your unit" needs
     another unit of the tribe on a neighbouring hex. A scout's bonuses come after its craft. A
     resource gained so into a full pool is lost, as neither step carries `make_room`. With
     "Scouting +1 hex" each extra hex must be next to a hex this scout turned up, and the scout
     must turn up as many as the techs allow while a face-down hex lies next to those turned up
     (as U6.2 for the second hex).
  8. **Game driver** (protected, WF-04). `GAME_STEP_SCHEMA.ts` and `clientMessageForStep.ts`
     send the trade step's `resources` and `make_room`.
- **Where:** `src/rules/` (`moveAllowanceOf.ts`, `moveUnit.ts`, `findEntryRejection.ts`,
  `huntOnHex.ts`, `huntingBonusGainsOf.ts`, `scoutHexes.ts`, `tradeWithTribe.ts`,
  `tradeRewardsOf.ts`, `isInTradeRange.ts`, `exhaustHex.ts`, `recoverHex.ts`, the tribe's
  `freeMovesUsed`); `src/shared/` (`TradeIntent`, its schema); `src/server/`; `tools/harness/`.

## Q82. The cards on the placeholder screen (phase 06, item 4.1)

- **From:** the builder of phase 06 item 4.1, reading UI2.6 to UI2.8, D2 to D6, A2, FE-02 and
  AR-01 (2026-12-15).
- **Questions and solutions:**
  1. **Where the client finds a card's techs.** The view names cards by number and held techs by
     name; the screen must show each tech's text. The card data (`AgeCard`, `CardTech`,
     `AGE_0_CARDS` to `AGE_6_CARDS`, `DISCOVERY_DECKS`, `cardTechsOf`) moves from `src/rules/` to
     `src/shared/`, as `EVENT_CARDS` already is, with the text readers `choiceOptionsOf` and
     `masteringsOf`; the engine imports them from there. The cards are public: nothing hidden
     moves (deck order stays in the state). The first screen's download grows from 85.6 to 93.7
     KB gzipped (budget 200). Options: send each card's techs in the view (larger views on every
     action, and a protocol change); a lazy-loaded card chunk (more code for 8 KB). Protected
     file change: `tools/simulator/findCardProblems.ts` imports `DISCOVERY_DECKS` from its new
     place.
  2. **When the card controls show** (FE-02). Take, steal, discover and master controls show
     only in the player's own turn with no choice waiting; steal only on another tribe's card with
     no tech discovered (D2.5); discover lists the held techs not yet discovered, with a choice
     for each "Choose one:" tech ticked (its first option until another is chosen); master shows
     a discovered tech while its masterings (`masteringsOf`, D6.3's choice included) are not all
     made, a held card whose 3 techs are discovered and none is a Master tech, and each age from
     1 to the tribe's age not yet mastered. They are hints from the view; the server decides.
     Options: always show every control and let the server refuse (noisier).
  3. **What item 4.1 leaves out.** The take and steal controls send no `makeRoom` (a full pool
     gets `pool_full`'s text), and Gathering's choice at discovery is not offered: both come with
     item 4.2's choices. Options: build them here (4.2 builds the same choices for abilities).
  4. **The browser test** cannot choose the seed, and about 1 row in 6 of age 0 holds no card with
     a Master tech. The test plays up to 4 turns (2 per player, before the tribes starve): a
     player whose row holds such a card takes it, discovers its Master tech and another, and
     masters it; otherwise they take the first card and end the turn. Chance of no Master card in
     the 7 cards seen: under 1%. Options: a test route that sets the seed (server code for a
     test).
- **Where:** `src/shared/` (the card data), `src/client/` (`CardRow`, `HeldCards`,
  `CardTechList`, `DiscoverControl`, `MasterControls`, `masterTargetsOf`, `tribeBoardRows`),
  `e2e/discoveryCards.spec.ts`, `tools/simulator/findCardProblems.ts`.

## Q83. Abilities, payments and later choices on the placeholder screen (phase 06, item 4.2)

- **From:** the builder of phase 06 item 4.2, reading D7.2, D7.4, D7.24 to D7.27, TR1.5, Q79,
  Q81, Q82, FE-02 and AR-01 (2026-12-15).
- **Questions and solutions:**
  1. **Where the client learns which abilities a tribe has** (FE-02, AR-01). Reading effect texts
     is the engine's (`readTechEffect`, brackets, the chosen option), and the client cannot
     import `src/rules/`. The view gains, for each tribe, `abilities` (`AbilityView`: `ability`
     with its `choices` when it has "or" and its `usesLeft` this turn; `tap` with its unit kind;
     `draw` with `usesLeft`, 0 after a draw or a trade; `purchase` with `usesLeft`, 0 once
     bought; `later_choice` for a discovered Gathering not yet chosen; each with its tech and the
     text in effect) and `tradeResources` (the resources the tribe's trade techs offer); the
     `PlayerView` gains `gatheringOptions` (the techs the viewer's Gathering may copy). All are
     computed by the engine (`abilityViewsOf`, `tradeResourcesOf`, `gatheringOptionsOf`), never
     saved, and come within save and protocol version 5 (Q74.1, not yet deployed). Abilities that
     need a settlement (D7.25) are left out until 07. Options: move the effect reader to
     `src/shared/` (a large move of the engine's types); let the client read the texts (rules in
     the client).
  2. **The ability controls** show on the player's own board in their own turn with nothing
     waiting (`isFreeToAct`), under "Abilities": an ability with uses left ("Use <tech>", with a
     choice of its gains when it has "or"), a tap ability while a unit of its kind is untapped
     (with the unit to tap), a draw with a use left, a purchase not yet bought ("Pay for
     <tech>") and Gathering's later choice while it has options ("Choose for <tech>"). One
     "give up" choice serves the abilities' gains (`makeRoom`). They are hints from the view; the
     server decides.
  3. **Making room and Gathering at discovery** (Q82.3): taking a card (the card row's own
     give-up choice), stealing (one on the other tribe's board) and trading (the unit actions'
     existing give-up choice, shared with foraging and attacking) send `makeRoom` when a resource
     is chosen. Discovering Gathering offers `gatheringOptions` as its choice, and none when the
     list is empty (D7.26: the choice is then made later).
  4. **Trade rewards** (TR1.5, Q81.5): a checkbox for each resource in `tradeResources`, none
     ticked at first, since each costs Influence and the player may take fewer. Options: all
     ticked at first.
  5. **The browser test** cannot choose the seed, and only 3 of the 21 age 0 cards have an
     ability, 2 of them usable in the turn the card is taken (Wide Diet, Insect Eating; Learning
     costs the Influence the take just spent). The test starts up to 15 matches until the first
     player's row holds one of the two; the player takes it, discovers the ability and another
     tech, uses it and sees their Food rise. Chance of no such row in 15 matches: under 1%
     (0.73^15). Options: a seed route for tests (server code for a test); playing several turns
     per match (slower for the same chance).
  6. **Protected file change:** `tools/simulator/findViewProblems.ts` builds the expected view
     with `gatheringOptions` (`tools/simulator/` is in `kit.json` `protectedPaths`).
- **Where:** `src/shared/` (`AbilityView`, `ABILITY_VIEW_SCHEMA`, `TribeView`, `PlayerView`,
  their schemas, `GATHERING_EFFECT` moved from `src/rules/`), `src/rules/` (`abilityViewsOf`,
  `tradeResourcesOf`, `tradeTechRewardsOf`, `namedTechEffectsOf` keeps each effect's text,
  `tribeViewOf`, `viewFor`), `src/server/TRIBE_SCHEMA.ts`, `src/client/` (`AbilityControls`,
  `AbilityControl`, `abilityOptionsOf`, `abilityIntent`, `OwnGiveUpChoice`, `CardRow`,
  `TribeBoard`, `DiscoverControl`, `discoverOptionsOf`, `TradeChoices`, `TradeRewardPicks`),
  `e2e/discoveryCards.spec.ts`, `e2e/useAnAbility.ts`, `tools/simulator/findViewProblems.ts`.

## Q84. Bots, the simulator and the invariants (phase 06, item 5)

- **From:** the builder of phase 06 item 5, reading Q74.12, D2 to D6, A2, AG1 and the
  simulator (2026-12-15).
- **Questions and solutions:**
  1. **What the bots do with cards.** When any card action is open, a bot picks one in 4 of its
     steps (the rest go to the unit actions as before), weighted master 30, discover 30, take 20,
     abilities 6, steal 2. Everything is read from the `PlayerView`: costs as the spec gives them
     (take 1 Influence, steal 3 plus the other player's unspent Influence, discover 1 Idea 1
     Action, master 1 Action 1 Production), the holding places, the shared card data
     (`cardTechsOf`, `masteringsOf`, `choiceOptionsOf`), `tribe.abilities` and
     `view.gatheringOptions`. A discovery's choices (D6.3, Gathering) are picked at random. A
     trade takes each of the tribe's `tradeResources` with an even chance, no more than its
     Influence. Options: separate weights per age; bots that plan which card to complete.
  2. **Reaching age 1 in the simulator.** In about 10 rounds the bots never empty the 21-card
     age 0 deck, so no dealt match leaves age 0. The stocked start (every other match, already
     with every part unlocked) now also gives each tribe an age 1 card with no "Master:" tech
     (17, 18, 19 or 26 by seat) with two of its techs discovered, 2 Production, 1 Idea and a
     resource limit of 9; the bots then discover the last tech, master the card, reach age 1
     and master the age by themselves. Over 30 matches (10 per player count): 311 cards taken,
     817 techs discovered, 91 cards completed, 38 ages mastered, highest age 1. Options: longer
     matches (slower checks); weighting the bots to empty the deck (still short of age 1 in 200
     steps).
  3. **The counts** (Q74.12): cards taken counts `take_card` and `steal_card`; techs discovered
     the techs named by accepted discoveries; cards completed the rise in complete cards; ages
     mastered the accepted `master` of an age. A phase-end run names each that is 0.
  4. **`discovery-cards-conserved`** counted only held cards, not complete ones; a complete card
     now counts as placed (the invariant's own text names complete cards).
  5. **Hostile steps:** `card_not_in_row` (a `take_card` of the first card not in the row,
     `card_not_available`) and `tech_not_held` (a `discover` of a tech of a card not held,
     `tech_not_held`).
  6. **Engine speed.** With cards held, reading the tech texts made a 200-step match take 20 s:
     every effect pattern was compiled again at every read. The patterns are now compiled once,
     and every card text (and each "Choose one:" option) is read once when the engine loads;
     other texts (brackets resolved) are read as before. Same effects, 2.8 s a match.
  7. **Protected file changes:** `tools/simulator/` (`kit.json` `protectedPaths`): the card
     tally and its report line, the two invariants, the hostile steps, the stocked start.
- **Where:** `src/bots/` (`chooseCardIntent`, `takeCardIntents`, `stealCardIntents`,
  `discoverIntents`, `withDiscoverChoices`, `masterIntents`, `abilityIntents`,
  `hasFreeHoldingPlace`, `tradeIntents`), `src/rules/` (`readByRules`, `readTechEffect`),
  `src/shared/` (`DISCOVERY_CARDS`, `cardTechsOf`), `tools/simulator/` (`CardTally`,
  `tallyCardAction`, `totalCardTally`, `cardTallyShortfalls`, `findCardProblems`,
  `MEASURED_INVARIANTS`, `CHOICE_STEP_KINDS`, `choiceHostileStep`, `STOCKED_TRIBE`,
  `startStateFor`, `simulationReport`, `runSimulation`).

## Q85. Simulated matches through the ages (phase 06, review finding R1)

- **From:** fixer C of phase 06, reading R1, Q74.12, Q84.2, D2.3, AG1.1 to AG1.4 and the
  simulator (2026-12-15).
- **Questions and solutions:**
  1. **A third start kind, `later_age`.** The simulated matches now cycle through three starts
     (dealt, everything unlocked, later age), a third each, in place of every other match. A
     later age match takes a seeded deck in play from age 0 to 5; that deck keeps the 3 cards of
     the row and 2 more, and the rest of it and every earlier deck go to the discards. Each tribe
     has one complete card of the age before (none at deck 0, so its age is one lower than the
     deck's), ages 1 up to that age mastered, the parts those ages unlock plus those its
     discovered techs unlock (AG1.2), the stocked start's resources, and one held card with
     two of its three techs discovered: of the deck's age for even seats, of the next age for
     odd seats, so completing it skips an age (AG1.1). The held cards have no "Master:" and no
     "Choose one:" tech, so discovering the last tech completes them. Options: longer matches
     (slower checks); a near-empty age 0 deck in dealt matches only (no ages past 1).
  2. **New counts and phase-end failures.** The card count adds the parts unlocked by mastering
     an age, the times the next deck came into play, and the ages skipped; the highest age is
     now the highest a tribe moved into during a match, not one it started in. A phase-end run
     also fails when any of these three counts is 0 or the highest age is below 2. Over 39
     later age matches: 39 decks came into play, 79 ages mastered unlocked 114 parts, 44 ages
     skipped, highest age 6, no invariant broken. Options: count only, without failing.
  3. **Protected file changes** (`tools/simulator/`, `kit.json` `protectedPaths`): the start
     kinds, the later age start, the counts, their report lines and the phase-end failures.
- **Where:** `tools/simulator/` (`SimulatedStart`, `SIMULATED_STARTS`, `LATER_AGE_START`,
  `laterAgeStartFor`, `startStateFor`, `CardTally`, `NO_CARD_TALLY`, `tallyCardAction`,
  `totalCardTally`, `cardTallyShortfalls`, `simulationReport`, `runSimulation`).

## Q86. Mastering targets in the view, reason texts and browser tests (phase 06, review F2, R4 to R6)

- **From:** fixer D of phase 06, reading F2, R4, R5, R6, Q74.1, Q79, Q81.5, Q82.2, Q82.4,
  Q83.1, Q83.5 and AR-10 (2026-12-15).
- **Questions and solutions:**
  1. **The engine sends the mastering targets** (R5, replaces the client half of Q82.2). The
     rule of what can be mastered lived in the engine, the client's `masterTargetsOf` and the
     bots' `masterIntents`. Each tribe's view now carries `masterTargets` (`MasterTarget`: the
     discovered techs with masterings left, the held cards ready to master, the reached ages not
     yet mastered), computed by the engine's `masterTargetsOf` from the same rule that accepts a
     `master` (`masteredBy`); the cost is not part of it (the bots still check an Action and a
     Production, the server refuses with `cannot_pay`). The client's and the bots' copies are
     gone. Not saved. `PROTOCOL_VERSION` rises from 5 to 6 (AR-10: the view changes shape);
     `SAVE_SCHEMA_VERSION` stays 5. Options: keep version 5, as Q83.1 did, since 5 is not yet
     deployed (AR-10 asks for a raise with every shape change); targets only in the viewer's own
     tribe (every tribe's cards are already public, and abilities are sent for every tribe).
  2. **The reason texts name this phase's causes** (R4, as Q72.1 widened them in phase 05).
     `limit_reached` also names an ability used as often as its tech allows, a purchase paid
     once, Gathering's later choice made once, a draw once a turn per draw tech and not after a
     trade, and a trade once a turn per tribe and not after a draw (D7.2, D7.4, D7.26, D7.27,
     Q79.7, Q79.9). `invalid_choice` also names a trade's resources (Q81.5), an ability, purchase
     or later choice for a tech not in effect or without one of its printed gains (Q79.3), a tap
     of the wrong unit kind (Q79.5) and a Gathering copy not offered (Q79.8). Options: a reason
     code per case (a protocol change).
  3. **The first path test moves the unit back** (F2, R6). The second move, which must be
     refused with `no_move_left`, now goes back to the hex the unit came from, which it can
     always enter, instead of a neighbour picked by its land's name (which missed the step from
     one Waterbody or Mountain hex straight to another). Options: a fuller list of lands no unit
     enters.
  4. **Unseeded browser matches stay** (R6). The card and ability browser tests still fail about
     1 run in 100 by design (Q82.4, Q83.5); a seeded start for browser tests needs a server route
     that sets the seed, server code used only by tests. Left as a known gap of the phase. Options:
     build the route now.
- **Where:** `src/rules/` (`masteredBy`, `masterTargetsOf`, `masterTarget`, `tribeViewOf`,
  `Tribe`), `src/shared/` (`TribeView`, `TRIBE_VIEW_ENTRIES`, `MASTER_TARGET_SCHEMA`,
  `MASTER_INTENT_ENTRIES`, `PROTOCOL_VERSION`), `src/server/TRIBE_SCHEMA.ts`, `src/client/`
  (`MasterControls`, `REASON_TEXTS`), `src/bots/masterIntents.ts`, `e2e/firstPath.spec.ts`,
  `e2e/scoutAndMove.ts`.

## Q87. Settled at the start of phase 07

- **From:** the starter of phase 07, reading the phase file, its scenarios (`settlements.yaml`,
  `traditions.yaml`, `events.yaml`, `scoring.yaml`, `settlement-techs.yaml`, `actions.yaml`)
  and the rules it covers (2026-12-16).
- **Questions and solutions:**
  1. **The saved format and the view change.** The state gains settlements, lost settlement
     levels, domestications, traditions, home terrain in use, spirit guidances, the Easy going
     move of the turn, the Birth hex of the turn (D7.25), the end of the match and its winners;
     the view shows them and the end points of every tribe (SC1.4). `SAVE_SCHEMA_VERSION` rises
     from 5 to 6 and `PROTOCOL_VERSION` from 6 to 7, once in this phase, in the first item that
     changes a shape (AR-09, AR-10). Rooms saved by phase 06 on the live site close themselves
     on load. **Hard to undo:** a change to the saved format. Options: a migration of phase 06
     saves (AR-09 needs none before version 1; the only live rooms are test matches). Why: as
     Q74.1.
  2. **Building and upgrading** (ST1, ST2). A village or city of any tribe stops a settlement
     from being built on or next to it (ST1.1 and ST3.2 name no owner). Both [Human] of a build,
     upgrade or rebuild must be untapped (`unit_tapped`), as for every action that taps a unit.
     Upgrading has no placement rule beyond its own hex (ST2 names none). The checks run in this
     order, so the scenarios get their reasons: `not_unlocked`, `no_such_unit`, `unit_tapped`,
     `not_neighbouring`, `not_a_food_hex`, `cannot_build_here`, `piece_in_use`, `cannot_pay`.
     Options: only the tribe's own village and city stop a build.
     Built in item 1 (2026-12-16), with these details the rules leave open: a hex that already
     holds a settlement of any tribe and level is `cannot_build_here`; an upgrade of a hex
     without the tribe's settlement or village, or of a city, is `cannot_build_here`, checked
     where the placement is (an upgrade's `not_unlocked` needs the level it would become); a
     builder that is a [Warrior] or [Leader] is `no_such_unit`; the Health of the cost may
     bring the tribe to 0 Health, which then waits for `lose_unit` (TB3.3), as an ability's
     Health cost does.
  3. **Both domestications are an end-of-game point** (ST6.3, SC1.1, SC1.2). ST6.3 says having
     both "gives 1 victory point" without saying when; SC1.2 counts it at the end of the game,
     and SC1.1, the points scored as they happen, does not list it. The scenario "Having both
     domestications raises the Influence count by 1 and scores 1 victory point" checked
     `victory_points: 1` (the points scored as they happen) while "The points counted at the end
     of the game add up ..." counts it in `end_points`; the point would have been counted twice.
     The first scenario now checks `end_points: 1` (HARNESS commit 1b07741; its name is kept, as
     it is on the required list). Options: score it at once and leave it out of SC1.2 (a change
     to SC1.2).
  4. **Lost settlements and rebuilding** (ST5.1). A lost level is kept once in
     `lostSettlements` (a level lost twice is still one entry) until the tribe has a piece of
     that level again, by rebuilding, building, upgrading or conquest. A rebuild names a level
     on that list (`invalid_choice` otherwise) whose piece is free (`piece_in_use`), and needs no
     part unlocked (A1.4 names only "a settlement the tribe lost"); otherwise ST1's rules apply.
     Options: a lost level stays rebuildable after a new piece of it is built.
  5. **Conquest** (ST4, C4). An `attack` on a hex with another tribe's settlement needs
     `settlement` (`take` or `destroy`); without it, or with it on a hex without one, the attack
     is `invalid_choice`. The attack and the conquest are paid together when the attack is made
     (C4.1); the settlement is taken or destroyed when the attacker enters the hex, after any
     escape. `take` when the attacker already has a piece of that level destroys the settlement
     (ST4.1, the scenario). Taking over needs no part unlocked: it is part of the attack.
     Options: the attack without `settlement` destroys.
  6. **Whose units get a settlement's bonuses** (ST3.1, ST3.2, ST3.5). Only the owner's: the
     Food bonus when the owner forages (and its city), the Strength bonuses for the owner's units.
     Another tribe's units on a hex connected to the settlement get nothing. Options: anyone
     foraging next to it.
  7. **Domestication** (ST6). `domesticate` names `kind`, the [Human] (`unit`) and the hex
     (`at`); a hex of the wrong extra type is `invalid_choice`, a hex farther than the
     domestication range is `not_neighbouring`. The [Human] is not tapped and may already be
     tapped (ST6.2 does not tap it, unlike ST1.2). "Domestication costs 1 Production less" makes
     the cost -2 Action -2 Opportunity. Options: tap the [Human].
  8. **Traditions** (TD1, M5.1). Traditions and spirit guidance need no part unlocked (AG1.3
     names none). `adopt_tradition` needs `at` only for Choose home terrain (`invalid_choice`
     without it); a hex with none of the tribe's [Human] is `no_such_unit`. The home terrain is
     that hex's land type, whatever it is. Free exhaustion makes every Opportunity of an
     exhaustion free: the counters' extra (W4.1) and another tribe's D7.28 extra too. Options:
     Free exhaustion removes only the first Opportunity.
  9. **The event deck runs out** (E1.3). The deck is reshuffled when a card must be drawn and
     the deck is empty: all 24 event cards except those already drawn into the spots in this
     draw, shuffled with the match's random numbers. With 24 cards, 3 at the start and 3 every
     winter, the deck in a match always runs out right after a draw, so the next winter shuffles
     all 24, the 3 just discarded included (E1.3's last sentence); the exclusion matters only
     for a `given` deck whose length is not a multiple of 3. Options: shuffle all 24 at once
     (two spots could then hold the same card, against E1.3).
  10. **Plenty's choice** (E1.6). A forage (or an attack's forage) on a Plenty hex of a Birth,
      Experimenting, Production, Influence, Strength or Action forage type needs `choice`:
      Food, Health, Opportunity or Culture, otherwise `invalid_choice`. A city's own forage at
      the end of the turn, which takes no choices (T5.1), gets Food. "Turn settlement hex into
      Birth this turn" (D7.25) lasts through the end-of-turn steps, so a city on that hex
      forages it as Birth (T3.1: the end of the turn is part of the turn). Options: the city
      gets no Plenty extra.
  11. **Easy going and Inhospitable moves** (E1.4, E1.5). The Easy going move is the first
      `move` of the player's [Human] onto or off an Easy going hex in the turn, by any of them,
      whether or not another effect would make it free; it then uses up no "free move" of a
      tech. Escapes and scouting do not count. An attack enters the hex (C2.6), so a unit on an
      Inhospitable hex cannot be attacked (`cannot_enter`), and no escape path crosses or ends
      on one (the entry check, Q81.4). Options: a free move of a tech first.
  12. **Creating a unit scores** (SC1.1). Only the create action (U5) scores; training (U7)
      turns a unit into another and does not create one. Options: training scores too.
  13. **After the match** (T6). Once the match is over every game action is refused with
      `game_over` (HARNESS.md), which joins `REASON_CODES` with a plain text; the view says the
      match is over and names the winners (all tied players, T6.2). The total compared is the
      points scored as they happened plus the end points (the scenario "The points counted at
      the end of the game decide the winners too").
  14. **The exit criterion's matches** (replaced by 29) (100 seeded matches for each player count, played to the
      end). They run in `npm run harness:phase-end`, not in `npm run check`, which keeps its
      shorter run. If the run takes longer than about 8 minutes, it is split so that every
      command stays under 10 minutes (`kit/process/phase-helpers.md`), for example by player
      count through an environment variable (TE-08). Options: fewer matches.
  15. **The city's own forage** (ST3.3, T5.4). Settled by the builder of item 2 (2026-12-16).
      The city forages its hex as a unit of its owner would: the hex's effect with the
      settlement's and the [Leader]'s Food bonus and the tech forage gains, and it pays the
      hex's cost. When the cost cannot be paid, or the hex has no forage, nothing is foraged
      (T5.1 takes no choices). In T5.4 the city forages first, then the past-tense effects,
      then each village and city gives its craft. "Connected" to a settlement is on it or next
      to it, as for the [Leader]; the settlement's and the [Leader]'s Food bonuses add up.
      Another tribe's settlement refuses every entry that is not an attack (moves, escapes,
      creating a [Human] on it) with `cannot_enter`. Options: the city forages without paying
      the cost.
  16. **Domestication's details** (ST6, TB4.3, TB4.5, TB7.2). Settled by the builder of item 3
      (2026-12-16). The tribe keeps its domestications as kinds (`animals`, `grains`), not their
      hexes: no rule reads the hex afterwards (ST6 names none), so the screen of item 11.1 shows
      them with the tribe, not on the map. The checks run in this order: `not_unlocked`,
      `limit_reached`, the [Human] (`no_such_unit`, `unit_just_created`), `not_neighbouring`,
      `invalid_choice` (the hex's extra type), `cannot_pay`. The second domestication raises the
      Influence count shown at once (replaced by Q89: from the next morning), and the Influence to spend rises from the next morning
      (TB4.5), when the morning's count includes it. The scenario "Having both domestications
      raises the Influence count by 1 and scores 1 victory point" checked `upkeep_level: -6`,
      below TB7.2's lowest level of -5; it now checks -5 (HARNESS commit). Its `end_points: 1`
      waits for item 9, which builds the end points (SC1.2) as a whole. Options: keep the hex of
      each domestication (a `given` without one would need a made-up hex); raise the count only
      the next morning (the scenario reads it at once); score a partial `end_points` now.
  17. **Traditions' details** (TD1, M5). Settled by the builder of item 4 (2026-12-16). The
      tribe keeps a count for every tradition (0 when not adopted), and the Food, resource and
      Health limits, the upkeep level and the trade range are computed from the counts, so a
      `given` tradition has its effect. Healthier life raises the Health limit, not the Health
      (the scenario). `adopt_tradition` checks, in this order: `limit_reached`, `invalid_choice`
      (Choose home terrain without `at`, or `at` with any other tradition), `no_such_unit` (no
      [Human] of the tribe on `at`; a [Human] created this turn counts, as it stands there),
      `cannot_pay`. M5.2's Food comes with the `move` action of a [Human] onto a hex of the home
      terrain, up to the Food limit; escapes and the scouting move do not count (M5.2 says
      "moves", and neither is a move action). The tradition intents are a group of their own
      (`TRADITION_INTENT_TYPES`), as the settlement intents are. Options: stored limits raised
      on adoption (a `given` tradition would then not raise them); `at` ignored for other
      traditions; Food for every way of entering the hex.
  18. **Spirit guidance's details** (TD2). Settled by the builder of item 5 (2026-12-16). The
      tribe keeps the numbers received, in the order received. `receive_spirit_guidance`
      checks `limit_reached` (received before), then `cannot_pay` (the -1 Action -1 Influence
      and the whole price together); a number outside 1 to 11 is a malformed message. A Health
      price equal to the tribe's Health is paid and then TB3.3 applies (TD2.3); one above it is
      `cannot_pay` (the scenario). Options: none that the rules leave open.
  19. **Conquest's details** (ST3.1, ST4, C2, C4). Settled by the builder of item 6
      (2026-12-16). An attack checks, in this order: the unit (`no_such_unit`, `unit_tapped`, a
      [Human] is `no_such_unit`), `not_neighbouring`, `no_enemy_there` (no unit of another tribe
      and no settlement of another tribe on the hex), `invalid_choice` (Q87.5), the land
      (`cannot_enter`, `hex_face_down`: an attack enters a hex as a move would, apart from the
      unit and the settlement on it, so item 7's Inhospitable joins this land check),
      `no_move_left`, `strength_too_low`, `cannot_pay`. A settlement with no unit on it stands in
      for the attacked unit: its owner loses 1 Health for every point of Strength it has less
      than the attacker (C2.5), and being attacked gives its owner the event's gain and its
      techs' Health loss for the attacker, as for a unit; nothing escapes, and the attacker
      enters, forages and is tapped (C2.6). The attacker forages the hex before the settlement
      changes hands, so a taken city is foraged by the attack, and the defender's Food bonus is
      not the attacker's (Q87.6). ST3.1's bonus counts the tribe's Influence count as it stands
      (from the morning), for an attacker on its own settlement too; a conquest changes the count
      from the next morning (TB4.5), as a build does. The tech bonus "Hexes connected to
      settlement +1 Strength" of an empty settlement (C4.2, D7.21) comes with item 10.1.
      Options: no Health loss for an empty settlement (C2.5 names "its unit"); the takeover
      before the forage (a taken city would then refuse the attacker's forage, ST3.3).
  20. **The winter draw and Inhospitable** (E1.3, E1.4, T1.4, T5.7). Settled by the builder of
      item 7 (2026-12-16). The state keeps the event discards (`eventDiscards`), so the
      invariant `event-cards-conserved` finds every card in a spot, the deck or the discards;
      the reshuffle of Q87.9 shuffles the discards, which then hold every card not in the deck
      or drawn in this draw. Its random numbers come from a hidden seed in the state
      (`eventShuffleSeed`), drawn from the match's seed when the cards are dealt (after
      everything else, so no map or deck changes) and replaced at every reshuffle; it is never
      in a view (V2.3), and the action log replays it. The draw happens when the last player's
      turn passes to an even round, before the first player's morning. A hex is of an event's
      type when its land type or extra type is the card's type. Inhospitable refuses moves,
      escapes, attacks, scouting and creating a unit onto such a hex (`cannot_enter`, the land
      check), foraging (`cannot_forage`, the city's forage too) and hunting (`cannot_hunt`,
      checked before `not_a_food_hex`). T5.7 is the end-of-turn step `events`, after feeding;
      a Health loss to 0 there waits for `lose_unit` (T5.11). HARNESS changes: a scenario that
      gives no `events` now has 3 `Empty` cards in the spots, not the top 3 of a deck shuffled by
      `seed` (HARNESS.md), because 15 scenarios of earlier phases that give no events would
      otherwise meet a random Inhospitable type; `event_deck` given leaves the other cards in
      the discards; "A recovered hex can be foraged from the next turn" (`foraging.yaml`)
      crosses into a winter round and now gives `event_deck: [Empty, Empty, Wetlands]`, so the
      winter draw cannot make its hex Inhospitable. Options: the shuffle's numbers from the
      round and the public cards (players could then work out the new deck's order, V2.2);
      `events: [Empty, Empty, Empty]` added to each of the 15 scenarios instead of the default.
  21. **Easy going and Plenty's details** (E1.5, E1.6, TR1.3). Settled by the builder of item 8
      (2026-12-16). The Easy going move needs the [Human] to have a move it could make
      otherwise (it costs no Action and does not count, but gives no extra move), so a [Human]
      that has moved already pays its next move as usual. The tribe keeps whether its Easy going
      move is used (`isEasyGoingMoveUsed`, shown in the view, cleared when its turn passes).
      The end-of-turn Food is 1 however many units stand on such hexes, up to the Food limit,
      in the `events` step after the Health loss. The trade range +1 counts for the trading
      tribe's [Human] on such a hex, not for the partner's (TR1.3: the trading tribe's range).
      Plenty's extra joins the forage's gains (the Food limit and the resource limit apply, and
      `make_room` with it); a `choice` on a forage or attack where the hex offers none (not a
      Plenty hex, or a Plenty hex of a type that gives 1 more of its own kind) is
      `invalid_choice`, as `settlement` is (Q87.5); a forage checks `cannot_forage`, then the
      choice, then `cannot_pay`. The intents `forage` and `attack` carry `choice` as a string,
      checked by the rules, so a wrong one is `invalid_choice` and not a malformed message (the
      scenario). Plenty's hunting Food comes with any unit's hunt. Options: the Easy going move
      as an extra move; Food per unit; the partner's hex counting too; a choice where none is
      offered ignored.
  22. **Victory points and the end's details** (SC1, T6, D2.4). Settled by the builder of item 9
      (2026-12-16). Every Idea a tribe receives through a gain scores 1 (a forage, a tech's or
      an ability's gain, a trade, a card's or mastering's event gain), except the free summer
      Idea, also when it comes through `make_room`; an Idea refused because one is held or the
      pool is full scores nothing. The end points read the Influence count shown and the
      Strength count (not the Strength in effect); "4 upgrades in all" is at least 4 upgrades of
      the three kinds together, 1 point however many. The match ends when a round ends with
      the age 6 deck in play and empty: the state keeps no flag for it, since the deck can only
      have emptied in that round (the match would otherwise have ended a round earlier). The
      ended match keeps the round and turn of its last turn, and the state and every view hold
      `winners` (null while the match goes on); the view's tribes hold `endPoints`, within
      Q87.1's raised versions. Options: a flag set when the deck empties (the phase file's
      note); the Strength in effect; a point for every 4 upgrades.
  23. **Settlement techs: foraging and abilities** (D7.8, D7.17, D7.20, D7.21, D7.23, D7.25).
      Settled by the builder of item 10.1 (2026-12-16). "Settlement" in a tech matches a hex
      with one of the tribe's own settlements of any level (D7.8, Q87.6). Permanent Home:
      `use_ability` gains `at`, checked in this order: the tech in effect, `at` given to any other
      ability (`invalid_choice`), `limit_reached`, then no `at` or no settlement of the tribe on
      it (`invalid_choice`). The tribe keeps the hex (`settlementBirthHex`, shown in the view,
      cleared when its turn passes, within Q87.1's raised versions). For that tribe the hex is a
      Birth hex with Birth's printed effect (+1 Birth -6 Food -2 Health) in every forage, its
      units' and its city's at the end of the turn, and in hunting (it is then no food hex);
      "Settlement +X" still applies there, the settlement's Food bonus (food hexes only) does
      not. Water Carrying needs one settlement of any level (`invalid_choice` without one; the
      view shows it with no use left). "Hexes connected to settlement +1 Strength" counts once
      for the tribe's unit on or next to any of its settlements and for its empty settlement
      that defends (C4.2). "Moving to and from settlement is free" is any unit's move onto or
      off a hex with the tribe's settlement: no Action, the unit's move is used, no tech free
      move is used, also for a second move; when the move is also the Easy going move, the Easy
      going move is the one used (Q87.11). "Once you have village" needs a village piece (a city
      is not a village, TB7.3); "once you have city" a city. "When [Leader] was connected to
      settlement" counts the [Leader] on or next to any of the tribe's settlements at the end of
      the turn. Options: hunting on the Birth hex left as Food; a city counting as a village;
      the settlement move using a tech's free move.
  24. **Settlement techs: exhausting, every build and home terrain** (D7.28, D7.29, D7.30).
      Settled by the builder of item 10.2 (2026-12-16). D7.28's extra is added once for every
      other tribe that has the tech and one of its settlements of any level on or next to the
      hex; the tribe's own settlements add nothing, and Free exhaustion or "Hex exhaustion costs
      0 Opportunity" makes the extra free too (Q87.8). "Every build" gives its gains after the
      build, upgrade or rebuild is paid; its Action is added to the Actions left in the turn (as
      "Attack +X" does), so it can be spent at once, and a resource that does not fit is lost
      with the rest of the gain. D7.30's unit is the attacking unit on the hex it attacked from:
      that hex, or a hex next to it, is of the tribe's home terrain; where the unit ends the
      attack does not count. "Skill connected to your home terrain +1 Skill" and "Morale
      connected to your home terrain +1 Morale" add to a forage of a hex of that forage type on
      or next to a hex of the home terrain, as every "connected to" forage bonus does. Options:
      D7.30 counting the hex attacked (the unit ends there); "Every build" raising the Action
      count instead.
  25. **Settlements, domestication and events on the placeholder screen** (UI2.2, UI2.5, UI2.7,
      FE-02, AR-01, AR-10). Settled by the builder of item 11.1 (2026-12-16). Which hexes are of
      an event's type and which forages need Plenty's choice are rules (Q87.20, Q87.21,
      D7.25's Birth hex) that the client cannot import, so each face-up hex in the view gains
      `eventSpots` (the spots whose card is its land or extra type) and `needsPlentyChoice`
      (a forage on it needs `choice`; for the viewer's own Permanent Home hex it is worked out
      as Birth), and Permanent Home gets its own `AbilityView` kind `settlement_hex` (its uses
      left, 0 without a settlement). These come within Q87.1's raised versions (not yet
      deployed); `EVENT_SPOT_NAMES` and `EventSpot` moved from `src/rules/` to `src/shared/`.
      The screen: each settlement is a tent mark in its owner's colour, 1 to 3 tents by level;
      each event spot draws a dashed ring in its own colour on the hexes of its type (UI2.2's
      outline, placeholder colours); the selected hex panel adds a Settlement row (owner and
      level) and one Event row per spot with its effect. The selected [Human] gets: Build a
      settlement and Rebuild a <lost level> on a hex without a settlement, Upgrade to the next
      level on the tribe's own settlement or village, each with a "Second Human" choice among
      the tribe's [Human] on neighbouring hexes (no controls without one); Domesticate <kind>
      on its hex or a face-up neighbour of the kind's type (Herds, Grains), for kinds not yet
      done (range is the server's check); an attack on a hex with another tribe's settlement
      offers "take" and "destroy"; one "Plenty's choice" field (Food first) shows when the
      unit's hex or an attack target needs it, and the choice is sent only where needed. The
      tribe board lists settlements, lost settlements and domestications. The browser test
      covers the event effect on the hexes (up to 8 matches until a start hex is of an event's
      type, as Q83.5); building cannot be reached in a fresh match (a locked part, 4 Culture,
      and the two start [Human] 7 hexes apart) and there is no way to set a room's state, so
      building, upgrading, rebuilding, domesticating, conquest, Plenty's choice and Permanent
      Home are covered by component tests against the fake host, and on the server by the
      scenarios. Options: the client working out event types and Plenty's choice itself (rules
      in the client, FE-02); a test-only route to set a room's state (server code an attacker
      could reach); a browser test walking two [Human] together over many turns (minutes, and
      random terrain).
  26. **Traditions, spirit guidance, points and the end on the placeholder screen** (UI2.4,
      UI2.7, UI2.8, SC1.4, T6.2, FE-02, AR-01). Settled by the builder of item 11.2
      (2026-12-16). The tables of TD1.2 and TD2.2 (`TRADITION_TIMES`, `TRADITION_COST`,
      `TRADITION_EXTRA_COSTS`, `SPIRIT_GUIDANCE_COST`, `SPIRIT_GUIDANCE_PRICES`) moved from
      `src/rules/` to `src/shared/`, so the screen shows the same times and prices the engine
      charges; they are public game data, and the view does not change. The bottom of the panel
      has a Traditions button that opens the window (UI2.8): the home terrain, every tradition
      with its effect, times adopted of its times and its cost, and the 11 spirit guidances with
      their prices and whether received. During the player's own turn it offers "Adopt <tradition>"
      for each tradition with times left ("Adopt Choose home terrain on <hex>" for each hex with
      one of the player's [Human]) and "Receive spirit guidance <n>" for each not received; whether
      it can be paid is the server's check (`cannot_pay`), as for every other action. The tribes
      list shows each tribe's victory points and end points as they stand, and each board adds
      the end points, traditions and spirit guidances. When the view has `winners`, the unit and
      turn controls give way to "The match is over" with the winner, or the tied winners who share
      the win; every other game control is gone too (taking cards, the board actions, abilities,
      traditions), and the map, the boards and the Traditions window stay readable. Options: the
      times and prices in the view (a protocol change for fixed data); the end as a separate
      screen (phases 12 and 14 build the end-of-match screen, UI3.1).
  27. **The bots and the simulator for settlements, traditions, events and the end** (MP-08,
      AR-01). Settled by the builder of item 12 (2026-12-16), first part. The costs of building,
      rebuilding, domesticating, attacking and conquering (`BUILD_COST`, `REBUILD_COST`,
      `DOMESTICATION_COST`, `ATTACK_COST`, `CONQUEST_COST`) and the domestication hex extras
      (`DOMESTICATION_EXTRAS`) moved from `src/rules/` to `src/shared/`, as the tradition tables
      did (item 26), so the bots, which cannot import `src/rules/`, offer only what they can pay
      for, keeping 4 Health as their forage does. The bots build, upgrade and rebuild (two of
      their untapped [Human] side by side, on a food hex with no exhaustion counter and no
      settlement, not next to a village or city), domesticate on their [Human]'s own hex, attack
      another tribe's empty or occupied settlement with `take` or `destroy` (by round), send
      Plenty's `choice` where the hex view's `needsPlentyChoice` is true, and use Permanent Home
      on one of their settlement hexes. They adopt traditions only while their upkeep level is
      below 1 and receive spirit guidance, each only with more than 1 Influence, so 1 stays for
      a card: unrestricted, traditions took every Influence and raised the upkeep level until
      the tribes starved. The simulator stops a match when `winners` is set and checks the four
      new invariants after every step. Options: a cost field in the view; the bots sending
      intents they cannot pay for and taking the rejections.
  28. **Bots that play matches to their end, and a save check that stays linear** (MP-08,
      Q74.12). Settled by the builder of item 12, second part (2026-12-16). The simulator plays
      `chooseBotIntent`: it answers waiting choices as the random bot and otherwise, 80 % of
      the time, follows a plan read from its view only: leave Inhospitable hexes, feed its units,
      master card targets before ages (ages only with 2 Production to spare), discover two techs
      of one card and choose the options that need no mastering, take the row card needing the
      fewest masterings, spend experience on Production, create a Human when its Birth pays, and
      forage what it needs next (Food, Health at 4 or less, the chain Opportunity, Skill,
      Culture, Morale to Production while it holds cards, Birth), moving along the shortest way
      or scouting; otherwise it plays as the random bot, so every action still occurs. The
      replay invariant (`replay-is-exact`, `saved-state-loads`) is checked after every
      accepted action against the saved state row and by replaying only the action log entries
      added since the last check onto the replay kept so far, which is the same replay of the
      seed and the log; the full load and replay from the seed runs once at each match's end.
      Options: the random bot with other weights (tried: no match ended in 20,000 steps); a
      full replay only every N actions (misses a step between checks).
  29. **Matches to the end, their count and the bots that play them** (MP-08, Q87.14, budget
      `simulated-match-ends`). Settled by the builder of item 12, third part (2026-12-16).
      Matches played to the end: `npm run check` plays 1 match from the dealt start for each
      player count (seed 1), `npm run harness:phase-end` 5 per player count (seeds 1 to 5),
      with every invariant checked after every step and 20 % hostile steps. The budget is
      measured as the most rounds any of them played; a match stops once it has completed the
      budget's rounds without ending, and is named as a problem. This replaces the 300 matches
      of Q87.14: even after the engine read each card text once (tech effects read once per
      tribe view, cards and techs looked up, not searched), a checked match to the end costs
      about 10 to 30 seconds (2 to 4 players), so 300 would take over an hour and a half.
      The bots now plan 95 % of their steps (at 80 % the random steps ended about a fifth of
      the turns early), never forage a hex whose Food cost would leave their units unfed (a
      Birth forage at the Food limit starved a [Human], and a tribe with one [Human] can never
      create another), forage any hex that gives Food or move toward land still face down when
      they know no Food hex, and build, upgrade or rebuild once nothing is left to do with their
      cards. Measured without checks over seeds 1 to 30: 2 players end in 210 to 900 rounds
      (median about 350, about a quarter over 400), 3 players in 178 to 430, 4 players in 220
      to 280. The long 2-player matches are those where both tribes lose a [Human] to hunger in
      their first rounds, on maps with no Food near their start hexes. Options: 300 matches
      split into about 15 commands; matches without per-step checks (the exit criterion asks for
      them); a higher planned share or a different plan.
- **Where:** phase 07 Progress items; `harness/scenarios/settlements.yaml` (3).

## Q88. Which refusal a unit with no move left gets (phase 07, finding F1)

- **From:** the fixer of finding F1, after the browser test "the first player scouts, moves onto
  a turned-up hex and a second move is rejected" failed on GitHub (run 50113048967, 2026-12-17).
- **Question:** a unit that has used its move and tries to move onto a hex it could not enter
  anyway (here: back from one Waterbody or Mountain hex to another, M4.3) was refused with
  `cannot_enter`, because the engine checked the target hex before the used move. The spec
  (U4.2, M4) does not say which refusal comes first, and the map is random, so the browser test
  saw either reason.
- **Solution:** a unit that has used its moves is refused with `no_move_left` before the hex it
  would enter is checked, for moving, scouting with a move and attacking. The player learns the
  reason that holds for every hex, not one that only holds for the hex they picked. Written into
  U4.2 ("A unit that has used its moves is told so, whichever hex it then tries to move onto,
  scout onto or attack."), with three scenarios (`moving.yaml`, `scouting.yaml`, `combat.yaml`,
  required from phase 07). The browser test keeps its intent (a second move is refused for the
  used move) and now passes on every map. Options: keep the engine's order and have the browser
  test pick a move whose way back is never across two Waterbody or Mountain hexes (the test
  cannot tell terrain apart without reading rules, FE-02); accept either reason in the test
  (weakens it). Easy to undo: three reordered checks in `src/rules/`.
- **Where:** `harness/spec/units.md` U4.2; `src/rules/moveUnit.ts`, `scoutHexes.ts`,
  `attackUnit.ts`; the rulebook page (version 1797530584-7229).


## Q89. The used move before an attack's target, and the Influence count from both domestications (phase 07, review R2 and R3)

- **From:** the fixer of review findings R2 and R3 (2026-12-17).
- **Question (R2):** Q88 put `no_move_left` before the hex checks, but an attack still checked
  for an enemy on the hex (`no_enemy_there`) and the settlement choice (`invalid_choice`) before
  the used move. Is an empty hex "a hex it tries to attack" in U4.2?
- **Solution (R2):** yes. U4.2 says "whichever hex", so the spec needs no change: a Warrior or
  Leader that has used its moves is refused with `no_move_left` right after the checks of the
  unit itself and of the neighbouring hex, before the target, the settlement choice and the
  terrain. New scenario "A Warrior that has moved is told it has no move left when it attacks
  a hex with no enemy" (`combat.yaml`, required from phase 07). Options: narrow U4.2 to hexes
  that hold an enemy (the player would then learn a reason that holds only for the hex picked,
  which Q88 chose against). Easy to undo: one reordered check in `src/rules/attackUnit.ts`.
- **Question (R3):** the second domestication raised the stored Influence count at once (Q87.16),
  so settlement Strength (ST3.1) and the end points used the new count before the next morning,
  against TB4.5; building a settlement does not. Q87.16 did not write that exception into the
  spec.
- **Solution (R3):** follow TB4.5, which needs no spec change: the second domestication no longer
  raises the count at once; the next morning's count includes it (`influenceCountOf`), like a
  settlement. This replaces Q87.16's "raises the Influence count shown at once". HARNESS change:
  the scenario "Having both domestications raises the Influence count by 1 and scores 1 victory
  point" checked the count at once, against TB4.5; it now ends both turns and checks the count
  in the next morning (covers TB4.5 too). New scenario "The second domestication raises the
  Influence count only from the next morning" (`settlements.yaml`, required from phase 07). The
  unit test that checked the raise at once now checks the count is kept until the morning.
  Options: write the exception into TB4.5 and ST6.3 (the count, settlement Strength and end
  points would then change mid-turn for domestications only). Easy to undo: one line in
  `src/rules/domesticate.ts` and the two scenarios.
- **Where:** `src/rules/attackUnit.ts`, `src/rules/domesticate.ts`,
  `src/rules/domesticate.test.ts`, `harness/scenarios/combat.yaml`,
  `harness/scenarios/settlements.yaml`, `harness/required.yaml`.

## Q90. The exit criterion's match count and the domestication buttons (phase 07, review R1 and R6)

- **From:** the fixer of review findings R1, R4, R5 and R6 (2026-12-17).
- **Question (R1):** the exit criteria still asked for 100 matches to the end per player count,
  while Q87.29 built 5, and not every 2-player match ends within the budget's 400 rounds (of
  seeds 1 to 30, seed 16 took 409 and seed 7 over 600).
- **Solution (R1):** the exit criterion asks for 5 matches per player count (15 in all), as
  Q87.29 decided, waiting for the owner's approval; Q87.14 is marked replaced by Q87.29. The
  long 2-player seeds are a known gap of the phase; faster bots are left to a later phase.
  Options: 300 matches split into about 15 commands; faster bots before the deploy. Easy to
  undo: the phase file and `SIMULATION_COUNTS`.
- **Question (R6):** the game screen offered Domesticate buttons the server always refuses
  (`not_unlocked`, `not_neighbouring`). Does the view carry what the screen needs to hide them?
- **Solution (R6):** in part. The tribe's view carries `unlocked`, so the screen offers
  domestication only once it is unlocked (FE-02: a hint from data in the view). The view does
  not carry the tribe's domestication range (ST6.4, from its techs), so a neighbouring hex is
  still offered without a range tech and refused with `not_neighbouring`: a known gap for
  phase 08, since adding the range to the view raises `PROTOCOL_VERSION` (AR-10). Options:
  offer only the Human's own hex (hides a legal choice from a tribe with the range tech); add
  the range to the view now. Easy to undo: one condition in the client.
- **Where:** the phase 07 file (Exit criteria, Known gaps); `src/client/DomesticationChoices.tsx`,
  `src/client/GameScreenSettlements.test.tsx`.
  The known gap is closed in phase 08 item 5.1 (Q97): the view carries the tribe's
  domestication range, and the screen offers a neighbouring hex only within it.

## Q91. The starvation browser test on a random map (phase 07, finding F2)

- **From:** the fixer of finding F2 (2026-12-18).
- **Question:** `e2e/tribeBoards.spec.ts` ended 3 turns and expected the first player's Health
  at 0, then Health 6 after the unit was lost. Since the event spots (phase 07) a random map
  changes both: an Easy going hex under a unit gives +1 Food at the end of every turn (E1.5,
  T5.7), so Health reaches 0 a turn later (GitHub rerun: the choice never appeared); an
  Inhospitable hex takes 2 Health per unit on it (E1.4, T5.7), so Health can reach 0 a turn
  earlier, and when it reaches 0 in feeding (T5.6) the events step still follows (T5.11) and the
  unit kept loses 2 more (GitHub first attempt: Health 4 of 8). Is the engine or the test wrong?
- **Solution:** the engine follows the spec; the test assumed a map without event effects. The
  test now ends turns until the first player is asked to choose a unit to lose (at most 8
  rounds; a second player whose Health reaches 0 on the way loses a unit and play goes on), and
  checks Health 6 of 8 while the choice is shown, the moment TB3.3 sets it, instead of after the
  remaining end-of-turn steps. The checks after the choice (1 unit left, the next turn begins)
  are unchanged. Options: start new matches until no start hex lies on an event spot (as
  `eventSpotsOnHexes.ts` does), slower and still tied to today's events; a test-only seed hook
  on the server. Easy to undo: one test file and one helper.
- **Where:** `e2e/tribeBoards.spec.ts`, `e2e/endTurnsUntilHealthIs0.ts`.

## Q92. How long a browser test waits for the match to start (phase 07, finding F3)

- **From:** the fixer of finding F3 (2026-12-18).
- **Question:** on GitHub, `e2e/discoveryCards.spec.ts` "a player takes a card with an ability
  ..." at 2560x1440 failed twice in `startMatch`: the heading "Round 1" did not show within the
  default 5 seconds. The server log's "restarted by the people who run the site" is the room
  restart that `e2e/firstPath.spec.ts` asks for on purpose, once per screen size, not a restart
  of this test's room. Is the start slow, or is something broken?
- **Solution:** nothing is broken; the wait was shorter than the start can take. The player who
  accepts first learns of the start only from the waiting room's next refresh (every
  `WAITING_ROOM_REFRESH_MS`, 3 seconds, Q41), so the default 5 seconds leaves 2 seconds for the
  refresh request, the game connection and the first draw. Measured locally: the second player
  sees Round 1 about 0.2 seconds after accepting, the first player 1.8 to 4.1 seconds after;
  on GitHub's 2-core runner, with the other window drawing the 2560x1440 map, that went past 5
  seconds. The ability test starts up to 15 matches per screen size, so it meets the slowest
  start most often. Browser tests now wait for Round 1 for the refresh interval plus the usual
  5 seconds (`e2e/expectMatchStarted.ts`, used by `startMatch` and by `firstPath.spec.ts`,
  which had the same wait); the check that both players see Round 1 is unchanged. Options: a
  faster refresh once the player has accepted (more Worker requests per visit, against Q41 and
  the budget); a push from the room before the match starts (new server work, Q41 left it for
  later). Easy to undo: one test helper.
- **Where:** `e2e/expectMatchStarted.ts`, `e2e/startMatch.ts`, `e2e/firstPath.spec.ts`.

## Q93. The look before time limits and the site: phases numbered again (2026-12-21)

- **From:** the owner (2026-12-21), after phase 07: build the game screen and the 3D art next,
  before time limits, and number the phases in their new order.
- **Question:** the game screen of the old phase 13 shows parts that only later phases build:
  the time and the away marks (UI2.3, UI2.4, time limits), the chat (UI2.10, rooms), the close
  vote and leaving (UI2.10, saved games), and UI3.1's account, saved-game, history and
  maintenance screens. What does the game screen phase build now, and where do those parts go?
- **Solution:**
  1. **New numbers.** Old 13 and 14 become 08 and 09; old 08 to 12 become 10 to 14; 15 stays.
     Every phase file, the phase table, the milestones, `required.yaml`, `budgets.yaml`,
     `coverage-exceptions.yaml`, `phase-expected-usage.md` and every phase number in this file
     and in the done phases' files now use the new numbers. Milestones: 2 The rules (03–07),
     3 The look (08–09), 4 Time limits and the site (10–14).
  2. **Phase 08 builds what exists now** in the approved design, with room left in the top bar
     and the tribes panel for the time and away marks. Each later phase builds its own part
     straight into the new screen and look: 10 the time and away marks, 11 the account screens,
     12 the chat, 13 the close vote, leaving and the saved-game screens, 14 the history and
     maintenance screens. Phase 14's exit criteria check that every part of UI2 and every screen
     of UI3.1 is built in the game's look.
  3. **The `screens` scenarios** are required by the phase that builds each screen
     (`required.yaml`, per-name phases): the lobby, the waiting room and the game screen in 08;
     the account screens and the expired link in 11; continuing a saved game and the
     end-of-match screen after leaving in 13; the match history and maintenance in 14.
  4. **Q90's known gap** (the domestication range, ST6.4) is now item 5 of phase 08, which was
     the phase it waited for.
  5. **The coverage exceptions** of UI2.3, UI2.4 and UI2.10 name the review of the phase that
     adds each later part, as well as phase 08's.
  Options: keep the old numbers and only change the order (the owner asked for new numbers);
  build the whole UI2 in 08 with empty controls for later features (shows controls that do
  nothing). Easy to undo: plan text and phase numbers.
- **Where:** `docs/plan/README.md`, every `docs/plan/phase-*.md`, `docs/plan/phase-expected-usage.md`,
  `harness/required.yaml` (protected), `harness/budgets.yaml`, `harness/coverage-exceptions.yaml`.

## Q94. What the game screen phase settles before building (phase 08, starter)

- **From:** the starter of phase 08 (2026-12-21), reading the phase file, D1 to D12, `screens.md`
  and the approved design (claude.ai artifact "Dawn of Man game screen", file
  `project/Main.dc.html`).
- **Questions and solutions:**
  1. **The font (D4).** The approved design uses Alegreya SC (weights 500 and 700) for headings
     and Alegreya Sans (400, 500, 700) for text, loaded from Google Fonts; the design tokens
     already name them but no font file is loaded. Solution: those two families, served by the
     site itself from the pinned `@fontsource/alegreya-sc` and `@fontsource/alegreya-sans`
     packages (SIL Open Font License), Latin subset and the named weights only. Options: the
     Google Fonts link of the design (a request to a third party on every page, which sees every
     visitor); font files copied into the repository (no pinned version). Easy to undo: two
     imports and the tokens. The builder records the versions, their age and size (WF-09).
  2. **The icons (D1, D11, UI2.9).** One set of SVG files, drawn new on the original motifs,
     starting from the approved design's drawings and its two-tone resource colours, used by the
     panels, the map and the rules page. The original images (`tools/rulebook/page/icons/`) and
     font are never loaded by the game. The owner sees the icon sheet as a picture with the
     phase's approval, as with the tab icon (D14). Easy to undo: the drawings.
  3. **The settlement outlines.** The design outlines each settlement's hex in its tribe's
     colour ("Settlement borders"); UI2.2 does not list it. Solution: build it, and add it to
     UI2.2 first (a `HARNESS:` commit). Option: leave it out and list the difference in
     `screens.md` (FE-01). Easy to undo: one line of the spec and one drawing.
  4. **The improved amounts, the green border and the Learnings (UI2.2, UI2.6) come from the
     view.** The view did not carry the player's own forage amounts on a hex, whether they hold a
     tech for its food type, or what the tribe has gained for good with its sources; the client
     must not work them out (FE-02, AR-05). Solution: `viewFor` adds them for the viewing seat
     only: each face-up hex its own amounts and the food-type tech mark, and the player's own
     Learnings (what, gain, where from); with the domestication range (ST6.4, Q90) this raises
     `PROTOCOL_VERSION` from 7 to 8 once, and later items of the phase keep 8. The saved format
     does not change. Options: other tribes' Learnings too (reveals more than the screen
     shows). Easy to undo: view fields only.
  5. **The selected hex's picture (UI2.5) before the 3D art.** Until the tiles of phase 09, the
     picture is the hex as the map draws it now, cut to its outline, with its large board;
     phase 09 replaces it with its tile. A known gap of phase 08.
  6. **The rules page (UI3.1).** The rulebook tool also writes the page into the client build,
     served by the Worker's assets at `/rules/` (no Worker code); the game menu and the lobby
     open it. The published rulebook page, made by the same tool, switches to the new icons and
     font too, since D1 and D4 kept the originals only until the new ones existed, and is
     published again. `tools/rulebook/` is protected, so its changes go under the phase's
     approval. Options: a page rendered by the client (a second renderer of the rule files);
     only a link to the published page (outside the site). Easy to undo.
  7. **The card pictures in the Discoveries window (UI2.8, D2)** are the placeholders of
     `docs/rulebook/art/`, served as static files and loaded only when the window opens; they
     count toward `game-assets` (phase 09) and are replaced in phase 15.
- **Where:** phase 08 (Progress items 1, 2, 3, 5, 6, 9), `harness/spec/screens.md` (UI2.2),
  `src/shared/PROTOCOL_VERSION.ts`.

## Q95. The font packages and the design tokens (phase 08, item 1)

- **From:** the builder of phase 08 item 1 (2026-12-21), carrying out Q94.1.
- **Questions and solutions:**
  1. **Dependencies `@fontsource/alegreya-sc` 5.3.1 and `@fontsource/alegreya-sans` 5.3.1**
     (both 2026-12-06, 15 days old, the newest releases; SIL Open Font License), pinned.
     Purpose: the game's font (D4, Q94.1), served by the site itself. Only the Latin files of
     the named weights are imported (Alegreya SC 500 and 700, Alegreya Sans 400, 500 and 700),
     once, from `src/client/main.tsx`. Client bundle: the scripts and styles of the first screen
     grow by under 1 KB to 98.7 KB gzipped of their 200 (`initial-download`); the font files are
     separate assets (woff2, 23.7 to 30.9 KB each, 133 KB for all five) that a browser fetches
     only for a face a page uses, after the text is already shown (`font-display: swap`), so
     `size-limit` does not count them as scripts. Without them: the design's Google Fonts link
     (a third party sees every visitor) or font files copied into the repository (no pinned
     version).
  2. **The design tokens follow the approved design (D12).** `designTokens.css` takes the
     design's colours, the two-tone resource colours, the panel, paper and button colours, type
     sizes, radii and shadows. Three existing values change to the design's: the player colours
     (blue `#4f86c6`, red `#d0533f`, purple `#9a6bc9`, yellow `#e2c34a`), the event spots'
     outline colours (Inhospitable `#ff7a55`, Easy going `#d6ec74`, Plenty `#ffc24a`) and the
     panel background (the design's `rgba(28, 23, 18, 0.94)`). Option: keep the earlier values
     beside the new ones. No spec rule names a colour. Easy to undo: one file.
- **Where:** `package.json`, `src/client/main.tsx`, `src/client/styles/designTokens.css`; every
  screen.

## Q96. The icon set (phase 08, item 2)

- **From:** the builder of phase 08 item 2 (2026-12-21), carrying out Q94.2.
- **Questions and solutions:**
  1. **Which icons, and from where.** 31 SVG files in `src/client/icons/`, each a 24×24 view
     box of paths only: the pieces (Human, Warrior, Leader, Settlement), the counts (Food,
     Health, Action, Influence, Strength), the seven resources, the eleven food and extra types,
     the Experimenting working type (the other working types share the count and resource
     icons; None has none) and the three event spots. The pieces, counts, resources and event
     spots are the approved design's drawings; the food and extra types and Experimenting are
     not in the design and are drawn new in its line style (berries, an apple, a leaf, a pea
     pod, a mushroom, an acorn, a tuber, waves, a mountain, a goat's head, a wheat ear, a
     mortar and pestle). The settlement tent gets the tab icon's crossed poles (D14) and its
     door is cut out; the warrior's eye is cut out. Option: draw only the design's icons and
     leave the types as text. Easy to undo: the drawings.
  2. **Colour.** Every drawing is in one colour (`currentColor`), as in the design; the
     `GameIcon` component colours a count or resource from its design token, light on the dark
     panels (`own-light`) or dark on paper (`own-dark`), and every other icon takes the colour
     around it (`current`). The files hold no colour, so the tokens stay the one place for them
     (FE-08), and item 3.1 and the rules page colour them the same way. Option: colours written
     into each file.
- **Where:** `src/client/icons/`; the icon sheet shown with the phase's approval (Q94.2).

## Q97. The viewing tribe's own part of the view (phase 08, item 5.1)

- **From:** the builder of phase 08 item 5.1 (2026-12-21), carrying out Q94.4 and Q90's known
  gap.
- **Questions and solutions:**
  1. **Where the viewer's own data goes.** The view gets one new field, `own`, built by
     `viewFor` for the viewing seat only: `domesticationRange` (the sum of the tribe's
     "domestication range" techs, the same code `domesticate` uses) and `hexes`, one entry for
     every face-up hex, listed by place like the map's hexes: its own `effect` and
     `hasFoodTypeTech`. The shared part built once for every seat stays as it was, so no hex
     carries a stand-in value for "no viewer". Item 5.2 adds the Learnings to `own`. Option:
     the two hex fields on every face-up hex (the shared part would need stand-in values).
     Easy to undo: view fields only. `PROTOCOL_VERSION` is 8; the save format is unchanged.
  2. **What the own amounts are.** What foraging the hex gives this tribe now, as the engine
     works it out when it forages: the printed amounts with the Leader's and settlement's Food
     bonus and the upgrades' higher costs (`forageEffectOf`), plus every tech forage bonus that
     applies (`techForageGainsOf`), on the tribe's own Birth hex the Birth hex's amounts. Plenty's
     choice is left out (it is chosen when foraging). Traditions and spirit guidance change no
     forage amount in the rules so far, so they add nothing here. Item 3.1 shows in green the
     amounts that differ from the printed ones in the player's favour. Option: only the tech
     bonuses (the board would show a Food amount foraging does not give).
  3. **The food-type tech mark** is set on a hex whose extra type is a food type (Berries,
     Fruits, Leafy Greens, Legumes, Mushrooms, Nuts, Tubers) when the tribe holds a tech whose
     forage bonus names that type ("Berries +1 Food"), whether or not its condition holds.
  4. **The simulator's open-information check** (`tools/simulator/findViewProblems.ts`,
     protected) builds the same `own` part from the state, so the invariant
     `views-show-open-information` checks it after every simulated action, for every seat.
     The leak check (`findLeaks`) is unchanged: the own amounts come from open information
     (every tribe's cards are in the view), so they hide nothing.
  5. **Cost.** The tribe's tech effects are read once per view, not once per hex
     (`techForageGainsOf` takes them as an optional argument), and the hexes keep the shared
     part's place order instead of being sorted again: read per hex, the harness run went past
     its 9-minute limit; now the own part takes about as long to build as the shared part.
- **Where:** `src/rules/ownViewOf.ts`, `ownForageEffectOf.ts`, `hasFoodTypeTech.ts`,
  `domesticationBonusOf.ts`; `src/shared/OwnView.ts`, `OwnHexView.ts`, `PlayerView.ts`,
  `SERVER_MESSAGE_SCHEMA.ts`, `PROTOCOL_VERSION.ts`; `src/client/DomesticationChoices.tsx`;
  `tools/simulator/findViewProblems.ts`.

## Q98. The viewing tribe's Learnings in the view (phase 08, item 5.2)

- **From:** the builder of phase 08 item 5.2 (2026-12-21), carrying out Q94.4 for UI2.6's
  Learnings.
- **Questions and solutions:**
  1. **Shape.** `own.learnings` holds three lists, the design's three groups: `foraging`,
     `bonuses` (abilities and bonuses) and `lasting`. The engine gives data, not sentences; the
     stats panel (item 4.3) words and groups the lines. Options: finished text lines from the
     engine (wording would move into the rules); every tribe's Learnings (Q94.4 says no).
     Easy to undo: view fields only; `PROTOCOL_VERSION` stays 8 (5.1 raised it in this phase).
  2. **Foraging.** One line per kind of hex the techs name (its card wording: a forage type such
     as "Skill" or "Experimenting", an extra or land type such as "Leafy Greens", "Settlement",
     "Your home terrain", "Waterbody food hexes") and per "connected to" condition, with the
     techs' gains summed and every tech listed once for each time it counts (a tech mastered
     twice is listed twice). Lines with the same gain are not merged; the panel may join them.
  3. **Abilities and bonuses.** Every other tech effect, one line per effect text as the card
     says it (brackets resolved), with its techs; a text that holds two effects ("Scouting +1 hex
     and +1 Food") names its tech once. Food limit, resource limit, holding places and "lower
     upkeep level" go to the lasting gains instead.
  4. **Lasting gains**, each with its source: every unlocked part (from the first discovered tech
     that unlocks it, else the mastered age that unlocked it, else a tribe met); the home terrain
     (the tradition Choose home terrain); the limits and the upkeep raised or lowered, one line
     per source (techs, traditions with their adoption count, spirit guidances one by one, the
     age reached, each domestication, the experience box 10's uses), in the order Food limit,
     resource limit, Health limit, holding places, trade range, upkeep level; the traditions Free
     exhaustion and Free recovery; and the domestications. The upkeep lines are the TB7.1 rows
     that do not depend on units, settlements or Strength. Option: only the sums (the spec asks
     where each line came from).
  5. **Cost.** The tech effects are read once per view (`namedTechEffectsOf`), shared by the hex
     amounts and the Learnings; the simulator's open-information check (protected) builds the
     Learnings with the same function. A first version made the harness run about 10 seconds
     longer and `npm run check` went over its 5 minutes; the Learnings are now built without
     sorting or grouping passes, and the hex effects are summed more cheaply (also for the own
     hex amounts), so the harness run is back to its earlier time (check 4.84 minutes).
- **Where:** `src/rules/learningsOf.ts`, `foragingLearningsOf.ts`, `bonusLearningsOf.ts`,
  `lastingLearningsOf.ts`, `changeLearningsOf.ts`, `unlockedLearningsOf.ts`, `hexMatchText.ts`,
  `sumOfHexEffects.ts`, `ownViewOf.ts`; `src/shared/Learnings.ts`, `ForagingLearning.ts`,
  `BonusLearning.ts`, `LastingLearning.ts`, `LearningSource.ts`, `LASTING_CHANGES.ts`,
  `LEARNINGS_SCHEMA.ts`, `HEX_EFFECT_SCHEMA.ts`, `OwnView.ts`; `tools/simulator/findViewProblems.ts`.

## Q99. The hex boards and pieces on the map (phase 08, item 3.1)

- **From:** the builder of phase 08 item 3.1 (2026-12-21), carrying out UI2.2, D6, D11 and
  Q94.3.
- **Questions and solutions:**
  1. **How the boards are drawn.** Each board is an SVG picture built from the view (item 2's
     icon files, the design tokens' colours), turned into a texture on a plane that lies at the
     front of its hex tilted 25 degrees (D6), so it moves with the map; the badges are sprites,
     which always face the camera, so the icons stay upright. The board's numbers are drawn in
     the system's sans-serif font, not Alegreya Sans: a picture made from SVG cannot load the
     page's fonts. Options: drawing on a 2D canvas (could use the font, but every drawing call
     changes the canvas's settings, which the immutable-data lint rule forbids in client code);
     HTML boards laid over the canvas (would have to be moved by hand with the camera). Easy to
     undo: the board's drawing only.
  2. **The board's colours.** The top half is the occupying player's colour, paper when the hex
     is empty; the bottom half a muted yellow (new token `--colour-board-yield`). The numbers are
     dark, and the player's improved ones green on a green highlight, as in the approved design
     (D12), not D6's green "+" and red "-": the design came later and UI2.2 reserves green for
     improvements. The food-type border is the design's green (new token
     `--colour-food-type-tech`). An amount the player's learnings bring to 0 shows "0" in green.
  3. **The strong highlight.** The selected hex keeps its outline (now in the design's selection
     colour); during the player's own turn, when the selected hex holds their own piece, its
     board is also framed in that colour.
  4. **A text alternative for the map.** The map is a picture (`role="img"`), so a visually
     hidden list "Boards on the map" says, for every board, the hex, its food or extra type and
     forage type, what foraging gives the player (improved amounts marked), the food-type tech,
     the pieces with their colour and whether tapped, and whether it is selected. Screen readers
     and browser tests read the boards there. Option: none (the boards could not be checked by
     role and name, as UI2.2's coverage exception asks).
  5. **Protected file: `eslint.config.js`.** The map folder's list of three.js properties that
     `react/no-unknown-property` accepts gains `map`, `toneMapped` and `transparent`, the
     material properties the boards, badges and the softer event outlines set. Without them a
     material could only be given a picture by changing it after it is made, which the
     immutable-data rule forbids. No rule is turned off.
- **Where:** `src/client/map/` (`hexBoardsOf.ts`, `hexBoardSvg.ts`, `pieceBadgeSvg.ts`,
  `HexBoardWithBadges.tsx`, `HexBoardPlane.tsx`, `PieceBadgeSprite.tsx`, `HexRing.tsx`,
  `MapBoardList.tsx`, `useSvgTexture.ts`, `HexTile.tsx`, `EventSpotOutline.tsx`),
  `src/client/styles/designTokens.css`, `eslint.config.js`, `harness/spec/screens.md` (UI2.2).

## Q100. The map's camera (phase 08, item 3.2)

- **From:** the builder of phase 08 item 3.2 (2026-12-21), carrying out UI2.2's zoom, whole
  island and dragging.
- **Questions and solutions:**
  1. **How far the map zooms.** Each button press or wheel notch zooms by a quarter (×1.25 in,
     ÷1.25 out), from 0.7 to 4 times the whole-island view; the wheel zooms around the point
     under the pointer, the buttons around the map's middle. The design zooms from 0.7 to 2.2 in
     steps of 0.3; 4 lets the hex boards (small on a hex with a piece) be read. Option: the
     design's 2.2. Easy to undo: two numbers in `zoomCamera.ts` and `useMapCamera.ts`.
  2. **When a drag is a drag.** A press that moves 4 px or more before it is let go moves the
     map and chooses no hex; a shorter movement is a click. Option: any movement (a shaky click
     would then choose nothing).
  3. **Where the buttons are.** Bottom left of the map, one above the other, 44×44 px, as in the
     design, in a group named "Map view". The map stays where the player left it across views;
     "Show the whole island" brings it back.
- **Where:** `src/client/map/` (`useMapCamera.ts`, `zoomCamera.ts`, `MapCameraControls.tsx`,
  `FitScene.tsx`, `GameMap.tsx`).

## Q101. The selected hex panel and the bottom bar (phase 08, item 4.2)

- **From:** the builder of phase 08 item 4.2 (2026-12-22), carrying out UI2.5 and UI2.7 and
  moving the existing action controls into them.
- **Questions and solutions:**
  1. **Which actions go where.** The selected hex panel (left column, below the tribes panel,
     shown while one of the player's units is selected) holds the hex, its picture with the
     large board, the "Hex board" rows it showed before, the pieces on the hex ("On this hex")
     and every action taken from that hex, as before in one group: Forage the land, Hunt, Train,
     Attack, Settlement, Domesticate, Exhaust and Recover, Create, Trade, with their give-up and
     Plenty fields (`UnitActions`, unchanged). The bottom bar holds the selected unit ("Selected
     ..."), Your units, Move to and Scout (or the scouting steps, or the player's waiting choice,
     or the notice of another player's), Discoveries, Traditions and End turn. The design puts
     Move, Scout, Attack, Create and Trade in the bottom bar; Attack, Create and Trade stay with
     the hex's actions because they share its give-up and Plenty choices. Option: split them out
     and lift those choices. Easy to undo: which component renders where in `GameBoard`.
  2. **The bottom bar's height.** It stays 88 px (the design's); controls that do not fit (many
     units, a waiting choice with many buttons) scroll inside the bar. Option: a taller bar
     whenever a choice waits.
  3. **Discoveries and Traditions until item 6.** Each button opens its part (the card row; the
     traditions and spirit guidance) in the right panel, one at a time, with `aria-expanded`;
     item 6 turns them into windows. The Discoveries button shows the holding places used as
     "1/3", so its name is "Discoveries 1/3". The card row is now shown only while Discoveries is
     open, so the browser tests' card helpers open it first (`e2e/openDiscoveries.ts`).
  4. **Board and tribe actions.** Discover, Master, the abilities and the board actions
     (Influence into craft, experience, clearing the marks) stay on the player's board in the
     right panel, which item 4.3 turns into the stats panel and item 6 splits with the
     Discoveries window.
  5. **The hex's picture.** Until 09's tiles (Q94.5) it is the hex as the map draws it: a hexagon
     in its land colour outlined in the selection colour, with item 3.1's board drawn large over
     its front (`hexBoardSvg`), the board's text as the picture's accessible name.
  6. **The right panel scrolls with nothing to focus (protected file).** With Traditions moved
     to the bottom bar, the right panel can overflow with no control in it (another tribe's
     board, the player's own board during their waiting choice or after the match), and axe's
     `scrollable-region-focusable` fails: a keyboard user could not scroll it. The panel
     (`<aside>` "Tribes and actions") takes `tabIndex={0}`, and `eslint.config.js` allows
     `tabIndex` on `aside` in `src/client/` through `jsx-a11y/no-noninteractive-tabindex`'s own
     `tags` option; nothing is turned off. Options: an always-present button in the panel; a
     scroll container inside it (the rule refuses `tabIndex` on a `div` too). Easy to undo:
     one entry in `eslint.config.js`.
- **Where:** `src/client/` (`GameBoard.tsx`, `BottomBar.tsx`, `SelectedHexPanel.tsx`,
  `SelectedHexPicture.tsx`, `HexUnitList.tsx`, `SelectedUnitSummary.tsx`, `UnitControls.tsx`,
  `TraditionsWindow.tsx`, `GameScreen.module.css`), `e2e/openDiscoveries.ts`.

## Q102. The stats panel and the Learnings (phase 08, item 4.3)

- **From:** the builder of phase 08 item 4.3 (2026-12-22), carrying out UI2.6.
- **Questions and solutions:**
  1. **Which tribe the panel shows.** The right panel stays the board of the tribe chosen in the
     tribes panel (the player's own by default; "Your board" or "<name>'s board"), laid out as
     the design's stats panel: victory points and end points, Food and Health as meters against
     their limits, the counts as tiles with their icons, every other row of the board as before,
     the resources as seven icons in their colours with their numbers, the units as chips. The
     Learnings show only on the player's own board: the view holds them for the viewing seat
     only (Q98). Option: a panel for the own tribe only, other boards in a window (item 6 may
     still do that). Easy to undo: `TribeBoard`, `BoardTracks`, `StatsPanel.module.css`.
  2. **Every row kept.** Every row the board showed before stays in the "Tracks" list with the
     same name and value and in the same order, so nothing a test reads changes; the design's
     placement comes from a grid (victory points wide, tiles three to a row, meters and long
     lines across). Option: the design's exact order (Age beside the victory points), which
     would change the order the tests read.
  3. **Learnings wording.** Three groups, Foraging, Abilities and bonuses, Lasting, each line a
     name, the gain and, visible below it, where it came from ("From Walking Upright, Digging",
     "Tradition Better storage, 2 times", "Spirit guidance 3", "Age 1", "Meeting another tribe",
     "Experience box 10"); a domestication says "Domestication". The design shows the source
     only as a tooltip; the spec asks that each line says it, so it is written out. Foraging
     lines with the same gain and condition are joined ("Leafy Greens, Berries: +1 Food"), a
     tech counted twice reads "(twice)". With nothing learned yet: "Nothing learned for good
     yet." Easy to undo: `learningGroupsOf` and its helpers.
  4. **Icon text.** The icons' inline markup is written without whitespace between its tags, so
     an icon adds no text to the element it sits in (a test reading a row's text read the
     icon's line breaks).
- **Where:** `src/client/` (`TribeBoard.tsx`, `BoardTracks.tsx`, `TrackRow.ts`,
  `tribeBoardRows.ts`, `TribeHoldings.tsx`, `LearningsList.tsx`, `learningGroupsOf.ts`,
  `lastingLearningLine.ts`, `learningSourceText.ts`, `techListText.ts`, `LearningGroup.ts`,
  `LearningLine.ts`, `StatsPanel.module.css`, `icons/gameIconMarkup.ts`,
  `GameScreenStats.test.tsx`).

## Q103. The Discoveries and Traditions windows and the game menu (phase 08, item 6)

- **From:** the builder of phase 08 item 6 (2026-12-22), carrying out UI2.8, UI2.10 (the rules)
  and Q94.7.
- **Questions and solutions:**
  1. **What a window is.** Discoveries, Traditions and the game menu are windows over the whole
     game screen, as in the design: a dimmed layer, a titled box ("Discoveries", "Traditions",
     "Game menu") with a Close button, closed also by Escape; while one is open, Tab keeps focus
     inside it, and on closing focus goes back to the button that opened it (FE-06). One is open
     at a time. The connection and pending notices and a rejection, which sit in the right panel,
     show inside the open window instead, so a rejected action in a window is seen and dismissed
     there. Option: windows that leave the rest of the screen usable (no dimmed layer), which the
     design does not show. Easy to undo: `GameDialog`, `useDialogFocus`.
  2. **What moves into Discoveries.** The card row with Take card and its give-up choice, the
     player's own Cards held with their techs, Discover techs, Mastering, and Complete cards
     leave the right panel for the Discoveries window. Another tribe's board keeps its Cards held
     (with Steal card) and Complete cards, since stealing is chosen from that board. The
     abilities and the board actions stay in the right panel (they are not about cards in the
     spec's UI2.8). Option: the abilities in the window too. Easy to undo.
  3. **The card pictures (Q94.7, D2).** Each tech in the Discoveries window shows its picture
     from `docs/rulebook/art/c<card>.jpg` (three techs stacked in one file, as the rulebook page
     reads them), named by the tech for screen readers. The client build takes the files from
     that folder through Vite (`import.meta.glob`, `?url`) and emits them as static files with
     hashed names; nothing is copied into the repository, the initial download carries only
     their names, and a picture loads only when the window that shows it opens. Other tribes'
     boards show no pictures. Option: copy the folder into `public/` (a second copy in git).
     Easy to undo: `cardPictureUrl`, `CardPicture`.
  4. **The game menu.** A "Menu" button at the right of the top bar (in the slot phase 10's time
     shares) opens the "Game menu" window: a list holding one link, "Rules", to `/rules/` in a
     new tab (item 9 makes the page). Phases 12 and 13 add the chat, the close vote and leaving
     as more items of that list. The design also has a separate Rules link beside the menu; it is
     left out, since UI2.10 puts the rules in the menu. Option: both. Easy to undo.
- **Where:** `src/client/` (`GameDialog.tsx`, `GameDialog.module.css`, `useDialogFocus.ts`,
  `DiscoveriesWindow.tsx`, `TraditionsWindow.tsx`, `GameMenu.tsx`, `OpenGameWindow.tsx`,
  `useGameWindow.ts`, `GameMessages.tsx`, `CardPicture.tsx`, `cardPictureUrl.ts`,
  `CardTechList.tsx`, `TribeBoard.tsx`, `TurnBar.tsx`), the client tests and `e2e/` helpers.

## Q104. The lobby, the waiting room, the end-of-match notice and the too-small message (phase 08, item 7)

- **From:** the builder of phase 08 item 7 (2026-12-22), carrying out UI3.1 (these screens in the
  game's look) and UI1.2; the design (D12) draws only the game screen, so Claude designs these.
- **Questions and solutions:**
  1. **The look.** Every site screen is a panel of the game screen's kind (the translucent panel
     colour, the window radius and shadow) on the dark ground with a soft light at the top; the
     site's heading "Dawn of Man" carries the tent icon (D14) in Alegreya SC; titles in Alegreya
     SC, small upper-case labels over the fields, the game's primary button colour for the main
     action of each form (Create room, Join room, Accept), the game's plain button for links.
     The shared styles are in `site.module.css`; nothing a screen does changes. Easy to undo.
  2. **The lobby.** "Create a room" and "Join a room" are two cards side by side, each with one
     line saying what it does (a new line for Join); "Playing as" has the Human icon. A "Rules"
     link at the top right opens `/rules/` (item 9) in a new tab, as the game menu's link does.
     Option: the link in the site's header for every screen. Easy to undo.
  3. **The waiting room.** The room code is large in the heading colour inside a card with its
     instruction; each player is a row with the Human icon and an "Accepted" chip in the improved
     green. Easy to undo.
  4. **The end-of-match notice.** Until 13's end-of-match screen (HI1, RM4.3), the notice "The
     match is over" stays in the game screen's right panel, now first in it (above the board),
     framed in the primary button colour with the Influence icon, so a player sees it without
     scrolling. Option: a window over the screen, which would block the board the players may
     still want to read. Easy to undo.
  5. **The too-small message.** The same panel with the tent icon, the heading and the text
     unchanged; still the page's only heading (UI1.2). Easy to undo.
- **Where:** `src/client/` (`site.module.css`, `Lobby.tsx`, `Lobby.module.css`,
  `CreateRoomForm.tsx`, `JoinRoomForm.tsx`, `WaitingRoom.tsx`, `WaitingRoom.module.css`,
  `StartQuestion.tsx`, `SiteScreens.tsx`, `SiteScreens.module.css`, `App.tsx`,
  `App.module.css`, `EndOfMatchNotice.tsx`, `EndOfMatchNotice.module.css`, `GameBoard.tsx`,
  `RULES_PAGE_PATH.ts`, `GameMenu.tsx`), `SiteScreens.test.tsx`.

## Q105. The rules page on the site (phase 08, item 9)

- **From:** the builder of phase 08 item 9 (2026-12-22), carrying out Q94.6 and UI3.1 (the rules
  page).
- **Questions and solutions:**
  1. **How the page reaches the site.** A Vite plugin (`tools/rulebook/rulesPagePlugin.ts`, used
     by `vite.config.ts`) writes the rulebook page into `dist/client/rules/` at the end of every
     client build, with the card pictures (`art/`) and the map design pictures (`design/`)
     beside it, so `npm run build`, `npm run dev` and `npm run size` all serve it at `/rules/`
     through the Worker's assets; no script of `check` changes and no Worker code is added. It is
     the same page as the published rulebook, byte for byte. Options: a separate step in each
     build script (three scripts, one of them a check step); a page rendered by the client.
     Easy to undo.
  2. **The icons.** The rulebook draws the unit and resource icons from item 2's SVG files as
     CSS masks, each resource in its own colour from the design tokens (the dark tone on the
     light page, the light tone in the dark theme; units in the text colour), instead of the
     original PNGs. Easy to undo.
  3. **The font.** Alegreya SC (500, 700) for the headings and Alegreya Sans (400, 400 italic,
     500, 700) for the text, embedded from the pinned `@fontsource` packages, replace the
     original display font and the Google Fonts link; the page loads nothing from other sites.
     The headings are set at weight 500 (the original font had one weight). Font stacks come
     from `designTokens.css`. The original icons (`tools/rulebook/page/icons/`) and font
     (`tools/rulebook/page/font.ttf`) are deleted; nothing else used them. Easy to undo (git).
  4. **The pictures twice in the deploy.** The card pictures are now served twice: hashed for
     the Discoveries window (item 6) and under `/rules/art/` for the rules page (about 3.1 MB
     more in the deploy, no budget measures it; the game screen still loads only its own copy).
     Option: the rules page pointing at the hashed names (the page would then differ from the
     published one). Easy to undo.
  5. **The published rulebook** was republished with the new page (version 1797937402-c919);
     `docs/rulebook/published.json` records it.
- **Where:** `tools/rulebook/` (`readPageAssets.ts`, `readDesignTokens.ts`, `RULEBOOK_PATHS.ts`,
  `renderPageHead.ts`, `page/style.css`, `writeRulesPageToSite.ts`, `rulesPagePlugin.ts`,
  `buildRulebookPage.test.ts`), `vite.config.ts`, `e2e/rulesPage.spec.ts`,
  `docs/rulebook/published.json`.

## Q106. The browser tests on the new screen (phase 08, item 8)

- **From:** the builder of phase 08 item 8 (2026-12-22), carrying out UI1.2's and UI1.4's
  approved exceptions.
- **Questions and solutions:**
  1. **The rules page is a page too.** UI1.2 says every page shows only the larger-screen
     message under 1280 pixels wide; the rules page at `/rules/` (item 9) is a static page and
     showed the rulebook at any width. The site's copy now carries the same message as the app
     (same heading and text, the threshold from `MIN_SCREEN_WIDTH`) and hides everything else
     below 1280 pixels with a CSS media query (`tools/rulebook/withLargerScreenMessage.ts`,
     used by `writeRulesPageToSite.ts`). The published rulebook is left as it is, so it stays
     readable at any width in claude.ai; the site's copy is no longer byte for byte the
     published page (Q105.1), it differs only by that message. Options: leave the rules page
     out of UI1.2 (a spec change); the message in the published page too. Easy to undo.
  2. **What counts as clickable** for UI1.4: links, buttons, form fields, `summary` and the
     elements with a button, link, tab, checkbox, radio, menu item or option role that are shown;
     a field inside a `label` is measured by its label, which is what the player clicks. The
     hexes on the map are drawn in the canvas and are not measured (the canvas has no element
     per hex); the panels name every hex action as a button, and those are measured. Measured at
     1280×720 on the lobby, the waiting room with two players (its Accept button), and the game
     screen with a unit selected and each window (Discoveries, Traditions, Game menu) open.
     Easy to undo.
  3. **Which pages UI1.2's test opens:** the lobby (`firstPage.spec.ts`, as before), the waiting
     room, the game screen (the window narrowed to 1279 pixels and widened again, the screen
     returning) and the rules page (`largerScreenMessage.spec.ts`). Easy to undo.
  4. **The whole browser suite no longer fits one GitHub job.** The first push of the phase ran
     the 36 browser tests (12 per screen size) on one worker and was cancelled at the job's
     20-minute limit (run 51042739513; phase 07's whole suite took 15 minutes). The browser
     tests now run as three jobs, one per screen size (`--project`), each with the same 20-minute
     limit, and print one line per test (`--reporter=list`) so a cancelled job still shows how far
     it got. Options: raise the job's limit (rejected: a limit raised to get green, WF-06); two
     workers per job (FE-12: a 2-core runner overloads `workerd`). Costs about 3 more minutes
     of GitHub Actions per push for the extra setups. Easy to undo.
  5. **The map draws only when something changes.** At 2560×1440 on GitHub the first-path test
     once waited three minutes to click a button (the second run with the split jobs); the map's
     canvas redrew 60 times a second in each player's window, which on a runner without a
     graphics card takes most of the CPU. The map's `Canvas` now uses `frameloop="demand"`: it
     draws when the view, the selection, the camera, a picture or the window size changes,
     which is every case in which it changes (nothing on it moves by itself). Locally the
     first-path and forage tests at 2560×1440 went from 1.3 minutes to 44 seconds together.
     Option: keep drawing every frame and give the tests more time (rejected, WF-06). Easy to
     undo.
- **Where:** `src/client/map/GameMap.tsx`, `.github/workflows/check.yml`, `tools/rulebook/withLargerScreenMessage.ts` (with its test),
  `tools/rulebook/writeRulesPageToSite.ts`, `e2e/largerScreenMessage.spec.ts`,
  `e2e/clickTargets.spec.ts`, `e2e/clickTargetsUnder24Pixels.ts`,
  `e2e/expectOnlyLargerScreenMessage.ts`; `e2e/startMatch.ts` now uses `createRoom`, `joinRoom`
  and `acceptMatch`, so a test can stop in the waiting room.

## Q107. The game screen's size and the check's time (phase 08, item 10)

- **From:** the builder of phase 08 item 10 (2026-12-22), adding the check of the budget
  `game-screen-code` and bringing `npm run check` back under its 5 minutes.
- **Questions and solutions:**
  1. **What "loaded when a match opens" counts.** The game screen's panels, windows and store
     are in the first download (the client is one bundle with the map split off), so
     `game-screen-code` measures every script and style a match needs: the first download and
     everything it loads lazily (the map with Three.js and React Three Fiber, and its styles),
     gzipped; fonts and the card pictures are not scripts or styles (the pictures count toward
     `game-assets`). Measured today: 357.2 KB of 600 (the first download alone 114.5 of 200).
     Options: only the lazily loaded part (243 KB; it would leave the game screen's own panels
     unmeasured); split the panels into their own lazy chunk (a client change nobody asked for).
     Easy to undo.
  2. **The check took 5.72 minutes on a quiet machine** (no browser tests, nothing on port
     8787), of which the harness run took 216 s, 174 s of it the simulated matches played one
     after another. The simulator now plays its matches on worker threads, one per processor
     (`simulateInParallel`); every match, invariant, measurement and problem is the same as
     before, and the server-CPU-per-action timings still run alone after the matches, so other
     matches cannot slow them (TE-09). The harness run took 83 s afterwards. The worker loads
     the TypeScript sources with Node's own type stripping and a resolve hook that adds `.ts`
     to the sources' extensionless imports (`resolveExtensionlessImports`), so no new
     dependency is needed. Options: fewer simulated matches (rejected: it takes out what the
     check checks, WF-06); a higher limit (rejected, WF-06); a TypeScript loader package such as
     `tsx` (a new dependency). Easy to undo.
  3. **Screenshots through `checkScreen`.** The first-path test takes the lobby, waiting room
     and game screen screenshots through `checkScreen`, which adds the no-horizontal-scrolling
     check (FE-05, UI1.3) to its accessibility check, at all three sizes. Easy to undo.
- **Where:** `.size-limit.js`, `tools/check/measureBundleSizes.ts` (was
  `measureInitialDownload.ts`), `tools/check/checkTool.ts`, `tools/harness/createHarnessSetup.ts`,
  `tools/harness/runProjectChecks.ts`, `tools/simulator/runSimulation.ts`,
  `tools/simulator/simulateInParallel.ts`, `tools/simulator/simulationWorker.ts`,
  `tools/simulator/resolveExtensionlessImports.ts`, `tools/simulator/SIMULATION_OPTIONS_SCHEMA.ts`,
  `tools/simulator/matchesToEndOptions.ts` (was `playMatchesToEnd.ts`), `e2e/firstPath.spec.ts`.

## Q108. The layout and the map after the phase review (phase 08, findings R2, R3, R10, R12, R13)

- **From:** the fixer of phase 08's review findings, group A (2026-12-22).
- **Questions and solutions:**
  1. **The bottom bar cannot show every choice whole at 1280×720** (R2, UI1.3). A tribe can
     have 6 units and a unit up to 6 places to move to, and at 1280 pixels the bar has room
     for about 380 pixels of choices beside Discoveries, Traditions and End turn. The
     "Selected" summary now stays at the bar's left and never scrolls; the choices (Your
     units, Move to, Scout, the scouting steps, a waiting choice) are smaller buttons that
     wrap into two rows, and only what does not fit in two rows scrolls inside the bar. Below
     1920 pixels the bar's own buttons are narrower. UI1.3 says so (a `HARNESS:` commit):
     the deviation is written into the spec. Options: Your units into the tribes panel and
     Move to into the selected hex panel (the bar would no longer show the selected unit's
     actions, UI2.7); a bar that grows taller (it would cover the panels and the camera
     buttons). Differs from the design, whose bar holds one row of action buttons with their
     costs. Easy to undo.
  2. **The whole island fits the room between the panels** (R3, UI2.2). The map measures a
     hidden element placed by the layout tokens (`.mapRoom`, the window minus the top bar,
     the bottom bar, the tribes column and the stats panel, scaled like the panels), fits the
     island to it and centres it there; the zoom buttons and the wheel zoom around that room.
     Options: the panels' sizes repeated as numbers in the map's code (they would drift from
     `designTokens.css`). Easy to undo.
  3. **A keyboard player moves the map with four pan buttons** (R13, FE-06). "Pan up", "Pan
     left", "Pan right" and "Pan down" (120 pixels a press) sit in the group "Map view" as a
     pad around "Show the whole island", with "Zoom in" and "Zoom out" beside it. Options:
     arrow keys while the map has focus (the map is a picture, `role="img"`, and would have to
     become a focusable control). Differs from the design, which has only the three buttons.
     Easy to undo.
  4. **The stats panel fits at 1920×1080 at the start of a match** (R12, UI1.3). The track
     tiles are 4 to a row (the design shows 3 count tiles), with less padding; the settlements,
     lost settlements and domestications are one line each; the board actions are a grid:
     Turn 1 Influence into craft and Clear the marks side by side (Clear the marks now comes
     before the give-up choice), the give-up choice on one line and the experience boxes 4 to
     a row as in the design (2 on the narrow panel below 1920 pixels). Every row, text and
     control is kept. Later in a match the Learnings and the abilities grow, and the panel then
     scrolls inside, as before. Options: the design's grid for the experience boxes alone (the
     panel still scrolled by about 200 pixels). Easy to undo.
  5. **A selected board whose food type the player has a tech for shows both borders** (R10,
     UI2.2): the selection colour as the outer frame and the green food-type-tech border inside
     it, as the design draws them. Easy to undo.
- **Where:** `harness/spec/screens.md` (UI1.3), `src/client/GameScreen.module.css`,
  `src/client/UnitControls.tsx`, `src/client/map/` (`GameMap.tsx`, `FitScene.tsx`,
  `useMapRoom.ts`, `MapRoom.ts`, `useMapCamera.ts`, `MapCameraControl.ts`,
  `MapCameraControls.tsx` and its styles, `hexBoardSvg.ts`), `src/client/StatsPanel.module.css`,
  `src/client/TribeBoard.tsx`, `src/client/BoardActions.tsx`, `src/client/SettlementHoldings.tsx`.

## Q109. Selection and the player's amounts after the phase review (phase 08, findings R4, R5, R9)

- **From:** the fixer of phase 08's review findings, group B (2026-12-22).
- **Questions and solutions:**
  1. **The player selects their own settlement** (R4, UI2.2, UI2.7). A hex with one of the
     player's own units or settlements is selected by a click on the map or by a button in the
     bottom bar's new list "Your settlements" (shown once the tribe has a settlement), so a
     keyboard player reaches it too. A selected settlement shows in the bar's "Selected"
     summary ("village on Hex 12, Meadows", the stats panel's wording), is highlighted on the
     map during the player's own turn, and opens the selected hex panel with its picture, board
     and "On this hex". A settlement has no action of its own in the rules (building,
     upgrading, rebuilding, Create and the city's foraging all go through a unit or happen at
     the turn's end), so the panel shows no unit actions and the bar no Move to or Scout while a
     settlement without a unit is selected; a hex with both a unit and a settlement selects the
     unit. The summary with nothing selected now reads "Nothing" (was "No unit"). Options:
     change UI2.2 and UI2.7 to units only (the spec and the design both name the settlement);
     settlement buttons in the stats panel's Settlements line (another tribe's board shows
     there too). Easy to undo.
  2. **The hex boards' green numbers** (R9, UI2.2). The view's own amounts (Q97.2) are what
     foraging gives the player now, the Leader's and settlements' Food bonus included, and the
     view cannot tell a tech's gain from those bonuses without a new view field and a client
     that knows which bonus is which. UI2.2 is changed to say what the board shows (a
     `HARNESS:` commit): every number is what foraging gives the player now, with their techs,
     their Leader's and settlements' Food bonus and their upgrades' higher costs, and a number
     better than the printed one is green. Traditions and spirit guidance change no forage
     amount in the rules so far (Q97.2). Options: a view field with the techs' gains alone
     (green only for those; the board would then show a Food amount foraging does not give, or
     the Leader's bonus in plain colour beside a tech's in green). Easy to undo.
  3. **"Foraging gives" in the selected hex panel** (R5, UI2.5) shows the player's own amounts
     from the view, the same numbers as the large board above it, not the printed effect. The
     browser test `unitActions.spec.ts` reads this row to find a hex a new tribe can pay for;
     with the player's own costs that reading is more exact, and the test means the same.
- **Where:** `harness/spec/screens.md` (UI2.2), `src/client/chooseHex.ts`,
  `useGameChoices.ts`, `isSelectableHex.ts`, `mySettlements.ts`, `settlementText.ts`,
  `SettlementChoiceList.tsx`, `UnitControls.tsx`, `SelectedUnitSummary.tsx`,
  `SelectedHexPanel.tsx`. Differences from the design kept: the bar's "Your settlements" list
  (the design selects settlements on the map only); a selected settlement's panel and bar show
  no actions (the design draws action buttons for the selected piece).

## Q110. Browser tests of the map, the panels and the rules page (phase 08, findings R6, R7)

- **From:** the fixer of phase 08's review findings, group C (2026-12-22).
- **Questions and solutions:**
  1. **The rules page's rule references were under 24×24 pixels** (R7, UI1.4). With the rules
     page in the click-target test, 544 links failed, every one a rule number in running text
     ("T2.1", 13 to 35 pixels wide, 16 high); the search field, the theme toggle and the section
     links passed. The site's copy of the page now gets one more style rule
     (`withRuleReferenceTargets.ts`, beside `withLargerScreenMessage.ts`): every link to a rule
     outside the section bar is an inline block at least 24×24 pixels, so the line height does
     not change and a short number gets a little room around it. The published rulebook
     artifact is unchanged, as with the larger-screen message (Q106). Options: exempt links in
     running text, as WCAG 2.5.8 does (a change to UI1.4, written into the spec first); the same
     style in the rulebook itself (the artifact republished). Easy to undo.
  2. **The rules page through `checkScreen`** (R7): the lobby's test of the Rules link scrolls
     the opened page back to its top and checks it (no horizontal scrolling, axe, a screenshot
     `rules-page` at each size in `harness/screens/rulesPage.spec.ts/`). Axe found nothing.
  3. **The map and panels in a real browser** (R6, UI2.2, UI2.5, UI2.6): a new
     `e2e/mapView.spec.ts` reads the Learnings region at a match's start ("Nothing learned for
     good yet."; the match is random, and a discovered tech does not always add a Learning, so
     a Learning's text stays with the jsdom tests), presses every button in "Map view" (Zoom in
     twice, Zoom out, the four pan buttons, Show the whole island) and checks each changes the
     map's picture and the last brings back the first picture exactly (the camera buttons masked
     and the mouse moved off them, so a hover does not count as a change), then selects a unit
     and checks that the selected hex picture's name holds the panel's name, food or extra type,
     forage type and "Foraging gives" amounts, and that "Boards on the map" has the same line
     for that hex followed by "selected".
- **Where:** `e2e/mapView.spec.ts`, `e2e/rulesPage.spec.ts`, `e2e/clickTargets.spec.ts`,
  `tools/rulebook/withRuleReferenceTargets.ts` (protected), `writeRulesPageToSite.ts`
  (protected). No difference from the design for fixer D's list: the rules page has no
  approved design.

## Q111. The game screen's differences from the design, and the records (phase 08, findings R1, R8, R11)

- **From:** the fixer of phase 08's review findings, group D (2026-12-22).
- **Questions and solutions:**
  1. **The differences from the approved design** (R1, UI2.1, FE-01, WF-03). `screens.md` now
     lists them under UI2.1, in two groups: where the spec wins (the rules only in the game
     menu, Q103.4; each Learning's source written out, Q102.3; the boards' numbers with the
     Leader's and settlements' bonus, Q109.2; no action buttons for a selected settlement,
     Q109.1; the stats panel showing a chosen tribe, Q102.1; the bar's two rows, Q108.1), and
     the deviations kept on purpose, each written into the spec there: the hex's actions in the
     selected hex panel (Q101.1) and the bar's "Your units" and "Your settlements" (Q109.1); the
     zoom to 4 (Q100.1) and the pan buttons (Q108.3); the boards' system font (Q99.1); the
     stats panel's row order, tiles 4 to a row and holdings as lines (Q102.2, Q108.4; Q108.4's
     experience boxes and board actions in a grid now follow the design). UI2.6 now says the
     panel may show another tribe the player chooses, without its Learnings (it said the own
     tribe only). Five differences no earlier entry recorded are decided here and kept:
     - The action buttons carry no cost line: the costs depend on the tribe's techs, upgrades
       and the state, the client does not work out rules (FE-02), and the view carries no cost.
       Option: a cost per action in the view (a protocol change). Easy to undo.
     - The "Selected" summary is one line (piece, hex, tapped or new), without the design's
       second line (the hex's food type and forage), which the selected hex panel shows beside
       it. Easy to undo.
     - The Traditions button carries no count: the design does not say what its "2" counts, and
       UI2.7 names a count only for Discoveries. Option: the number of traditions adopted. Easy to
       undo.
     - The menu button reads "Menu" instead of the design's three-line icon, so it is named the
       same for every player. Easy to undo.
     - Each tribe's line in the tribes panel also counts its end points, as before the design,
       since they decide the match at its end. Easy to undo.
     No difference was fixed to the design instead.
  2. **Q93's renumbering of `harness/required.yaml`** (R8, TE-04, WF-05). Commit d8eb73b
     (2026-12-21) changed the protected file on master before this phase's branch: every entry
     after phase 07 took its phase's new number, and the `screens` scenarios of the old phase 13
     (new 08) were split by the phase that builds each screen (11, 13, 14). The owner asked for
     the new order and numbers (Q93), but approved no list naming the file: phase 07's
     approvals are of 2026-12-18, and `npm run protected` still lists it. It goes under this
     phase's approval. No name left the list, and no entry of a done or running phase moved:
     every entry moved was of a phase not started, and each scenario moved out of the game
     screen's group now waits for the phase that builds its screen.
  3. **The "has left" mark** (R11, UI2.4). The tribes panel shows no mark for a tribe that has
     left: the view has no such field yet, and leaving (SV4) is phase 13. It is a known gap of
     phase 08 and an exception in its Covers, and phase 13 builds it with the screen of a player
     who left.
- **Where:** `harness/spec/screens.md` (UI2.1, UI2.6), `docs/plan/phase-08-game-screen-and-icons.md`
  (Covers, Known gaps, For the owner's approval), `docs/plan/phase-13-saved-games-and-leaving.md`
  (Builds 5).

## Q112. Phase 09's open points: the art pipeline, the models in the client, and the domestication's hex

- **From:** the starter of phase 09 (2026-12-22), reading the phase file, D3 and D6 to D9,
  UI2.1, UI2.2, ST6, `docs/stack.md` "Art pipeline" and the client's map code.
- **Questions and solutions:**
  1. **Where a domestication stands** (D9, ST6.1, UI2.2; **hard to undo**). D9 draws a pen with
     animals and a field of grain on the map, but the engine keeps only which domestications a
     tribe has (`Tribe.domesticated`), not their hex, so the client cannot place them. Solution:
     the engine records the hex the domestication was made on (the intent's `at`), the tribe view
     carries it (`domesticated` becomes a list of kind and hex), and the map shows the tribe's
     pen or field on that hex, in the tribe's colour; the hex's board then counts as occupied
     (small, at the front edge, D6). The spec gets it first: ST6.1 says the domestication stays
     on the hex it was made on, UI2.2 says the map shows it there. A domestication's hex is shown
     to every player, like settlements and units (`tribeViewOf` filters neither). Options: show
     the pen and field only in the panels (D9 not built on the map); place them beside the
     tribe's first settlement (a place the rules do not give). Hard to undo: the saved state
     changes (`SAVE_SCHEMA_VERSION` 6 to 7, so unfinished matches saved before the deploy close
     on load, AR-09, allowed before version 1) and the view changes (`PROTOCOL_VERSION` 8 to 9,
     AR-10).
  2. **Model files.** The Blender scripts export the models as `.glb` into `public/models/`, a
     few files grouped by kind (tiles, units, settlements), and the `.glb` files are committed:
     GitHub's check and the deploy do not run Blender. The scripts can rebuild every file from
     the repository. Option: build them in CI (Blender on every runner, minutes per run). Easy to
     undo.
  3. **Tribe colours.** Each piece is modelled once, with its tribe-coloured parts on a material
     named `tribe`; the client sets that material's colour from `playerColourToken` (the design
     tokens), so the colours stay in one place and the download holds one model per piece, not
     four. Option: one exported model per colour. Easy to undo.
  4. **Checking the models** (`docs/stack.md` "Tooling"). The Khronos glTF Validator, the npm
     package `gltf-validator` as a pinned dev dependency (at least 14 days old, not in the client
     bundle), runs over every `.glb` in `public/models/` in a new step of `npm run check`
     (protected change to the `check` script, WF-04, WF-20). Option: run it only in the Blender
     scripts (a model edited by hand would go unchecked). Easy to undo.
  5. **Loading.** The client loads the `.glb` files with Three.js's own `GLTFLoader`
     (`three/examples/jsm`), with no new library (drei would be a dependency, WF-09), and without
     Draco or meshopt compression, which would need a decoder; compression is added only if the
     `game-assets` budget needs it. Easy to undo.
  6. **Measuring `game-assets`.** A project check in `tools/harness/` (protected, WF-04) sums the
     files the game screen loads (the `.glb` files, textures and icons, as the budget names them) from the built
     client and reports the `game-assets` measurement in megabytes. Easy to undo.
  7. **Variants.** Three variants of each land type, two of the Sea, one face-down tile. A hex's
     variant is picked by a stable hash of its key, so every player and every visit sees the same
     island. Easy to undo.
  8. **The coast** (D7). A land tile gets a sandy shore and shallow water along each edge that
     faces a face-up Sea hex or the outside of the island, as separate edge pieces laid by the
     client; an edge facing a face-down hex has none, since the player does not know what lies
     there (nothing hidden is drawn, MP-02). Easy to undo.
  9. **The ring of sea.** Two rings of Sea tiles around the island are scenery: not hexes of the
     map, not clickable, outside the boards list; "Show the whole island" still frames the
     island. Easy to undo.
  10. **Water animation and reduced motion** (FE-06). The Sea and the shallow water move gently;
      the map keeps its `frameloop="demand"` and asks for frames at most 30 times a second while
      water shows, and draws no animation frames under `prefers-reduced-motion: reduce` or while
      the page is hidden. Browser screenshots are taken with reduced motion, so they stay the
      same from run to run. Easy to undo.
  11. **Boards stay readable** (D6, UI2.2). The hex boards and badges are drawn after the models
      and over them, so no tree, peak or figure hides a board; the models leave the board's
      place at the front of the tile low. Easy to undo.
  12. **Previews.** Each model's preview render goes to `harness/screens/models/`, the report's
      folder (a generated path), with the island screenshots at whole-map and close zoom at the
      three sizes from the browser tests. Easy to undo.
- **Where:** `docs/plan/phase-09-3d-art.md` (For the owner's approval, Progress items 1 to 6);
  the spec text of point 1 in `harness/spec/settlements.md` (ST6.1) and `harness/spec/screens.md`
  (UI2.2), written by item 4.1.

## Q113. The Blender pipeline, the model check and the `game-assets` measure (phase 09, item 1.1)

- **From:** building phase 09, Progress item 1.1 (2026-12-22).
- **Questions and solutions:**
  1. **Dependency.** Dev dependency `gltf-validator` 2.0.0-dev.3.10 (2024-10-22, the newest
     release and the only 2.x line; the Khronos glTF Validator, no dependencies of its own,
     383 KB unpacked), pinned. 0 KB in the client bundle. Purpose: `npm run models`
     (`tools/check/validateModelsTool.ts`) checks every `.glb` in `public/models/` and fails on
     any error or warning (Q112.4). The package ships no types: `tools/check/gltf-validator.d.ts`
     declares the one function used, its report typed `unknown` and narrowed. Without it: models
     are checked only by Blender's exporter and by loading them in the browser tests.
  2. **Where the check runs.** `models` runs in `check` right after `secrets`, named as
     `npm run models` (WF-20). Protected: the `check` script and the new files in
     `tools/check/`.
  3. **How `game-assets` is measured** (Q112.6, refined). `tools/harness/measureGameAssets.ts`
     sums every file under `public/models/` in megabytes (1 MB = 1,000,000 bytes) in the
     harness's project checks. Vite copies `public/` into the build unchanged, so the bytes are
     the build's, and the measure does not depend on the check building the client before the
     harness runs (it builds only at `size`, after it). Counted: the models and any texture
     beside them. Not counted: the game's icons, which are drawn in the code (the
     `game-screen-code` budget), and the discovery card pictures, placeholders (D2) loaded only
     when a card is shown. Options: measure `dist/client/models/` after a build; add the card
     pictures (3.1 MB today). Easy to undo.
  4. **One painted material per model.** The pipeline joins each model into one mesh named after
     it (`meadows-1`) and turns every material's colour into a vertex colour (`COLOR_0`) on one
     material named `palette`; only the `tribe` material stays separate (Q112.3). A tile is then
     one draw call (two with tribe parts), which keeps 84 tiles cheap to draw. Option: one
     material per colour (about ten draw calls a tile). Easy to undo.
  5. **No normals in the files.** The models are flat-shaded low-poly, so they are exported
     without normals or texture coordinates; glTF then asks for flat normals, which Three.js's
     `GLTFLoader` gives (`flatShading`). The Meadows tile is 50 KB with this. Option: export
     normals (about twice the size). Easy to undo.
  6. **Tile height.** The tiles are exported with the ground at the client's `TILE_TOP` (0.1),
     the sides going down to -0.12, so the boards and badges keep their heights; the Blender
     design's tile top (`TOP` = 0.22) is moved down on export. Easy to undo.
  7. **Same file from the same scripts.** Each model's random numbers are seeded by its name, so
     rebuilding gives byte-identical `.glb` files and a rebuild of one group changes no other.
- **Where:** `art/blender/build.py`, `pipeline.py`, `tile_models.py`, `README.md`;
  `public/models/tiles.glb`; `harness/screens/models/`; `package.json` (`models`, `check`),
  `package-lock.json`; `tools/check/`; `tools/harness/measureGameAssets.ts`,
  `runProjectChecks.ts`.

## Q114. The models in the client (phase 09, item 1.2)

- **From:** building phase 09, Progress item 1.2 (2026-12-22).
- **Questions and solutions:**
  1. **Light and colour as in the previews.** The map draws without tone mapping (the Canvas's
     `flat`), as the previews' "Standard" view transform does, with an ambient light in the
     previews' world colour at 0.85 × π and a sun in their sun colour at strength 4.2 from their
     sun's direction. Blender's world is a radiance and its sun an irradiance, and Three.js
     divides both by π, so only the ambient light is multiplied by π. The two colours are new
     design tokens, `--colour-map-sky` and `--colour-map-sun` (FE-08). Measured: the Meadows
     tile's ground is about the same colour on the map as in its preview. No shadows (the
     previews have the sun's): option for item 5 if the tiles look flat. The cylinders still
     standing in for missing models look darker under the new light. Easy to undo.
  2. **Boards over the models** (Q112.11). The boards and badges are drawn without depth test,
     boards in render order 1, badges 2, after every model, so no model hides them. Easy to
     undo.
  3. **Loading and sharing.** The map loads every file in `MODEL_FILES` once with `GLTFLoader`
     when it opens; every hex draws the same geometry and material (no copies, not disposed
     when a hex leaves), one draw call per tile, so instancing is not needed yet. Until the
     files arrive, or if they fail to load, and for any land type without a model, the hex keeps
     its cylinder. Option: suspend the map until the models arrive. Easy to undo.
  4. **Which model a hex shows.** For now a face-up hex shows `<land>-1` (`meadows-1`); item 2.1
     picks the variant by a hash of the hex (Q112.7), item 2.2 adds the face-down tile.
  5. **Tribe colour.** A model part on the `tribe` material gets a copy of that material in the
     tribe's colour (`tribeColouredModel`), made once per model and colour; the shared model
     stays as loaded. No model uses it yet (units and settlements, items 3 and 4.2).
  6. **Lint.** The Three.js properties the map now sets (`depthTest`, `dispose`, `geometry`,
     `material`, `renderOrder`) are added to the map's `react/no-unknown-property` list in
     `eslint.config.js` (protected, WF-04). Option: set them in effects instead of in JSX.
- **Where:** `src/client/map/` (`GameMap.tsx`, `MapLights.tsx`, `useMapModels.ts`,
  `mapModelsOf.ts`, `ModelMeshes.tsx`, `TileShape.tsx`, `tileModelNameOf.ts`,
  `tribeColouredModel.ts`, `HexBoardPlane.tsx`, `PieceBadgeSprite.tsx`),
  `src/client/styles/designTokens.css`, `eslint.config.js`.

## Q115. The land tiles and their variants (phase 09, item 2.1)

- **From:** the builder of item 2.1 (2026-12-22), building the land tiles from the design scripts.
- **Questions and solutions:**
  1. **The design's size, scaled down.** The approved design (`terrains.jpg`, `island.jpg`) draws
     each tile 1.9 times the client's hex with props of their own size. The tiles are built by
     the design's own functions at that size (`build.py` now loads `island_base.py`,
     `units_lib.py`, `terrain_lib.py` and `terrain_new.py`; `island_base.py` finds `base.py`
     through `ART_DIR` when the pipeline loads it) and the whole model is scaled by 1/1.9, so a
     tile looks as in the design. The tile's sides are therefore thinner than in 1.1: the ground
     stays at y = 0.1, the sides reach down to y = -0.016 (was -0.12). `meadows-1` changes with
     them. Option: draw the props anew at the client's size (thicker sides, more props per tile
     than the design). Easy to undo.
  2. **The board's place.** On a land with a board, the props stay out of the rectangle of the
     large board (about |x| < 0.5 and from the front edge to y = 0.05 in the client's units),
     where the board covers them anyway; Mountain Belt and Sea have no board and no clear
     place. Easy to undo.
  3. **Variants** (Q112.7). A variant is the same land drawn from other random numbers (each
     model's are seeded by its name); the second variant of each land is also mirrored left to
     right, the Mountain Belt's are turned by 0, 120 and 240 degrees, and the second Sea is turned
     by 180 degrees. The client picks the variant by a stable integer hash of the hex's `q,r`
     key (`tileModelNameOf`), so every player sees the same island. Easy to undo.
  4. **Size.** The 29 tile models are 2.3 MB (`tiles.glb`), about 900 (Sea) to 5,700 (Jungle) triangles each,
     within the 8 MB of `game-assets` with room for the units and settlements; no compression.
     Option: fewer props per tile. Easy to undo.
- **Where:** `art/blender/tile_models.py`, `build.py`, `pipeline.py`, `island_base.py`,
  `public/models/tiles.glb`, `harness/screens/models/`, `src/client/map/tileModelNameOf.ts`.

## Q116. The coast, the ring of sea and the face-down tile (phase 09, item 2.2)

- **From:** the builder of item 2.2 (2026-12-22).
- **Questions and solutions:**
  1. **The coast as edge pieces** (Q112.8). One model, `coast-1` to `coast-3` (three variants
     from other random numbers), built for the edge facing +x and turned by the client to each
     edge of a land hex that faces a face-up Sea hex or the outside of the island: a band of dry
     and wet sand on the land tile's edge (about 0.17 of the hex's radius deep, with a wavy inner
     border), a beach sloping from the tile's top down over the gap to the water, and shallow
     water reaching about 0.22 into the sea hex beyond. The piece is cut along the lines from the
     land hex's centre through its corners, so the pieces of two coastal edges of one hex meet
     without a seam; where two land hexes share a sea hex's corner, their shallow water overlaps
     there in the same colour and height. A piece's variant is picked by the hex's stable hash
     plus the edge's number. Colours are the design's (`island.py`: sand, wet sand, shallow).
     Options: the shore baked into each land tile (64 edge combinations per variant); shallow
     water drawn on the Sea tiles (no shallow on the scenery ring). Easy to undo.
  2. **The ring of sea** (Q112.9). The hexes one and two steps outside the island's 84 hexes are
     drawn as `sea-1` or `sea-2` by the same hash as a Sea hex. They have no click handler (a
     click on them chooses nothing), are not in "Boards on the map", and are drawn only once the
     models have loaded (no cylinder stands in for them). "Show the whole island" still frames
     the island's hexes only, so the ring runs out under the panels and off the canvas. Easy to
     undo.
  3. **The face-down tile.** `face-down` is a plain tile back in the colour of
     `--colour-hex-face-down` (#6b5a44) with a raised, lighter inset hexagon, its top at the
     client's tile top, sides like the land tiles'; it replaces the face-down cylinder. Easy to
     undo.
  4. **Draw calls.** The ring adds about 70 meshes and the coast one per coastal edge (about 50),
     each a shared geometry and material, so the map draws about 200 meshes; no instancing yet.
     Option: instanced meshes if item 5 finds the frame time too long. Easy to undo.
  5. **Size.** The four new models add 12 KB: `tiles.glb` is 2.40 MB of the 8 MB `game-assets`.
  6. **No behaviour change:** `GameMap`'s settlement and unit markers moved into `MapPieces`, to
     keep `GameMap` within the 60-line function limit.
- **Where:** `art/blender/tile_models.py`, `README.md`; `public/models/tiles.glb`;
  `harness/screens/models/` (`coast-1` to `coast-3`, `face-down`); `src/client/map/`
  (`coastPiecesOf.ts`, `scenerySeaOf.ts`, `MapScenery.tsx`, `MapPieces.tsx`, `tileModelNameOf.ts`,
  `seaModelNameOf.ts`, `stableHashOf.ts`, `variantNameOf.ts`, `GameMap.tsx`).

## Q117. The unit models (phase 09, item 3)

- **From:** the builder of item 3 (2026-12-22).
- **Questions and solutions:**
  1. **Size on the map.** Six models, `human`, `warrior`, `leader` and each with `-tapped` (the
     figures seated on stones), built by the design's own `piece` (`units_lib.py`), scaled by
     1.6/1.9: 1.6 times the design's size beside the tile. At the design's size (1/1.9, as the
     tiles) a Human stood about 12 px tall at whole-map zoom at 1920×1080 and hid among the
     Jungle's and Forest's props. Options: the design's size; a clearing in every tile. Easy to
     undo (one number in `unit_models.py`).
  2. **The tribe colour.** The tunics, the Leader's feathers, his spear's ties and his cape are
     on the `tribe` material. The design drew the cape in a darker shade of the tribe colour; on
     the map it is the tribe colour itself. Option: a second, darker tribe material the client
     colours too. Easy to undo.
  3. **Where a unit stands.** Alone on its hex, a unit stands just behind the hex's centre
     (0.05 back), above the small board on screen; on a hex with a settlement it stands at the
     back left (0.42 left, 0.1 back), leaving the right for the settlement's model (item 4.2,
     which also adds the pen and field). Until the models load, a small cone in the tribe colour
     stands in. Easy to undo.
  4. **The pipeline kept no tribe part.** Blender 5.3 resets the faces' material numbers when a
     mesh's materials are cleared, so `pipeline.py` now sets them after; the tiles have no tribe
     part and are unchanged.
  5. **Size.** `units.glb` is 0.18 MB: `game-assets` is 2.58 MB of 8 MB.
- **Where:** `art/blender/unit_models.py`, `build.py`, `pipeline.py`, `README.md`;
  `public/models/units.glb`; `harness/screens/models/` (`human`, `warrior`, `leader` and their
  `-tapped`); `src/client/map/` (`UnitMarker.tsx`, `MapPieces.tsx`, `unitModelNameOf.ts`,
  `unitStandingPlaceOf.ts`, `TILE_TOP.ts`, `MODEL_FILES.ts`, `GameMap.tsx`, `HexTile.tsx`).

## Q118. The domestication's hex in the spec, the harness and the engine (phase 09, item 4.1)

- **From:** the builder of item 4.1 (2026-12-22), carrying out Q112.1 (**hard to undo**).
- **Questions and solutions:**
  1. **The spec.** ST6.1 says a domestication stays on the hex it was made on, as the tribe's pen
     of animals or field of grain; UI2.2 says the map shows it there in the tribe's colour and
     its board counts as holding the tribe's piece; V1.2 lists domestications among what every
     player sees. No rule about what a domestication does to its hex beyond that: it blocks
     nothing and moves nothing. Easy to undo (text only).
  2. **The scenario format.** A tribe's `domesticated` in `given`, `then` and `view` becomes a
     list of `{ kind, at }`, like `settlements`, instead of a list of kinds; the eight scenarios
     that name it now give the hex (animals on the Herds hex `2,0`, grains on the Grains hex
     `1,0` of their map). A new scenario, "Every player sees the hex a domestication was made
     on", checks both players' views (ST6.1, V1.2), required from phase 09 (protected
     `harness/required.yaml`). Option: a separate `domesticated_at` field beside the kinds (two
     fields that must agree). Easy to undo.
  3. **The harness tools** (protected, `tools/harness/`): the given tribe's schema reads the new
     list (`GIVEN_MATCH_SCHEMA.ts`). Easy to undo.
  4. **The map's boards** (UI2.2). A hex with only a domestication has its board coloured and
     small as for the tribe's piece, with no badge (no domestication icon exists) and no
     selection highlight; "Boards on the map" names it ("red pen of animals", "blue field of
     grain"). The stats panel's Domesticated list still names the kinds. Easy to undo.
  5. **Engine and versions.** `DomesticatedHex` (`kind`, `at`) in `src/shared/`; the protocol is
     9 and the save version 7, as Q112.1 says (**hard to undo**).
- **Where:** `harness/spec/settlements.md`, `screens.md`, `visibility.md`; `harness/HARNESS.md`,
  `harness/scenario-format.yaml`, `harness/scenarios/settlements.yaml`, `scoring.yaml`,
  `harness/required.yaml`; `tools/harness/GIVEN_MATCH_SCHEMA.ts`; `src/shared/DomesticatedHex.ts`,
  `TribeView.ts`, `TRIBE_VIEW_ENTRIES.ts`, `PROTOCOL_VERSION.ts`; `src/rules/domesticate.ts` and
  its users; `src/server/SAVE_SCHEMA_VERSION.ts`; `src/client/domesticationOnHex.ts`,
  `map/hexBoardsOf.ts`, `map/hexBoardText.ts`.

## Q119. The settlement and domestication models (phase 09, item 4.2)

- **From:** the builder of item 4.2 (2026-12-22).
- **Questions and solutions:**
  1. **Layout and size.** The design's camp, village and city spread over the whole back of the
     hex, with the tribe's unit in front, and the pen and field over most of it. On the map a unit
     on a settlement's hex stands at the left (Q117.3), so each model is laid out anew from the
     design's own parts (tents, huts, longhouse, fire, drying rack, palisade, stone wall,
     standing stones, totem, pennants, animals, fence, rows of grain) to fit half a hex, and
     drawn 1.7 times the design's size so a camp still reads at whole-map zoom among the tiles'
     props. The camp keeps two tents, a fire, a drying rack and a pennant; the village five huts,
     a totem and a palisade, with a pennant; the city a longhouse, four huts (the design has
     six), two standing stones, a stone wall and two pennants; the pen three animals (the design
     has four). The parts moved from the design's `settlements.py` into `settlements_lib.py`,
     which `settlements.py` now loads, so the design and the game share them. Options: the
     design's layouts at the design's size, with the unit in front of them (the settlement would
     cover the hex's back and centre). Easy to undo (one number and five layouts in
     `settlement_models.py`).
  2. **Where the pieces stand.** A settlement or domestication alone on its hex stands in the
     middle, a little behind the centre; beside a unit it stands on the right half and the unit
     on the left. A settlement and a domestication on one hex (a domestication's Herds or Grains
     hex can also be settled) take the right and left halves, and a unit there stands in front of
     them, behind the small board. Two tribes' domestications on one hex would stand in the same
     place. Option: one fixed place per piece whatever else stands there. Easy to undo.
  3. **The tribe colour.** The pennants, the tents' bands, the totem's bands and the longhouse's
     ridge are on the `tribe` material, as the units' tunics (Q112.3).
  4. **Size.** `settlements.glb` is 0.24 MB: `game-assets` is about 2.82 MB of 8 MB.
- **Where:** `art/blender/settlement_models.py`, `settlements_lib.py`, `settlements.py`,
  `build.py`, `README.md`; `public/models/settlements.glb`; `harness/screens/models/`
  (`settlement`, `village`, `city`, `pen`, `field`); `src/client/map/` (`PieceMarker.tsx`,
  `MapPieces.tsx`, `piecePlaceOf.ts`, `HexPiece.ts`, `DOMESTICATION_MODEL_NAMES.ts`,
  `MODEL_FILES.ts`).

## Q120. The moving water, the pieces over the trees and readable boards (phase 09, item 5)

- **From:** the builder of item 5 (2026-12-22), carrying out Q112.10 and Q112.11 and the three
  points the builder of item 4.2 left open.
- **Questions and solutions:**
  1. **How the water moves.** The Sea tiles (the island's and the ring's) and the coast's shallow
     water rise and fall in slow waves: a copy of their material moves the blue vertices (blue
     above red in the vertex colour) by a wave of the map position and the time, so neighbouring
     tiles move together. The Sea moves only down, by at most 0.004, and not at its rim, so its
     slab and the shallow water above it (y = 0.058) never meet it; the shallow water moves only
     up, by at most 0.004, so the waterline creeps up and down the beach. Options: a moving
     colour shimmer only; whole Sea tiles bobbing (seams at their edges). Easy to undo
     (`MOVING_WATER_SHADER.ts`, `MovingWaterMaterial.ts`).
  2. **When frames are drawn.** The map keeps `frameloop="demand"`; `WaterClock` asks for a frame
     at most 30 times a second from the browser's animation frames, none while the page is hidden
     and none at all under `prefers-reduced-motion: reduce` (the water then stands still at its
     first wave). Frames are asked for whenever the map is shown, not only while water is on
     screen: the ring of sea is in view at every zoom but the closest, and telling what is on
     screen costs more than the frames it saves. Option: test the camera's view against the Sea
     hexes. Easy to undo.
  3. **Browser tests with reduced motion.** `playwright.config.ts` sets `reducedMotion: "reduce"`
     for every test (protected), so every screenshot and the map view test's "steady picture"
     see still water. Option: set it per test. Easy to undo.
  4. **Trees hid pieces** (from item 4.2). Forest, Jungle and Taiga trees hid part of a unit,
     settlement or field at whole-map zoom. The map now draws the pieces after the tiles over a
     cleared depth buffer: a piece is never hidden by a tile's trees, peaks or the coast, its own
     parts still hide each other, and the boards and badges still draw over everything (Q114.2).
     The event-spot outlines, drawn as transparent parts after the pieces, now also show over the
     trees. Options: clearings in every tile (rejected in Q117.1); smaller trees. Easy to undo
     (`PiecesOverTiles.tsx`, `PIECE_RENDER_ORDER`).
  5. **Two tribes' domestications on one hex** (from item 4.2). The rules allow it (ST6.1 to
     ST6.4 limit a tribe to one of each kind, not a hex to one domestication; with
     "domestication range +1" a tribe's [Human] can stand beside a hex another tribe has
     domesticated). The pieces on a hex now take places in order: the settlement, then each
     domestication in seat order, then the unit. Holdings take the right half, then the left
     half, then the back of the hex (only a settlement with two tribes' domestications needs a
     third); a unit stands on the left beside one holding and in front of two or more. The
     hex's board takes the first tribe's colour as before, and "Boards on the map" names every
     domestication on the hex ("blue pen of animals; red pen of animals"). Options: a rule that a
     domesticated hex cannot be domesticated again (a rule change, not this phase's); both in
     one place. Easy to undo.
  6. **Readable boards** (exit criterion). Looked at on a match with every hex face up, a camp,
     a village, a city, pens and fields, units and two tribes' pens on one hex, at whole-map zoom
     and three steps closer, at 1280x720, 1920x1080 and 2560x1440 (a scratch page drawing the
     real `GameMap`, since no browser test builds a settlement or domestication): every board and
     badge reads over the models and the pieces, and the land types read apart. The boards' size
     is phase 08's (D6) and unchanged.
- **Where:** `src/client/map/` (`WaterClock.tsx`, `startWaterClock.ts`, `withMovingWater.ts`,
  `MovingWaterMaterial.ts`, `MOVING_WATER_SHADER.ts`, `WATER_TIME.ts`, `PiecesOverTiles.tsx`,
  `DepthClearingMesh.ts`, `PIECE_RENDER_ORDER.ts`, `PieceMarker.tsx`, `MapPieces.tsx`,
  `piecePlaceOf.ts`, `hexBoardText.ts`, `GameMap.tsx`, `useMapModels.ts`),
  `src/client/usePrefersReducedMotion.ts`, `playwright.config.ts`.

## Q121. The island screenshots and the pictures in the harness report (phase 09, item 6)

- **From:** the builder of item 6 (2026-12-22), carrying out Q112.12.
- **Questions and solutions:**
  1. **Settlements and domestications in the island screenshots.** No browser test builds a
     settlement or domestication: building one needs two [Human], resources and several turns.
     The new browser test `e2e/island.spec.ts` starts a real match, reads the room's state from
     the local server (`readRoomState`, as the first path's leak check does), and builds a
     made-up view from it with the engine's own `viewFor`: every hex face up, the first tribe
     with a camp, a village and a city, a pen and a field and four units (one tapped), the
     second with a village, a field, a pen on the first tribe's pen hex and two units, all on the
     hexes nearest the island's middle. The test's window then replaces each view the room sends
     with that made-up view (Playwright's `routeWebSocket`, keeping the room's state version), so
     the real client draws it. The made-up view is only ever drawn in that window; the server,
     its state and every other test are untouched, and the leak checks stay in the first path's
     test, which uses real views. Options: a test-only page in the client's build (code shipped
     for tests); playing a match far enough to build (minutes per test, fragile); units only.
     Easy to undo (`e2e/island.spec.ts`, `islandMatch.ts`, `showMadeUpView.ts`).
  2. **Which screenshots.** `island-whole` (the game screen as it opens) and `island-close`
     (two "Zoom in" steps), each at 1280x720, 1920x1080 and 2560x1440, taken with `checkScreen`
     (axe and no horizontal scrolling too) once the map stops changing. Option: the canvas
     alone without the panels. Easy to undo.
  3. **In the report.** A project section "Models and the island" (`tools/harness/
     picturesSection.ts`, protected) shows every preview in `harness/screens/models/` and the six
     island screenshots, linked relative to `harness/report.html`. The other browser screenshots
     stay in `harness/screens/` as before. Easy to undo.
- **Where:** `e2e/island.spec.ts`, `e2e/islandMatch.ts`, `e2e/showMadeUpView.ts`,
  `e2e/steadyMapPicture.ts` and `e2e/mapViewButtons.ts` (moved out of `mapView.spec.ts` for
  reuse), `tools/harness/picturesSection.ts`, `tools/harness/SCREENS_FOLDER.ts`,
  `tools/harness/runProjectChecks.ts`.

## Q122. The bottom bar's lists and the stats panel at 1280x720 (phase 09, review finding R1)

- **From:** the fixer of R1 (2026-12-22).
- **Questions and solutions:**
  1. **The bottom bar's lists overflowed the bar.** With four units and three settlements,
     "Your units" and "Your settlements" grew past the bar's fixed height at 1280x720: the
     heading covered "Pan down" and the third settlement fell below the screen. UI1.3 already
     says choices beyond the bar's two rows scroll inside it, so this is a fix to the spec, not
     a deviation: the lists now take exactly the bar's height and scroll inside it, centred
     while they fit and starting at the top when they do not (`align-content: safe center`).
     Option: grow the bar upward and move "Map view" clear of it (more of the map covered on
     every screen). Easy to undo (`GameScreen.module.css`).
  2. **The stats panel cut words.** At 1280x720 the panel is 273 pixels wide, so 4 tiles to a
     row (UI2.1, Q108.4) left about 42 pixels for each label: "Influence unspent", "Strength
     in effect", "Experience" and "1 Opportunity" were cut. The tiles now fill each row with as
     many as are at least 84 pixels wide (4 at 1920x1080 and 2560x1440, as before; 2 at
     1280x720), the upkeep cost, the one tile with a list as its value, takes two tiles' room,
     and a word wider than its tile breaks rather than being cut. Written into UI2.1 first.
     Options: smaller labels (below the caption size); listing it as a known gap. Easy to undo
     (`StatsPanel.module.css`, `tribeBoardRows.ts`).
- **Where:** `src/client/GameScreen.module.css`, `src/client/StatsPanel.module.css`,
  `src/client/tribeBoardRows.ts`, `harness/spec/screens.md` (UI2.1); `e2e/island.spec.ts` now
  checks that no stats panel label or value is cut and that every "Your units" and "Your
  settlements" button and "Pan down" can be scrolled to and clicked, at all three sizes.

## Q123. The texts the phase 09 review found out of date (phase 09, review findings R2 to R4)

- **From:** the fixer of R2 to R6 and R8 (2026-12-22).
- **Questions and solutions:**
  1. **The `game-assets` budget's text** (R2, harness, WF-05). Its name and `measured` text in
     `harness/budgets.yaml` still spoke of the build and the icons; they now say what Q113.3
     settled: every file under `public/models/`, summed by the harness's project checks. The
     limit is unchanged. Easy to undo (text only).
  2. **Where the model previews and the measure come from** (R3). The harness report's "Models
     and the island" section said `npm run models` renders the previews; the Blender scripts
     (`art/blender/build.py`) render them. The `docs/enforcement.md` row for `npm run models`
     said it measures `game-assets`; the harness's project checks do. Both texts corrected
     (protected `tools/harness/picturesSection.ts`). Easy to undo.
  3. **A domestication's board has no badge** (R4, harness, WF-05). UI2.2 now says so, as Q118.4
     built it; no domestication icon exists. Option: draw a pen or field badge. Easy to undo
     (text only).
- **Where:** `harness/budgets.yaml`, `harness/spec/screens.md` (UI2.2),
  `tools/harness/picturesSection.ts`, `docs/enforcement.md`.

## Q124. Phase 10's open points: the clock, the choices, time-outs, away players and the screen

- **From:** the starter of phase 10 (2026-12-22), reading the phase file, `time.md` (TL1 to
  TL4.1), UI2.3, UI2.4, `time.yaml`, HARNESS.md, the budgets and invariant of the phase, and the
  engine, room and game driver.
- **Questions and solutions:**
  1. **The saved format and the view change (AR-09, AR-10). Hard to undo:** a change to the
     saved format. The state gains the running clock (turn or choice, time used, when it last
     started) and each tribe's time bank in milliseconds; every action carries the time the
     server received it, so the action log holds times and `time_out` entries. The view gains
     the clock and every tribe's bank. `SAVE_SCHEMA_VERSION` 7 to 8 and `PROTOCOL_VERSION` 9 to
     10, each raised once in the phase by the first change that needs it (nothing deploys in
     between). Unfinished matches saved before the deploy close on load (allowed before
     version 1). Options: a migration of version 7 saves. Why: as Q54.1.
  2. **Time in the engine (AR-02).** Every `GameAction` carries `receivedAt` (UTC epoch ms, TS-14;
     not `at`, which names hexes), set by the room from its clock at the moment the message
     arrives. The engine computes each deadline from the state: a turn ends at its start plus
     the smaller of its time limit (TL1.1) and its free time plus the bank (TL1.3, TL1.4, TL1.6).
     A time-out is an engine action `time_out`, made by the room, that takes effect at the
     deadline, whatever moment the alarm actually runs, so banks and replays are exact. The
     match's first turn starts when the match starts. Options: pass `now` beside the action.
     Easy to undo.
  3. **A choice with an empty time bank** (TL2.2, TL1.6). TL2.2 gives a choice 30 seconds and
     TL1.6 says a player with an empty bank has only the free time. Solution: a choice lasts
     until the smaller of 30 seconds and its 5 free seconds plus the bank, like a turn; its
     unused free time is not added to the bank (TL1.5 speaks of turns). Written into TL2.2 first.
     Option: always 30 seconds, the bank going no lower than 0. Easy to undo.
  4. **The turn player's own choice** (TL2.2). TL2.2 stops the turn's clock while another player
     chooses; a choice of the turn player in their own actions (a Health price, TD2.3) would
     otherwise run two clocks on one bank. Solution: while any choice of TL2 waits, the turn's
     clock stops and only the choice's clock runs. Written into TL2.2 first. A `lose_unit` after
     the player ended their turn runs on the choice's clock alone (the turn's clock ended with
     `end_turn`, which returned the unused free time, TL1.5). Each queued choice gets its own 30
     seconds from the moment it starts waiting. Option: both clocks run. Easy to undo.
  5. **`make_room`** stays on the turn's clock (Q54.2); at a time-out the gain waiting for room is
     lost with the turn (T5.1).
  6. **The random choice** (TL3.2) is drawn from a seed kept in the state, as the event deck's
     reshuffle is (`createSeededRng`, `nextSeedOf`, `pickAtRandom`), so replays repeat it: a unit
     of the tribe for `lose_unit`, one of the choice's `paths` for `escape`.
  7. **Out of time after the time-out** (TL3.3, MP-04). A message at or after the deadline is
     `out_of_time`. When the room receives a message, it first makes every time-out already due
     (deadline at or before the message's time), in order, then handles the message. A message
     from a player whose turn or choice ended by a time-out, received before their next turn or
     choice starts, is `out_of_time` (not `not_your_turn`, `invalid_choice` or `stale_state`):
     the scenarios send it after the wait has already made the time-out. Options: answer
     `not_your_turn` once the time-out is made (then the time-out scenarios could never be met).
     Easy to undo.
  8. **The choice scenarios in `time.yaml` (harness, WF-05).** Six scenarios give a waiting
     choice in `given.pending`. On their map the escaping unit at 5,0 has no free hex at all, so
     C3.2 to C3.4 allow no escape choice there (the unit would be lost), and a given `lose_unit`
     has no place in the turn (the scenarios expect the end of the turn to go on after it).
     Solution: each reaches its choice through actions, as `combat.yaml` and `turns.yaml` do: the
     escape by an attack on a map with free escape lines, the `lose_unit` by `end_turn` with Food
     short at Health 1. Every expected value stays as written; `clock: 100` stays as a given.
     `given.pending`, then used by no scenario, leaves `HARNESS.md` and `scenario-format.yaml`.
     Options: build a given choice in the driver (an escape the rules cannot make). Easy to undo.
  9. **`then.log`** lists the entries the room itself added to the action log during the
     scenario (the time-outs), in order, not the players' accepted actions (the round 10
     scenario lists only `time_out` after a move).
  10. **A tribe's `left` in `then`** (the away scenario): leaving comes in 13, so no player can
      have left; the game driver reports `left` as false for every tribe until 13 builds it.
  11. **Away players (TL4.1, AR-03, DO-03).** Away is not game state: the room derives it from
      its open connections (`connectedAccounts`), passes the away seats to `viewFor`, and sends
      every player a new view when a player connects or disconnects, with no storage write and
      no change of state version (MP-04 versions follow game state). The game driver's
      `given.away` marks seats as not connected. Option: away in the saved state (a write per
      connect). Easy to undo.
  12. **The alarm (DO-04).** The room keeps one alarm at the earliest deadline (turn or choice),
      set only when that deadline changes, and deleted when the match ends. Each alarm run makes
      the time-outs due, saves each as one write (DO-03) and broadcasts. On load the room sets the
      alarm again if it is missing. Alarms are part of the Durable Object API already in use (no
      new binding, CF-03); every `setAlarm` and `deleteAlarm` is a row written (`budgets.yaml`).
  13. **`alarm-writes-per-turn`** (harness, WF-05). A turn sets its alarm once; each TL2 choice
      moves it twice (to the choice's deadline and back to the turn's later one), so a turn with
      several attacks sets more than 2. Solution: the budget is measured as the simulator's alarm
      calls divided by its turns; its `measured` text says so, the limit stays 2. Option: a
      maximum per turn (every turn with two escapes would fail). Easy to undo.
  14. **What the screen shows** (UI2.3, UI2.4, TL1.7). The top bar shows the time until the
      current turn ends by itself (the smaller of the limit and free time plus bank), and the
      player's own free time left and time bank, as m:ss rounded down; while a choice waits the
      turn's time stands still and the choosing player sees the choice's seconds beside its
      controls. The tribes panel shows each tribe's bank (m:ss) at the end of its line and
      "Away" in the status slot in place of Playing or Waiting. The client counts down every
      second from the view, correcting for its own clock with the server's time sent in each
      view message (no client heartbeat, DO-05). Options: show only the time limit left.
      Easy to undo.
  15. **The shortened clock for the browser test** (exit criterion). A Worker variable
      `CLOCK_SCALE` (never set in `wrangler.jsonc`, so 1 on the live site) scales every duration
      of TL1 and TL2 for matches started while it is set; the scale is saved with the match's
      setup, so a room keeps it. The time browser test starts its own `wrangler dev` on another
      port with the variable set, so the other browser tests keep real clocks. Options: a
      create-room option open only locally (a protocol change); one scaled server for every
      test (turns would end inside other tests). Easy to undo.
- **Where:** `docs/plan/phase-10-time-limits.md` (For the owner's approval, Progress items);
  the spec text of points 3 and 4 in `harness/spec/time.md` (TL2.2) and the harness changes of
  points 8 and 13, each written by the item that builds it.

## Q125. Time in the room, the view and the game driver (phase 10, item 1.2)

- **From:** the builder of phase 10, item 1.2 (2026-12-22).
- **Questions and solutions:**
  1. **The match's start time in the saved setup (MP-07, AR-09).** The first turn's clock starts
     at the match's start time, so a replay from the seed needs it. The saved setup gains
     `startedAt` and the replay export carries the setup; this is part of save version 8
     (Q124.1, not yet deployed), so no further raise. Options: start every match's clock at 0
     and shift every time (times would no longer be UTC, TS-14). Easy to undo before the deploy.
  2. **Time-outs in the action log.** The room makes due time-outs with the action id
     `time-out-<round>-<seat>` (one turn per seat per round), saved like an accepted action. A
     client message that reuses such an id is answered as the duplicate it is (`accepted`,
     nothing changes, MP-04), never written twice. Item 2 names choice time-outs. Options: a
     counter (needs the log length the room does not keep in memory). Easy to undo.
     **Amended (phase 10, review finding R1, 2026-12-23):** a client could send an accepted
     action with the id of a later time-out, and the time-out's insert then failed on the action
     log's key and froze the room. Every id the room gives itself now starts with `server:`
     (`server:time-out-<round>-<seat>`, `server:choice-time-out-<deadline>-<seat>`), and an
     action from a browser whose id starts with `server:` is rejected with `malformed_message`
     (RM8.3 amended), before and after the time-out alike; the duplicate answer above no longer
     applies to these ids. Options: log time-outs under a seat no player has (the duplicate
     lookup in memory and in storage would then disagree), or insert with conflict handling
     (the client's action would still hold the time-out's place). Easy to undo before the
     deploy (no saved room has a time-out yet).
  3. **The bank in the view (TL1.7, Q124.14).** Each tribe's `timeBankMs` in the view is the
     bank as it stood when the running clock started; the view's `clock` (`turn` or `choice`,
     seat, deadline, end of free time) and the message's `serverTime` let a client count it
     down (`liveTimeBankMsOf` in `shared/`, also used by the game driver). A view changes only
     when the state does, so other players' state versions do not move with the clock (MP-04).
     The `choice` kind is in the shape now, so item 2 needs no second protocol raise (Q124.1).
     Options: the server sends a new view every second (requests and writes, DO-05).
  4. **`given.clock`** sets the time used in the turn; the turn tribe's bank given beside it is
     what is left (HARNESS.md), so the state keeps that bank plus the part of the clock past the
     free time (the state's bank is the bank at the turn's start).
  5. **The simulator's clock until 3.2:** every simulated message arrives 1 second after the
     one before; no simulated game in the check reaches a time-out (measured: no `out_of_time`).
- **Where:** `src/server/makeDueTimeOuts.ts`, `Room.ts`, `handleActionMessage.ts`,
  `MatchSetup.ts`, `readMatchReplay.ts`, `src/shared/ClockView.ts`, `liveTimeBankMsOf.ts`; the
  game driver; `docs/plan/phase-10-time-limits.md` (For the owner's approval).

## Q126. Choices outside the actions and their clocks (phase 10, item 2)

- **From:** the builder of phase 10, item 2 (2026-12-22).
- **Questions and solutions:**
  1. **A stopped turn clock in the state (TL2.2, Q124.4).** While a choice of TL2 waits, the
     turn's clock stops with the time used kept, and the bank the turn used so far is taken off
     the tribe at that moment; a tribe's bank in the state is always its bank when its running
     clock last started. So a view shows the right bank while the turn stands still, and
     `given.clock` sets a bank as it stands with no adding back. Before the deploy (save
     version 8, not deployed), so no further raise. Options: keep the bank at the turn's start
     and add a "bank used" field to the clock. Easy to undo before the deploy.
  2. **The seed of the random choice (TL3.2, Q124.6).** The state keeps its own
     `randomChoiceSeed`, drawn last when the match is set up, and moved on after every random
     choice; the event deck's seed is left as it is, so its reshuffles do not depend on
     time-outs. Part of save version 8. Options: share the event deck's seed.
  3. **Choice time-outs in the action log (Q125.2).** A choice's time-out has the action id
     `choice-time-out-<deadline>-<seat>`: a seat can have several choices in a round, and two
     of its time-outs never share a deadline (a next choice lasts at least its 5 free seconds).
  4. **Out of time after a choice's time-out (Q124.7).** The seat whose choice timed out is
     `out_of_time` until a clock of theirs runs again: their next turn or choice, or their own
     turn going on after their own choice timed out (the turn player's Health price, Q124.4).
     Options: only a new turn or choice (the turn player's turn would be lost to its own
     choice).
- **Where:** `src/rules/withClocksSettled.ts`, `timeOutChoice.ts`, `choiceDeadlineOf.ts`,
  `stopTurnClock.ts`, `clockViewOf.ts`, `GameState.ts`; `src/server/makeDueTimeOuts.ts`;
  `docs/plan/phase-10-time-limits.md` (For the owner's approval).

## Q127. Time in the simulator, its invariant and its budgets (phase 10, item 3.2)

- **From:** the builder of phase 10, item 3.2 (2026-12-22).
- **Questions and solutions:**
  1. **The bots' pace.** Each simulated message arrives 1 to 5 seconds after the one before (a
     few seconds a step), and in the 4-player session for the budgets 1 to 47 seconds after it,
     an average of 24 seconds, so its 300 actions take about the 2 hours of the budgets' busy
     session. Before a step, the acting player leaves the clock alone until it runs out with a
     chance of 2% (a turn) or 20% (a choice, which is rarer). Measured over 36 short matches:
     150 turns and 4 choices ran out, every invariant held and every replay was exact. Options:
     one pace for every match (the session's pace makes turns of the short matches run out
     constantly and changes the matches the other budgets measure). Easy to undo.
  2. **The alarm in the simulator.** The simulator does not run `Room`, so it keeps the alarm
     itself as `Room.moveAlarmToNextDeadline` does: one alarm at `clockViewOf(state)?.deadline`,
     a write counted whenever that changes (after the start, every message and every alarm run).
     The alarm runs at its deadline, before the next message that comes later, through the same
     `makeDueTimeOuts` the room uses; a run clears the alarm, as Cloudflare does. Each time-out
     is saved, its views delivered and every invariant checked as for a player's action.
  3. **`alarm-writes-per-turn`** (Q124.13): the alarm writes of all simulated matches divided by
     the turns they started (the first turn included); measured 1.02.
  4. **`awake-seconds-per-action`** (DO-08, Q20): the room is counted awake from every connect,
     message and alarm run until 10 seconds after the last one (Cloudflare's "Lifecycle of a
     Durable Object" page: a hibernateable object hibernates after 10 seconds without an event),
     in the session, divided by the players' accepted actions (time-outs left out). Measured
     about 9.5 against the limit 10. The same page charges duration only while an object runs
     or is idle and not hibernateable, so the estimate is on the high side; phase 15 checks it
     against a live room. Options: the session's pace decides the figure (at its 24 seconds
     average most gaps are over 10 seconds); all matches (their hostile steps add messages).
  5. **`room-requests-per-session`** now counts the session's alarm runs, as its `measured`
     text says.
  6. **At the phase end** the simulation also fails if no turn or no choice ran out of time in
     its matches, as it does for attacks, escapes and trades.
- **Where:** `tools/simulator/` (`simulateMatch.ts`, `nextStepTime.ts`, `moveSimulatedAlarm.ts`,
  `wakeRoom.ts`, `tallyTurnStart.ts`, `timeTallyShortfalls.ts`, `findTimeBankProblems.ts`,
  `runSimulation.ts`, `simulationReport.ts`, `SIMULATION_COUNTS.ts`); `harness/budgets.yaml`;
  `docs/plan/phase-10-time-limits.md` (For the owner's approval).

## Q128. Away players in the room (phase 10, item 4)

- **From:** the builder of phase 10, item 4 (2026-12-22).
- **Questions and solutions:**
  1. **Who is away** (TL4.1, Q124.11): a seat whose account has no open connection to the room.
     The room counts this from its connections when it loads and when a match starts, without
     sending anything (a room waking from hibernation sends no views), and again on every
     connect and close (`webSocketClose`, and `webSocketError` the same way). A match made
     outside a room (the simulator, the game driver, unit tests) starts with no seat away; the
     game driver's `given.away` names the away seats. Easy to undo.
  2. **What a change sends:** when the set of away seats changes, every player gets a new view
     whose tribes say `isAway`, with the same state version and no write (DO-03, MP-04); the
     player who connects gets their view in that round. A second window of a connected player
     opening or closing changes nothing and sends nothing beyond that window's own first view.
     Options: send only to the other players (the connecting player would need a second path).
  3. **The cost:** a close now runs code in the room (it did not before) and sends at most one
     view per player; it is not a client message, so `room-requests-per-session` is unchanged.
     The simulator opens no connections, so the budgets do not see it; phase 15's live check of
     the awake estimate includes it.

## Q129. The time and away marks on the game screen (phase 10, item 5.1)

- **From:** the builder of phase 10, item 5.1 (2026-12-22).
- **Questions and solutions:**
  1. **The top bar** (UI2.3, Q124.14) shows three labelled times beside Menu: "Turn ends in"
     (the turn clock's deadline less now), "Free time" (the player's own running clock's free
     time left, turn or choice) and "Time bank" (the player's own bank, counting down live), as
     m:ss rounded down. While a choice waits the view carries only the choice's clock, so the
     turn's time reads "Paused"; free time reads "-" while no clock of the player's runs, and the
     turn's time reads "-" when no clock runs (the match has ended). Options: carry the stopped
     turn's time left in the view (a view change in protocol 10) to show it frozen. Easy to undo.
  2. **The tribes panel** (UI2.4) ends each tribe's line with "Time bank m:ss", counting down for
     the tribe whose clock runs, and shows "Away" (in the away colour already in the design
     tokens) in the status slot in place of Playing or Waiting. Easy to undo.
  3. **The choice's seconds:** the choosing player sees "Time left to choose: m:ss" under the
     choice's explanation. Easy to undo.
  4. **The client's clock:** the game host's view event now carries the message's `serverTime`;
     the store keeps how far the server's clock is ahead of the browser's at each view
     (`clockOffsetMs`, FE-03: no second store), and each time shown counts down once a second
     from the view and that offset. No message is sent for it (DO-05). Easy to undo.
- **Where:** `src/client/TurnClock.tsx`, `TribeTimeBank.tsx`, `ChoiceTimeLeft.tsx`,
  `useServerNow.ts`, `clockText.ts`, `TribeCard.tsx`, `GameStore.ts`,
  `src/hosts/RemoteGameHost.ts`, `src/shared/GameHostEvent.ts`; tests in
  `src/client/GameScreenTime.test.tsx`.

## Q130. The shortened clock and its browser test (phase 10, item 5.2)

- **From:** the builder of phase 10, item 5.2 (2026-12-22).
- **Questions and solutions:**
  1. **Where the scale lives:** the match's setup saves `clockScale` (beside `startedAt`), and
     the state carries it too (`GameState.clockScale`), so the engine scales every TL1 and TL2
     duration (time limit, free time, the 15-minute bank and its cap, the choice's 30 and 5
     seconds) without a new argument to `apply`; scaled times are rounded to whole ms. The view
     needs nothing new: its deadlines and banks are already scaled. Matches made without a scale
     (the simulator, the scenarios, every test) keep scale 1. Options: pass the scale to every
     transition. Easy to undo.
  2. **The save format stays version 8:** the saved state and setup gain `clockScale` without a
     version raise, since version 8 has never been deployed (rooms saved by the live site are
     version 7 and close on load). A local room saved earlier in this phase fails to load; clear
     `.wrangler/state` once. Options: raise to 9. Easy to undo.
  3. **`CLOCK_SCALE`** is read from the Worker's environment only when it is a positive number;
     anything else keeps the real clock. It is set nowhere but in the browser test's own server.
     Easy to undo.
  4. **The browser test's server** is a second entry of Playwright's `webServer`
     (`e2e/SCALED_CLOCK_SERVER.ts`): `wrangler dev` on port 8789 (inspector 9239) with
     `--var CLOCK_SCALE:0.05` and its own local state folder (`.wrangler/scaled-clock`, its
     database migrated first), started and stopped by Playwright like the main server. At 0.05
     the first turn lasts 15 seconds, 8.25 of them free, and the bank is 45 seconds, so a turn
     left alone ends after 15 seconds with the bank at 0:38. Options: start it from the test
     itself (Playwright then cannot stop `workerd` on Windows, CF-06). Easy to undo.
- **Where:** `src/rules/scaledMs.ts`, `REAL_CLOCK_SCALE.ts`, `createMatchSetup.ts`,
  `turnDeadlineOf.ts`, `stopTurnClock.ts`, `endTurnClock.ts`, `choiceDeadlineOf.ts`,
  `clockViewOf.ts`, `withClocksSettled.ts`; `src/server/clockScaleOf.ts`, `startRoomMatch.ts`,
  `MatchSetup.ts`, `Room.ts`; `playwright.config.ts`, `e2e/turnTimeOut.spec.ts`; tests in
  `src/rules/clockScale.test.ts`, `src/server/clockScaleOf.test.ts`.

## Q131. The map picture in browser tests, the scaled-clock server's protection and the choice scenarios (phase 10, review findings F2, R2, R3)

- **From:** fixer B of phase 10 (2026-12-23).
- **Questions and solutions:**
  1. **The map picture (F2).** The canvas screenshot of `steadyMapPicture` takes in the HTML
     over the map, and the top bar's "Turn ends in" and "Free time" change every second; the
     two pictures of "the whole island again" differed only there (2 pixels at the edge of a
     masked value, since a value's box is as wide as its text). The helper now also masks the
     top bar's whole clock list and each tribe line's time bank (`e2e/liveTimeTexts.ts`); the
     assertion is unchanged. Options: stop the clock in the test (no way to do it from the
     browser). Easy to undo.
  2. **The scaled-clock server's command (R2, protected, WF-04).** `e2e/SCALED_CLOCK_SERVER.ts`
     is added to `kit.json` `protectedPaths`, since the protected `playwright.config.ts` runs
     its command. Options: move the command into `playwright.config.ts` (`turnTimeOut.spec.ts`
     would then import the config for the server's address). Easy to undo.
  3. **Scenarios for TL2.2 (R3, harness, WF-05).** Four scenarios in `time.yaml`, required in
     phase 10: a choice ends when the bank runs out before its 30 seconds (bank 10: ends at
     15 seconds); a choice that waits after an escape has its own 30 seconds (the attacked
     tribe's escape after 20 seconds, then its unit loss still waits 25 seconds later, bank
     865); the turn player's own choice after a Health price stops their turn clock (bank 895
     after 10 seconds, not 885); and the turn player whose own choice timed out ends their turn
     (Q126.4). Each `then` fails under the other reading. Easy to undo.
- **Where:** `e2e/steadyMapPicture.ts`, `e2e/liveTimeTexts.ts`; `kit.json`;
  `harness/scenarios/time.yaml`, `harness/required.yaml`;
  `docs/plan/phase-10-time-limits.md` (For the owner's approval).

## Q132. Settled at the start of phase 11

- **From:** the starter of phase 11 (2026-12-23), reading the phase file against `accounts.md`,
  its scenarios and the live site.
- **Questions and solutions:**
  1. **The email service** (AC1.4, RM7.5, CF-03): **Brevo**, free plan. It sends 300 emails a day
     without a time limit or a credit card, and its API is included
     (https://www.brevo.com/products/transactional-email/ and https://www.brevo.com/pricing/,
     read 2026-12-23; the pricing page adds "once we approve your account for sending"). One
     verified address is enough, without a domain: Brevo replaces a free-mail sender such as
     gmail.com with an address of its own (`…@<number>.t-sender-sib.com`), so the mail passes
     the receivers' sender checks, but players see an unfamiliar address and the mail may land
     in spam (Brevo's help article 14925263522578; read only through a search result, since the
     page refuses automated reading). AC1.4's notices already say to look in the spam folder. A
     domain, if the owner ever buys one, fixes this without a code change. Options: Resend (100 a
     day, https://resend.com/docs/knowledge-base/account-quotas-and-limits; little room over 90,
     and built around a sending domain of one's own), Mailjet (200 a day,
     https://www.mailjet.com/pricing/; takes a single address, but no replacement of a free-mail
     sender was found in its documentation, and it advises against one), Cloudflare Email
     Service (the Free plan reaches only the account's own verified addresses,
     https://developers.cloudflare.com/email-service/platform/pricing/). The call is
     `POST https://api.brevo.com/v3/smtp/email` with the header `api-key`; 201 is sent. No
     package is added. Easy to undo: one file knows the service.
  2. **The human check** (AC1.12): Turnstile is free, with 20 widgets and unlimited checks
     (https://developers.cloudflare.com/turnstile/plans/, read 2026-12-23). The phase file asked
     the owner for it, but `npx wrangler turnstile widget list` answers with the login already on
     this computer, and phase 01 planned it as Claude's work (Q24.6), so Claude makes the widget
     (item 7) and the owner has steps only as a fallback. The pages read do not say whether a
     `workers.dev` hostname is accepted; item 7 finds out first. Easy to undo.
  3. **The site-wide email cap** (AC1.9, RM7.5): the phase file left it to 14, but the scenario
     "An email over the site-wide cap is refused" is required in 11. Built in 11, beside the
     other two counts; 14 keeps the chat cap. Option: move the scenario to 14. Easy to undo.
  4. **Scenarios that need phase 13.** Four scenarios of phase 11 need saved games or leaving a
     match (SV2, SV4), which the approved plan builds in 13, and this phase's known gaps say so:
     "A guest user signs up during a match and keeps their saved games", "A guest user who logs
     out leaves their match and cannot log back in", "Deleting an account leaves its running match
     and the room it is waiting in" (accounts) and "A player who left their running match shows as
     online" (players online). They carry phase 13 in `required.yaml` now. This moves
     requirements to a later phase, so it needs the owner's approval (TE-04). Server tests in 11
     cover what does not need leaving: a guest who logged out cannot log back in, and a deleted
     account leaves the room it waits in. Option: build SV4 in 11, about a phase-13 item
     brought forward. Easy to undo.
  5. **The player icon pictures** (AC2.5): the phase file said "drawn for this phase"; the spec
     says animals from game-icons.net, CC BY 3.0, with the licence file. The spec wins (WF-03).
     The scenarios' `wolf-head` (Lorc) and `bear-head` (Delapouite) exist there. The files are
     copied from https://github.com/game-icons/icons. Option: change the spec. Easy to undo.
  6. **Logins** (AC1.5, AC1.14). **Hard to undo:** a migration on the live database. A new table
     holds one row per login (the token's SHA-256, the account, the last use), filled from
     `accounts.token_hash` so that today's guests stay logged in; the old column stays, unused,
     as D1-02 asks. The last use is stored as the end of the UTC day it happened on and written
     at most once a day. A login or guest is out of time when that moment is 90 days ago: never
     sooner than 90 days, and at most two days later, as AC1.16 says. The other new columns and
     tables of the phase (email, password hash, links, failed logins, email counts, username and
     icon changes, icon) are only added too. Option: wipe the live data, allowed before
     version 1.
  7. **`not_logged_in` or `invalid_token`:** a request without a token, or with one whose login
     ran out, gets `not_logged_in`; a token no login has gets `invalid_token`. The client treats
     both alike: it forgets the token and shows the logged-out lobby. Easy to undo.
  8. **Password hashing** (AC-02): the Free plan gives a Worker request 10 ms of processor time
     and a SQLite-backed Durable Object request 30 seconds
     (https://developers.cloudflare.com/workers/platform/limits/,
     https://developers.cloudflare.com/durable-objects/platform/limits/), and a strong PBKDF2
     takes far more than 10 ms. So passwords are hashed and compared in a Durable Object of a new
     class, one object per account. **Hard to undo:** a new class needs two deploys to remove
     (DO-07). PBKDF2-SHA-256 with a target of 600,000 iterations; if the runtime refuses that
     many in one call, several calls are chained. The stored text names the method and the
     iterations, so they can be raised later. A login for a name or address no account has does
     the same work, so its time does not tell. Options: a weak hash inside 10 ms; the paid plan.
  9. **Players online** (AC3): one Durable Object for the whole site holds a hibernating
     WebSocket from every open tab, logged in or not, and sends the list when it changes.
     Options: asking the Worker again every few seconds (each ask is a request of the daily
     100,000). Outgoing messages are free, and each open tab costs one request. **Hard to undo**
     for the same reason as 8; both classes come in one migration tag if the items allow it.
  10. **Time in the site scenarios:** the step `wait` moves every time stored in D1 back by the
      seconds waited, in the driver, so the Worker needs no test clock. Option: a clock setting
      in the Worker, which would be a test path in production. Easy to undo.
  11. **Stand-ins for the outside services:** the Worker reads the addresses of the email service
      and of Turnstile's check from optional settings, and uses the real ones when they are not
      set. The harness, the server tests and the browser tests point them at a small local server
      that records emails and fails the check on request. Nothing in the tests reaches Brevo
      or Cloudflare. Easy to undo.
  12. **Emailed links** carry their token after `#`, which browsers do not send to the server, so
      it reaches no request log (AC-03); the page posts it. Only its SHA-256 is stored. Easy to
      undo.
  13. **Logged out:** the lobby, with "Sign up" and "Log in", is the screen the scenarios call
      `login`; players online show there too (AC3.1). `log_in` is offered only when logged out, so
      a guest logs out first (AC1.5) and no reason code is needed. A reset link opened in a
      browser where a guest is logged in warns first that the guest account is lost there. Easy
      to undo.
  14. **The contact address** (AC4.1) is an email address only the owner can choose to publish.
      The repository is public, so it and the sending address are Worker secrets, never in the
      repository; the privacy page gets the contact address from the Worker. Easy to undo.
  15. **The order of checks** in an account step: the message can be read, the login, the fields'
      own rules, the human check, then what is taken and the email limits. A token of the human
      check works once, so a typing mistake must not use it up. Easy to undo.
  16. **The daily cleanup** (AC1.16) is a Cron Trigger, 5 of which the Free plan includes (the
      Workers limits page above). Easy to undo.
- **Where:** `harness/required.yaml` (4); `docs/plan/phase-11-accounts.md`;
  `docs/plan/README.md`; the rest in the Progress items named there.

## Q133. Settled while building logins (phase 11, item 1)

- **From:** the builder of item 1 (2026-12-23).
- **Questions and solutions:**
  1. **When a logged-out guest account counts as unused** (AC1.14, AC1.16): its login row is gone, and
     the last use with it, but AC1.16 deletes it only 90 days after that use. Logging out copies the
     last use to a new column, `accounts.last_used_at`, for guests only. Option: delete the account at
     once, sooner than AC1.16 allows. **Hard to undo**, as part of the migration of Q132.6.
  2. **The old column `accounts.token_hash`** cannot be empty and is unique, so a new account must
     still fill it. It gets the hash of the first login's token, so the old code, if it has to be
     deployed again, still knows the guests; when a guest logs out it is replaced by a random value.
     The new code looks a token up only in `logins`. `wrangler rollback` cannot bring the old code
     back (review finding R10): Cloudflare refuses a rollback past a change of the Durable Object
     classes, which this phase makes (Q132.8, Q132.9;
     https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). The way back is a
     new deploy of the old code that keeps the new classes and tables; its steps are in
     `docs/plan/phase-11-accounts.md`, "The way back".
     A guest made by the old code between the migration and the new code going live has no login row.
     The new code repairs that by itself (review finding R4): the new column
     `accounts.login_recorded` is 0 only for such guests, because the old code does not fill it, and
     each gets a login row from `accounts.token_hash`, counted as used on the day they were made.
     This happens when a token is not found, so the guest stays logged in, and in the daily cleanup,
     so a guest who never returns is deleted after 90 days (AC1.16). Options: a statement run by hand
     on the live database after the deploy; a trigger that fills `logins`, which the tests here
     cannot try on the live database. The column is **hard to undo**, like the rest of the
     migration.
  3. **`wait` in the site driver** (Q132.10) moves every column whose name ends in `_at`, found in the
     database itself, so a later table cannot be forgotten. Option: a list kept by hand. Easy to undo.
  4. **Closing the connection of an ended login:** the room closes it with code 4001, counts the seat
     as away at once and ignores whatever the browser still sends on it. Easy to undo.
- **Where:** `migrations/0003_logins.sql`, `migrations/0008_missing_logins.sql`,
  `src/server/recordMissingLogins.ts`, `src/server/logOut.ts`, `src/server/findLogin.ts`,
  `src/server/Room.ts`, `tools/harness/siteTimeColumns.ts`.

## Q134. Settled while building the human check (phase 11, item 2.1)

- **From:** the builder of item 2.1 (2026-12-23).
- **Questions and solutions:**
  1. **How the browser learns the site key** (AC1.12): `GET /api/human-check` answers with the site key
     and the address of Turnstile's script, from the Worker's settings. The browser asks once per
     page, when the first check is needed. Options: the key built into the page, which would need a
     different build for the tests than for the live site; the key in every site view. Easy to undo.
  2. **Where the check shows:** in a panel under the current screen, opened when the player presses
     the button, so that Turnstile's script loads only for someone who needs it (FE-09). It is not a
     modal dialog, because the keyboard could not be kept inside a dialog that holds Turnstile's own
     frame. A token works once, so a new guest who creates a room passes two checks in a row; most
     pass by themselves. Cancel ends the request without a message. Easy to undo.
  3. **When the check fails in the browser** (the script does not load, or Turnstile reports an error),
     nothing is sent, and the player sees the text of `human_check_failed`. Easy to undo.
  4. **When the server cannot ask Turnstile** (no secret, no answer within 5 seconds, an answer it
     cannot read), the check counts as failed. Option: let players through, which would open the site
     to robots whenever Turnstile is down. Easy to undo.
  5. **One setting for Turnstile's address** (Q132.11), `TURNSTILE_ADDRESS`, moves both the script and
     the server's check, so the browser tests do not reach Cloudflare either. Easy to undo.
- **Where:** `src/server/passesHumanCheck.ts`, `src/server/humanCheckSettingsOf.ts`,
  `src/client/HumanCheckPanel.tsx`, `src/client/HumanCheckDesk.ts`, `tools/stand-ins/`.

## Q135. A room with many overdue time-outs (phase 11, finding C1)

- **From:** the fixer of C1 (2026-12-23).
- **Question:** a room whose alarm has not run for a long time made all its overdue time-outs in one
  go (Q124.12). About 5,500 of them overflowed the call stack at every try, so the match stood still;
  45 rooms with about 550 each kept the server from answering for 13 seconds. How does a room catch up?
- **Solution:** while nobody is connected to the room, an alarm run makes at most 20 overdue
  time-outs and sets the next alarm 5 seconds later, until the room has caught up. When a player
  connects or sends a message, and when an alarm runs with a player connected, every time-out
  already due is made first (Q124.7), so a player who opens the match sees it as it stands now.
  Each time-out still counts from its own deadline and is logged (TL3.1 to TL3.3), as before. It
  costs one alarm write per 20 time-outs, less than normal play (`alarm-writes-per-turn`).
  Options: all in one run without recursion (the server stands still); a few per run without a
  pause (tried: with 52 rooms the local server stayed slow for over 30 seconds and a browser test
  failed); skip the overdue turns (against TL3.1). Easy to undo.
- **Where:** `src/server/makeDueTimeOuts.ts`, `src/server/Room.ts`,
  `src/server/TIME_OUTS_PER_ALARM_RUN.ts`.

## Q136. Settled while building the guest's first name (phase 11, item 2.2)

- **From:** the builder of item 2.2 (2026-12-23).
- **Questions and solutions:**
  1. **How the name is made** (AC1.2): three words, one from each of three lists of 32 (such as
     "Swift River Hunter"), each word at most 6 letters, so a name is at most 20 characters; 32,768
     names. The Worker draws 5 and suggests the first that is free. If all 5 are taken, it suggests
     a word with a random number, not looked up. Easy to undo.
  2. **What `open_site` answers without a login:** a message of its own, `visitor_view`, with the
     name. A token that is wrong or out of time is still refused, and the browser then asks again
     without it. The name is not reserved: if someone takes it first, the player sees
     `username_taken`. Easy to undo.
  3. **When the name arrives late** or not at all, the lobby is already usable with an empty field;
     a name never replaces what the player typed, or a field they emptied. Easy to undo.
- **Where:** `src/server/suggestUsername.ts`, `src/server/visitorViewMessage.ts`,
  `src/shared/VisitorViewMessage.ts`, `src/client/SiteStore.ts`, `src/client/Lobby.tsx`.

## Q137. Settled while building passwords, signup and login (phase 11, item 3.1)

- **From:** the builder of item 3.1 (2026-12-23).
- **Questions and solutions:**
  1. **How many iterations one call takes** (AC-02, Q132.8). The local runtime takes 600,000 in one
     call (about 430 ms; 100,000 about 90 ms), but it proves nothing about the live site: the
     runtime's published source sets a default of at most 100,000 per call
     (https://raw.githubusercontent.com/cloudflare/workerd/main/src/workerd/io/limit-enforcer.h, read
     2026-12-23), and Cloudflare's Web Crypto page names no limit. So a password is hashed by six
     calls of 100,000, each hashing the result of the one before with the same salt; an attacker has
     to do all 600,000. A test fails if any call asks for more than 100,000. The stored text is
     `pbkdf2-sha256:6x100000:<salt>:<hash>`, so a later version can raise the numbers and still read
     old ones. The password is first brought to one Unicode form (NFKC), so that the same letters
     typed on two keyboards match. Options: one call of 600,000, likely refused on the live site;
     100,000 only, weaker. **Hard to undo** once players have passwords.
  2. **Processor time on the Free plan.** Cloudflare's Durable Objects limits page gives 30 seconds
     per request without naming a plan, but also says that Durable Objects have the same limits per
     call as Workers, whose page gives 10 ms on the Free plan (both read 2026-12-23, links in Q132.8).
     The two do not agree, and only a login on the live site can tell; item 7 looks at it. If it is
     refused, the options are the paid plan or a much weaker hash.
     **Answered 2026-12-23** by a temporary Worker on the live account (the owner agreed; deleted
     afterwards): in a Durable Object 65 of 65 hashes of 6 calls of 100,000 worked, in 0.2 to 0.45 s
     each, and 6 of 6 of 120 calls; in a plain Worker 17 of 40 and 6 of 6 were cut off (error 1102).
     So the Free plan's 10 ms does not hold for a Durable Object, and the design stands. One call of
     600,000 was refused: the live site takes at most 100,000 per call.
     **On the finished site** (the owner's signup and login, 2026-12-23): two hashes, each about 0.1 s
     of processor time in the Durable Object, both successful.
  3. **The database** (migration `0004`): the address, its compared form, whether it is confirmed,
     when it was entered and the password hash, in `accounts`; failed logins in a table of their own,
     under the account's id or a one-way hash of what was typed. Only additions. **Hard to undo**, as
     part of the migration of Q132.6.
  4. **What failed logins are counted on** (AC1.13): the account, whichever of its username and address
     was typed, since the spec says "on an account"; a name or address no account has is counted on
     its own. The Progress note had said per typed name. Known cost: whoever fails 3 times with a
     username and is then asked for the check with an address learns that the two belong together.
     Option: per typed name, which gives 3 more tries. Easy to undo.
  5. **Signing up twice:** no reason code fitted, so `already_registered` was added to `HARNESS.md`.
     Easy to undo.
  6. **Many tries at once:** a login is counted as failed before its password is compared, and a
     success clears the count, so sending many at the same moment gives no extra tries. Easy to undo.
  7. **Which object hashes:** at a login the one named after what was typed, whether an account has it
     or not, so that both take the same time; at signup the one of the account. Easy to undo.
- **Where:** `src/server/derivePasswordHash.ts`, `src/server/PASSWORD_COST.ts`,
  `src/server/PasswordHasher.ts`, `src/server/logIn.ts`, `src/server/noteLoginAttempt.ts`,
  `src/server/signUp.ts`, `migrations/0004_passwords_and_addresses.sql`, `harness/HARNESS.md`.

## Q138. Settled while building emails and confirming (phase 11, item 3.2)

- **From:** the builder of item 3.2 (2026-12-23).
- **Questions and solutions:**
  1. **How emails are counted** (AC1.9, RM7.5): one row per email in `sent_emails`, with the account's
     id, a one-way hash of the address in its compared form and the end of the UTC day. The place is
     taken in one guarded write before sending and given back when sending fails, so many requests at
     once cannot pass a limit. The site's cap keeps the rows of a day at 90, so counting them is cheap.
     Option: three counters, more writes for the same answer. The table is **hard to undo**, as part of
     the migration of Q132.6.
  2. **When an email cannot be sent:** signup succeeds without a word (AC1.4). Asking for the link
     again has nothing else to give, so it is refused with a new reason code, `email_not_sent`, added
     to `HARNESS.md`; it changes nothing, and the older link goes on working. For that, a new link is
     stored only once the service has taken its email. An answer that takes longer than 10 seconds
     counts as not sent. Option: say nothing, and leave the player waiting. Easy to undo.
  3. **A signup over an email limit** is refused as AC1.9 says for every action, before the username is
     looked up. So once the site has sent its 90 emails of a day, nobody can sign up until 00:00 UTC.
     Option: let the signup through without an email, against the spec. Easy to undo.
  4. **Both limits reached:** the site's cap is the one named. Easy to undo.
  5. **Asking for the link again with nothing to confirm** (the address is confirmed, or another
     account took it) changes and sends nothing and answers with the normal view, as AC1.10 does for
     an address already confirmed. Easy to undo.
  6. **Who can open a confirmation link:** whoever holds it, in any browser, logged in or not; it says
     only that the address is confirmed and logs nobody in. Easy to undo.
  7. **The email itself** goes out as text and as simple HTML, because Brevo's page for sending
     (https://developers.brevo.com/reference/sendtransacemail, read 2026-12-23) asks for
     `htmlContent`. It names no username, so nobody can put words of their own into an email to a
     stranger. Easy to undo.
- **Where:** `src/server/reserveEmail.ts`, `src/server/sendConfirmation.ts`, `src/server/sendEmail.ts`,
  `src/server/confirmEmail.ts`, `src/server/resendConfirmation.ts`, `src/server/EMAIL_TEXTS.ts`,
  `migrations/0005_emails.sql`, `harness/HARNESS.md`.

## Q139. Settled while building reset, address change, deletion and cleanup (phase 11, item 3.3)

- **From:** the builder of item 3.3 (2026-12-23).
- **Questions and solutions:**
  1. **Where a changed address waits** (AC1.10): two new columns, `accounts.pending_email` and its
     compared form, only added. **Hard to undo**, as part of the migration of Q132.6.
  2. **What a waiting address does:** the account logs in with its old address until the new one is
     confirmed. Asking for the link again sends it to the waiting address. Changing back to the
     account's own unconfirmed address ends the change. When another account confirms the waiting
     address first, it is removed (AC1.11). Option: log in with the waiting address too, although
     nobody has shown that it is the player's. Easy to undo.
  3. **A change whose email cannot be sent** is refused with `email_not_sent` and changes nothing, like
     asking for the link again (Q138.2), also when the address is in use. Easy to undo.
  4. **Where a reset link goes:** to the address as the account confirmed it, not as it was typed now.
     `ann+x@...` counts as `ann@...` (AC1.11), but with some mail services it is another person's
     mailbox. Easy to undo.
  5. **A reset link after the address changed** goes on working for its hour: AC1.17 lists what ends a
     link, and this is not in it. Option: end it, which needs a change of the spec. Easy to undo.
  6. **Open matches in other browsers:** a reset and a deletion end the logins, so the room closes those
     connections too, with code 4001 as at logout (Q133.4). Easy to undo.
  7. **The answer to deleting an account** is `logged_out`, since that is what the browser has to do; a
     requested reset has its own answer, `reset_requested`. Easy to undo.
  8. **When the cleanup runs** (AC1.16, Q132.16): every day at 00:10 UTC. One set of 9 statements in one
     transaction, whatever the number of guests, each found by an index. It also deletes logins
     unused for 90 days, links out of time, failed logins older than 15 minutes and the email counts
     of days that ended. Easy to undo.
- **Where:** `migrations/0006_pending_addresses.sql`, `src/server/changeEmail.ts`,
  `src/server/sendConfirmation.ts`, `src/server/requestReset.ts`, `src/server/resetPassword.ts`,
  `src/server/deleteAccount.ts`, `src/server/deleteAccounts.ts`, `src/server/runDailyCleanup.ts`,
  `wrangler.jsonc`.

## Q140. A faster check (phase 11, finding C3)

- **From:** the fixer of C3 (2026-12-23).
- **Question:** `npm run check` took 4.9 of its 5 minutes with more tests to come. How does it get
  faster without checking less?
- **Solution:**
  1. **Steps together:** a step argument of the check tool may hold several steps joined with ` + `;
     they run at the same time, each prints its output when all are done, and the check stops after
     the group if any failed. Every step stays named as `npm run <step>` (WF-20). `typegen` runs
     before the group, because lint and types read the file it writes. The harness, the tests and the
     build stay one after another, because the harness measures time and the tests use the build
     folder. Option: more at once, which would disturb the time measurements. Easy to undo.
  2. **The site driver** prepares each query once, reads the table and column names once per server
     (they change only by a migration, applied before) and seeds and shifts times in one batch.
  3. **The simulator** decides that a player saw a change as soon as a part of the match that every
     view holds unchanged differs; otherwise it compares the full views as before. The hexes are left
     out of the short cut, since a tribe can see its own birth hex differently. `isHexConnectedTo`
     tests the cheap condition first, with the same answer.
- **Where:** `package.json`, `tools/check/`, `tools/harness/siteStatementMaker.ts`,
  `tools/simulator/findStepProblems.ts`, `src/rules/isHexConnectedTo.ts`.

## Q141. Settled while building usernames and player icons (phase 11, item 4)

- **From:** the builder of item 4 (2026-12-23).
- **Questions and solutions:**
  1. **The database** (migration `0007`, AC2.4 to AC2.6): a column `accounts.icon` and a table
     `profile_changes`, one row per username or icon change with its time, deleted by the daily cleanup
     after 7 days. Today's accounts get a random picture in white on a random dark colour, and the
     players of today's rooms the icon of their account. **Hard to undo**, as part of the migration
     of Q132.6. An account made by the old code between the migration and the new version going
     live gets a white wolf's head on dark grey, which its player can change. Option: two counters per
     account, which cannot say what happened in "any 7 days".
  2. **The pictures** (AC2.5): 32 animals of game-icons.net, from commit `82d9488` of
     https://github.com/game-icons/icons, by Lorc, Delapouite, Caro Asercion and Skoll. Each file was
     rebuilt from its one drawn shape, without the black background, so that the two colours can be
     put on it; `LICENCE.txt` in the folder names every picture's artist, the licence and the change.
     Easy to add to. **A picture must never be removed or renamed** without a migration: stored icons
     name it.
  3. **The icon the player already has** (AC2.6 does not say): changes nothing and is not counted, as
     AC2.4 says of the same username. Option: count it, which would punish a second press. Easy to
     undo.
  4. **Who is who in a room** (AC2.3): a room keeps the username of joining, and a freed name can be
     taken by someone else, so two players of one room can have the same name. The room view now says
     for each player whether it is the viewer and whether they accepted, in place of comparing names.
     Without it, a player who changed their name in a waiting room no longer saw that they had
     accepted. Option: forbid the change while in a room, against AC2.4. Easy to undo.
  5. **The form of a colour** in a message: `#` and six digits or small letters `a` to `f`; anything
     else is `malformed_message`. Easy to undo.
  6. **`raw` messages to the site** were sent without a protocol version and a token, which a scenario
     cannot know, so every one was `malformed_message` whatever its fields said, and "A username with a
     letter outside A to Z is refused" could never get its `username_invalid` (AC2.1). The site driver
     now adds the two to a raw JSON object that does not name them, and `HARNESS.md` says so. The
     malformed messages of signup and icons are now refused for the fault they are about. Option:
     write the letter in the scenario as a YAML escape. Easy to undo.
- **Where:** `migrations/0007_player_icons_and_changes.sql`, `public/player-icons/`,
  `src/shared/PLAYER_ICON_PICTURES.ts`, `src/server/changeProfile.ts`, `src/server/changeUsername.ts`,
  `src/server/changeIcon.ts`, `src/shared/RoomPlayerView.ts`, `tools/harness/completeRawIntent.ts`,
  `harness/HARNESS.md`.

## Q142. Settled while building the players online (phase 11, item 5)

- **From:** the builder of item 5 (2026-12-23).
- **Questions and solutions:**
  1. **Where the list lives** (AC3, Q132.9): one Durable Object of the new class `PlayersOnline` for the
     whole site, in the undeployed migration tag `v2` of `wrangler.jsonc` beside `PasswordHasher`. It
     stores nothing: each open tab's connection carries its login and what the list shows of its
     player, and the object reads them again from the database when told that an account changed.
     **Hard to undo**, as Q132.9 says (DO-07).
  2. **A login that ends while a tab is open** (logout, reset, deletion, the daily cleanup): the tab
     stays connected as a visitor's, since AC3.1 shows the list to everyone. A room closes such a
     connection instead (Q133.4). Option: close it and let the browser connect again, one more
     request. Easy to undo.
  3. **A forged, malformed or expired token** at this connection shows the list without adding the
     player, and is not refused: a browser cannot read why a connection was refused and would try
     again for ever. Nothing is shown that a visitor does not see. Option: refuse with 401, as a room
     does. Easy to undo.
  4. **The order of the list** (AC3 does not say): by username, small and capital letters alike. Easy to
     undo.
  5. **A message from the browser** on this connection has no use (DO-05), so the server closes the
     connection. Easy to undo.
  6. **When the list cannot be updated,** the change that caused it (a new name, a logout, the start of a
     match) still succeeds, and the failure is written to the log without personal data. The list is
     right again at that player's next change or visit. Option: fail the change. Easy to undo.
  7. **Awake time** (CF-01, DO-08), an estimate: every arrival, departure or change keeps the object awake
     for about 10 seconds, 1.25 GB-s of the 13,000 a day. 200 players with two visits of four such
     moments each cost at most 2,000 GB-s. One object awake all day would cost 10,800, so it can never
     pass the limit alone, but beside the rooms (Q20) it can. **Compared once live (2026-12-23):** for
     the owner's test of about 8 minutes, Cloudflare reports 0.11 GB-s for the object in all, less
     than the estimate for one moment. The figures count only the time it was running code; whether
     the bill adds the wait before it sleeps is not confirmed, so the estimate stays as the safe one.
- **Where:** `src/server/PlayersOnline.ts`, `src/server/connectToPlayersOnline.ts`,
  `src/server/refreshPlayersOnline.ts`, `src/hosts/ReconnectingSocket.ts`,
  `src/hosts/createPlayersOnlineFollower.ts`, `src/client/SiteStore.ts`, `wrangler.jsonc`,
  `tools/harness/SITE_TABS.ts`.

## Q143. Settled while building the account screens (phase 11, item 6.1)

- **From:** the builder of item 6.1 (2026-12-23).
- **Questions and solutions:**
  1. **Where a guest signs up during a match** (AC1.3 says "also during a match", UI2.10 did not name a
     place): "Sign up" in the game menu, for guests only; UI2.10 now says so. It opens over the game
     screen, which stays connected behind it. The waiting room has the same button. Option: only in
     the lobby, which a player in a match cannot reach. Easy to undo.
  2. **Confirming takes a button** (AC1.4): the emailed link opens a screen with "Confirm my address",
     and only the button sends it. Some mail services open links by themselves to check them; that
     would use the link up, or confirm an address nobody wanted. Option: confirm on opening. Easy to
     undo.
  3. **A guest who sets a new password with an emailed link** (AC1.7, Q132.13) is told first that they
     cannot get back into the guest account. When the password is set, the browser also logs the guest
     out on the server, so the guest leaves the room they wait in (AC1.14). Option: only forget the
     guest in the browser, which leaves an empty seat in that room. Easy to undo.
  4. **The screens' addresses:** each has its own after `#` (`#sign-up`, `#log-in`,
     `#forgotten-password`), so the browser's back button works. A used link is replaced in the
     address bar. Easy to undo.
  5. **When the human check shows at a login** (AC1.13): the login is sent without it first, and the
     check opens only when the server asks for it. Easy to undo.
  6. **An email that could not be sent at signup** (AC1.4, Q138.2) is not told: the screen says that the
     email is on its way, and to look in the spam folder. Option: a different answer from the server.
     Easy to undo.
- **Where:** `harness/spec/screens.md` (UI2.10), `src/client/AccountScreen.tsx` and the pages it opens,
  `src/client/AccountSteps.ts`, `src/client/SiteScreens.tsx`, `src/client/GameMenu.tsx`.

## Q144. Settled while building the account settings and the lobby (phase 11, item 6.2)

- **From:** the builder of item 6.2 (2026-12-23).
- **Questions and solutions:**
  1. **Where a player in a match changes their account or logs out** (AC1.14 and AC2.4 allow both at any
     time, UI2.10 named no place): "Account settings" in the game menu, for every player; UI2.10 now
     says so. It opens over the game screen like "Sign up" (Q143.1). The lobby and the waiting room
     have the same link. Option: only outside a match, which a player in a match cannot reach until
     13. Easy to undo.
  2. **What a player sees of their own address** (AC1.4, AC1.8, AC1.10): the site view of a registered
     user holds their address, whether it is confirmed and a new one that waits. It goes to that
     player only; a room's players show no address. A new address that is in use elsewhere shows as
     waiting like any other. Option: a request of its own for the settings. Easy to undo.
  3. **Logging out takes a second screen**, for a guest with the warning of AC1.14 and "Sign up" beside
     it, for a registered user with the word that their seats stay. Option: a registered user logs out
     at one press. Easy to undo.
  4. **Colours that are too alike** (AC2.6) are refused by the server when the player saves, not marked
     while they choose, because the browser decides nothing (FE-02). The icon shows large in its new
     colours meanwhile. Easy to undo.
  5. **The players online** (UI3.1) stand beside the lobby and scroll on their own, so a long list does
     not make the page longer. They show in the lobby only. Easy to undo.
  6. **The tribes panel** shows each player's icon before the name; on screens under 1920 pixels wide the
     word Playing, Waiting or Away moves below the name to make room. Option: leave the icon out
     there, against AC2.5. Easy to undo.
- **Where:** `harness/spec/screens.md` (UI2.10), `src/server/siteViewOf.ts`, `src/shared/OwnEmail.ts`,
  `src/client/AccountSettingsPage.tsx` and the pages beside it, `src/client/PlayersOnlineList.tsx`,
  `src/client/TribeCard.tsx`.

## Q145. Settled while building the privacy notice (phase 11, item 6.3)

- **From:** the builder of item 6.3 (2026-12-23).
- **Questions and solutions:**
  1. **Stored times AC4.1 did not name** (Q141.1): the times of username and icon changes are kept for
     7 days. AC4.1 and the notice now say so.
  2. **How long things really stay** (AC4.1): the cleanup runs once a day, so what has run out can
     still be stored for a while: failed logins and emailed links up to a day, logins and guest
     accounts up to two days (AC1.16). AC4.1 and the notice now say "up to two days longer". Option:
     clean up more often, which costs more database reads for no use to a player. Easy to undo.
  3. **How the page is made:** a second page of the client build at `/privacy/`, with the site's own
     styles, opened in a new tab like the rules, so a half-filled signup form stays. It asks the
     Worker for the contact address at `GET /api/contact-address` (Q132.14); without an answer it
     says that the address could not be loaded. Option: a screen of the game page, which would load
     the whole site for a text. Easy to undo.
- **Where:** `harness/spec/accounts.md` (AC4.1), `privacy/index.html`, `src/client/PrivacyNotice.tsx`,
  `src/server/publicSettingsAt.ts`, `e2e/privacyNotice.spec.ts`.

## Q146. Settled while connecting the live services (phase 11, item 7)

- **From:** the builder of item 7 (2026-12-23).
- **Questions and solutions:**
  1. **A `workers.dev` hostname for Turnstile** (left open in Q132.2): Cloudflare accepts it. The widget
     `dawn-of-man` exists in the project's account for `dawn-of-man.dawnofman.workers.dev`, mode
     Managed, region World, no pre-clearance; there was none before. Its secret went straight to the
     Worker as `TURNSTILE_SECRET_KEY` without being shown. That it passes a real visitor is seen only
     after the deploy. Easy to undo.
  2. **The site key** is public and stands in `wrangler.jsonc` under `vars`; `npm run dev` and all tests
     replace it. The four new secrets are under `secrets.required`. Local runs without them print a
     warning and go on. Easy to undo.
- **Where:** `wrangler.jsonc`; the project's Cloudflare account.

## Q147. Settled while fixing the endless reconnecting (phase 11, review finding R2)

- **From:** fixer B (2026-12-23).
- **Questions and solutions:**
  1. **A tab the room tells that its login has ended** (code 4001, Q133.4) stops reconnecting, forgets
     the login and shows the lobby as a visitor, without a message, like a visit with an ended login.
     It does not ask the site whether that is true, because the room only says so after the login is
     gone. Easy to undo.
  2. **A tab that missed it** cannot tell a refused connection from a lost one: the browser hides the
     answer. From the third failed try in a row on (about 7 seconds), every failed try also sends
     `open_site`; an ended login shows the lobby. It asks at every try, not once, because the login
     can end, or the network return, later in the same outage. While the browser is offline this costs
     nothing; while the site answers and only the room does not, the requests double, to at most 4 a
     minute. Option: ask once per outage, which leaves such a tab retrying for ever. Easy to undo.
  3. **An unanswered `open_site` of this kind shows no notice of its own:** the match already says
     "Reconnecting". Easy to undo.
  4. **Two tabs of one browser** share the saved login: a tab whose login ends erases the saved one
     only if it is its own, so a new login made in another tab (a password reset) stays. Easy to undo.
- **Where:** `src/hosts/ReconnectingSocket.ts`, `src/hosts/RemoteGameHost.ts`,
  `src/client/useOpenGameStore.ts`, `src/client/SiteStore.ts`, `e2e/accountSettings.spec.ts`.

## Q148. Settled at the start of phase 12

- **From:** the starter of phase 12 (2026-12-23), reading the phase file against `rooms.md`, its
  scenarios and the code of phase 11.
- **Questions and solutions:**
  1. **Scenarios that need later phases.** Five scenarios need saved games or leaving a match (SV2 to
     SV4, phase 13): "The chat of a saved game is kept and goes on when it continues", "A player who
     left the match and its room takes no further part in its chat" (chat), "The 24 hours of the room
     start again when a rematch ends" (after the match), "A saved game that expires is deleted with its
     replay record" (replays) and "A player waiting to continue a saved game cannot join another room"
     (rooms). One needs the daily counts (RM7, phase 14): "A match in a test room counts toward no
     limit". They carry phase 13 and 14 in `required.yaml` now. This moves requirements to a later
     phase, so it needs the owner's approval (TE-04). Server tests in 12 cover what needs neither: the
     24 hours after a rematch that is played to its end. Option: build leaving, saved games and the
     daily counts now. Easy to undo.
  2. **The limit of 3 unfinished matches (RM1.12) is built in 12,** as its Covers say, although only
     phase 13 makes saved games: a new table lists each player's unfinished matches, filled when a match
     starts and emptied when it ends, and the scenarios put saved games into it directly. A player with
     3 is told so before `already_busy`, as the scenario of a player with 2 saved games and a running
     match expects. Option: move the three scenarios to 13. Easy to undo.
  3. **Where a room lives.** The `rooms` row in D1 stays the one truth for a room's players, size,
     state and start question, because joining must be decided across rooms at once (RM2.1) and the
     lobby lists them. The room's Durable Object holds the connections, the one alarm (DO-04), the chat,
     the mutes, the rematch question and the matches. Whatever changes the row tells the room, which
     reads it again, sends it to its players and moves its alarm. Leaving, sizes and the start question
     are site messages; the chat, mutes and the rematch go over the room's connection. Option: the
     whole waiting room in the Durable Object, with D1 as its index. Easy to undo before the deploy.
  4. **The database change. Hard to undo:** a migration adds the time a start question was asked, the
     time a match ended and a mark for test rooms to `rooms`, and tables for the 2-minute waits, the
     unfinished matches (filled from the running rooms) and the replay records by room code. It also
     closes the rooms that are waiting at that moment, since nobody in them is connected yet and nothing
     would ever remove them; their players find themselves in the lobby. Running matches go on.
     Option: keep waiting rooms and clean them up daily. Going back to the previous version needs two
     more commands, since the old code cannot read a room whose match has ended; they are under "Going
     back" in the phase file (review finding R1).
  5. **The public list (RM1.7)** did not say how long it can get or whether full rooms show. It shows
     rooms with a free place, at most the 40 that have waited longest, which keeps the lobby within its
     100 database rows. The connection that carries the players online also carries this list, so no
     browser asks again and again. Options: every room, page by page; asking every few seconds. Easy
     to undo.
  6. **A player who joins but never connects (RM1.11)** would hold a place for ever. Their 10 seconds
     run from joining. Easy to undo.
  7. **One tab (RM3.1)** speaks of the match. It now holds for the room before and after it too;
     otherwise two waiting tabs would both become the game when it starts. Option: only from the start.
     Easy to undo.
  8. **Undoing a mute (RM5.6)** did not say what happens to the messages sent meanwhile. A mute hides
     all of that player's messages and undoing it shows them all again. Option: those sent during the
     mute stay hidden for good, which needs a note per message and player. Easy to undo.
  9. **A scenario broke RM5.5:** in "A mute lasts until it is undone" Ann sent two messages with no time
     between them. It now waits 2 seconds. The spec wins. Easy to undo.
  10. **A password reset that tells nothing (AC1.7, the owner's decision).** The daily email limit of an
      address and a failed sending are known only for addresses with an account, so telling them would
      give the account away as `email_not_confirmed` did. After the address is found valid and the human
      check passed, the answer is always the same, and the account is looked up and the email sent only
      after the answer is on its way, so its time tells nothing. The site-wide cap of 90 emails is still
      told, checked alike for every address. The notice says what to do when no email comes. The
      scenarios of the refused reset and of the fourth email of the day change with it (item 8). Option:
      refuse at the limit, counting requests for unknown addresses too, which still differs once other
      emails went to the address. Easy to undo.
  11. **The chat's place on the game screen:** the phase file said the game menu, UI2.10 says the game
      screen. The spec wins (WF-03); the phase file is corrected.
  12. **Replays (RM6):** a room can hold several matches in a row (rematches), and its code can be used
      again after it is deleted. Each ended match keeps its own record in the room's Durable Object for
      30 days, removed by the room's alarm; the export by room code gives the latest match with that code,
      and the export by room id stays. Option: copy the records to D1, which has 5 GB for everything.
      Easy to undo.
  13. **Leaving a running match** is phase 13, so `leave_room` for a running room is refused with
      `room_not_waiting` until then. Easy to undo.
  14. **Small cases of the start question (item 1.1), which the spec leaves open.** An owner who sets
      the size the room already has changes nothing, so the 20 seconds cannot be started again that
      way. A player who has accepted can still decline until the match starts. For a room that is full
      and that the player may not rejoin yet, `room_full` is told first. Options: refuse the same size;
      make an acceptance final. Easy to undo.
  15. **When a match has started.** The last yes makes the room `running` in the database, in one step
      with everybody's acceptance, and only then does the room's Durable Object make the match. A
      player who leaves or declines at the same moment therefore either stops the start or comes too
      late, never both. If the second step fails, `accepted` stays filled and the next connection to
      the room finishes the start. If the match was made and only the seats could not be written, its
      clock already runs while the players still see the old screen, until one of them connects or
      reloads (review finding R8). Option: make the match first, as before, which could leave a match
      behind for players who are no longer in the room. Easy to undo.
  16. **The waiting room's connection (item 1.2).** The spec leaves open:
      - **Which comes first** when a player's 10 seconds away and the 20 seconds of the start question
        have both run out before the room could act: the one that ended first counts. A player who had
        been away for 10 seconds before the question ended ends the asking, and nobody gets a rejoin
        wait (RM1.10).
      - **Several windows:** a player is away only when all their connections to the room are closed.
      - **Someone who is not in the room** and connects to it gets `not_in_room` and is closed; before,
        the connection stayed open and every message was refused.
      - **Close codes:** 4002 for a player who is no longer in the room, 4003 for one who did not accept
        the start in time, so the browser can say why (item 1.3).
      - **A room that was not told of a change:** a room that cannot read its row tries again after a
        minute, and the daily cleanup tells the 200 oldest waiting rooms to look at their rows. A
        forgotten room can therefore stay listed for a day at most, unless over 200 older ones wait.
        Option: a check every few minutes, which costs database reads all day. Easy to undo.
  17. **Scenarios connect players as browsers do.** The site driver connects the players of a waiting
      room in `given`, and a player who creates or joins a room; otherwise RM1.11 would remove them
      after 10 seconds of `wait`. `HARNESS.md` says so. Option: a `connect` step in every scenario.
      Easy to undo.
  18. **The browser follows its room (item 1.3).**
      - **The budget `waiting-room-requests-per-minute`** goes from 20 to 1 and counts what the browser
        still asks once the waiting room's own connection is open: nothing, unless the connection is
        lost. The connection itself now counts in `worker-requests-per-visit` (10), which no longer
        leaves anything out. Option: retire it, which takes a name off the required list (TE-04).
      - **The connection's word counts over the site's.** While the connection to a room is open, the
        room it sent last is shown, also when an older answer of the site arrives after it. Otherwise a
        player could be put back into the waiting room of a match that has started.
      - **Why a player is out of the room** shows as a short notice in the lobby, except when the player
        was just asking the site for something (leaving, declining, logging out). Item 7.1 gives it its
        final text and look. The browser also asks the site once which room the player is in now.
      - **A window made narrower than 1280 px** shows only the message about a larger screen (FE-05) and
        closes the room's connection, as it already did in a match. In a waiting room the player then
        loses the place after 10 seconds (RM1.11). Option: keep the connection behind that message.
      - All easy to undo.
  19. **The public list (item 1.4).**
      - **Who tells the list:** each public room itself, whenever its players, its size or its start
        question changed, because the room also removes players on its own. Option: every site action
        that changes a room, which misses those removals.
      - **When the database is read:** once per change while anyone has the site open, and once when the
        first browser connects after nobody was there or the list's object had slept. A browser that
        opens the lobby otherwise gets the list already read. A list that missed a change is corrected
        by the next change of any public room, and by the daily cleanup at the latest; until then,
        "Join" on such a room is refused with the usual reason.
      - **Two new scenarios** in `rooms.yaml` and the field `public_rooms` of `then` (WF-05), since no
        scenario looked at the list itself: "The lobby lists the public rooms with a free place, and no
        private or full one" and "A public room is listed again when a decline frees a place". Option:
        server tests only.
      - All easy to undo.
  20. **Room in the check's 5 minutes (finding F2).** The simulated matches are played while the
      scenarios run, the harness runs beside lint and types, and the engine's and client's tests run in
      threads instead of processes. Every file still has its own isolated environment, and no count,
      test or budget changed. Options: the tests beside the harness too (tried; client tests ran out of
      time), or a higher `check-time` budget (WF-06). Easy to undo.
  21. **One tab and refused messages (item 2).**
      - **The newest connection wins,** whichever browser or login it comes from: it closes the player's
        older one with code 4004. This replaces "several windows" in 16 and Q128.2.
      - **The old tab does not reconnect.** It shows that the room was opened somewhere else, with "Take
        it back", which moves the room there. Every page of the site opens the room, an account page
        too. A tab that was offline when the room moved does not know it and takes the room back when
        it reconnects; the other tab then shows the notice. Option: a number per tab, so that only the
        player can move the room.
      - **A login that ends in another tab** (Q147) shows the lobby at once in the tab that has the room.
        A tab whose room moved away finds out when the player presses its button.
      - **RM8.6:** the 30th refusal is still answered, then the connection closes with code 4005. The
        page shows why, with "Connect again", and sends none of its unanswered moves again. Option:
        reconnect by itself, which could repeat the same messages in a loop. In a waiting room the
        player's 10 seconds away run meanwhile (RM1.11).
      - All easy to undo.
  22. **After the match (item 3.1).**
      - **The names of players who left:** the end-of-match screen still names every tribe's player, also
        those who have left the room, so the room keeps the match's players beside those in it (a new
        column, `match_players`, in the migration of 4). Option: tribes without a name.
      - **When the 24 hours start:** when the room notes the end in the database, within moments of the
        last turn. If the database is away, the room tries again each minute, and until then its players
        still count as playing. A match that ended before this phase gets its 24 hours from the moment
        its room is next opened.
      - **Joining from an ended room** takes the player out of it only when the new room has a place for
        them; after a refused join they are still in the old one (RM2.2). They need not leave first.
      - **A player who left an ended room** cannot come back into it, and sees nothing more of it.
      - **`leave_room`** stays refused with `room_not_waiting` while a match runs (13 above).
      - **In scenarios** (WF-05), the players of an ended room are connected, and one with fewer players
        than its size has lost the others after the match; `HARNESS.md` says so.
      - All easy to undo.
  23. **Replays (item 5).**
      - **When the record is made:** the room copies the match's seed, setup and actions to a record of
        its own the moment it notes the end, before it tells the database, so a retry keeps the same end
        time. The 24 hours of 22 therefore start at that moment too, also when the database was away.
        Until the room is deleted, the match is stored twice. Option: move the match only when the
        room is deleted, which can lose the end time when the last player leaves at once.
      - **When the room is deleted,** everything but its replay records goes; its one alarm then waits
        for the oldest record to be 30 days old, deletes it and its `replays` row, and empties the storage
        with the last one.
      - **During a match** the alarm belongs to the turns, so a record of an earlier match in the same
        room that turns 30 days old then is deleted at the next connection or when the match ends.
      - **The export by room code** gives the match of the room that has the code now, or else the match
        that ended last with that code. A room waiting for players does not hide an older match.
      - **Not covered:** a room closed because its save is outdated (AR-09) keeps its match for ever, as
        before; its match never ended, and it has no `replays` row. The replay records of earlier matches
        in such a room, and their `replays` rows, are kept for ever too, past their 30 days (RM6.2, review
        finding R7). Phase 13 settles it before anything raises `SAVE_SCHEMA_VERSION`.
      - All easy to undo.
  24. **The rematch (item 3.2).**
      - **Changing one's mind:** a player who accepted can still decline until the match starts, as with
        the start question (14). Option: an acceptance is final.
      - **A player with 3 unfinished matches** can neither ask for a rematch nor accept one; both are
        refused with `too_many_unfinished_matches` (SV2.2). They can still decline.
      - **The size of the room** becomes the number of players in the rematch. Option: keep the old size,
        which would show places nobody can take.
      - **Anywhere but after a match,** asking is refused with `rematch_not_possible` and answering with
        `no_question_open`; `HARNESS.md` says so (WF-05).
      - **When everyone accepted in time but the database is away,** the room tries again each minute, and
        the match starts then, also after the 20 seconds. Option: drop the rematch.
      - **A lost connection:** the browser does not send an asking or an answer again when it reconnects,
        since the question may be another one by then; the room's own message shows where it stands. The
        browser also drops actions of the old match that were never answered. A repeated yes changes
        nothing and is accepted again.
      - **The new match is told by its view:** a match without winners after one with winners is a new
        one, whatever its state version. Option: a match number in every message.
      - All easy to undo.
  25. **The chat on the server (item 4).**
      - **Joining again:** a player who leaves a waiting room and comes back reads only what was sent
        since they came back (RM5.2). Their earlier messages still count toward the 100 (RM5.5).
        Option: show them everything since they joined first.
      - **Which reason is told** when a message breaks several limits: its text first, then the 100
        messages, then the 2 seconds.
      - **Nothing to see:** a message of only invisible characters counts as empty (RM5.4).
      - **Who can be muted:** another player who is in the room now. Anyone else, oneself included, is
        refused with the new reason `cannot_mute` (`HARNESS.md`, WF-05). A mute can be undone also
        after that player left the room.
      - **A lost connection:** the browser sends a chat message or a mute that got no answer again when
        it reconnects; the room answers a message it already has with the saved one (MP-04). Option:
        never send it again, as with the rematch.
      - **A room closed because its save is outdated** (AR-09) deletes its chat too.
      - **The privacy notice** (AC4.1) names the mutes, as item 4 of the phase file asks.
      - All easy to undo.
  26. **Test rooms (item 6).**
      - **Who can create one:** the site's secret and a login, a guest's too. RM2.1 holds: a person who
        is in a room or a match is refused with `already_busy`. The limit of 3 unfinished matches does
        not apply, neither when creating the room nor for a rematch in it, since a test room counts
        toward no limit (RM10.1).
      - **The page** is at `/test-room/`. Nothing links to it and search engines are asked to leave it
        out, but anyone who knows the address sees the empty form; only the request behind it answers as
        an unknown address without the secret. The secret is not stored. Options: no page, only a
        command; the page itself behind the secret.
      - **The bots' pace:** the room's one alarm has a bot take up to 3 actions, then waits a second, so
        the person can follow, their own messages come through, and a bot's turn of about 5 actions
        takes a second or two. The alarm costs a third of a row per action beside its 2 rows (DO-03).
        Options: a whole turn at once; one action each second, which costs a row more per action.
      - **A bot that finds no legal action** in 10 tries ends its turn, and otherwise waits for its clock,
        so it cannot loop. Its clock runs like anyone's.
      - **When nobody is connected** the bots play on and the person's turns run out, as in any match
        (MP-06). A match of bots takes about 2,500 actions, so 5 to 6 % of a day's database rows.
      - **After the match** the bots accept every rematch at once. They never leave, so the room is
        deleted when the person leaves it. Its replay is kept 30 days like any other (RM6.2), for
        finding faults; only the match record of phase 14 leaves it out.
      - **The bots** are called "Bot 1" to "Bot 3", with a random icon, and have no account.
      - All easy to undo.
  27. **The lobby and the waiting room on the screens (item 7.1, D12).**
      - **The lobby** fills the height of the window: creating and joining a room on the left, the public
        rooms beside them, the players online on the right. Both lists scroll inside their own panel, so
        the page itself does not grow with them. Option: everything below each other, as before.
      - **A new room is private** unless the player chooses public, as every room was until now. Option:
        public first, which fills the list sooner but opens a room meant for friends.
      - **The waiting room** shows the owner's mark, the free places and who has not answered yet. Only the
        owner sees the size, as three buttons; a size smaller than the number of players cannot be
        pressed. Option: a drop-down list, which on Windows changes the size with every arrow key.
      - **A player who accepted** still sees "Decline" (14). "Leave room" stays there during the question
        too: leaving has no 2-minute wait (RM1.10), and the text beside the question says what declining
        costs.
      - **A player who is out of the room** sees at the top of the lobby why, the room's code and when they
        can join again: at once, or after 2 minutes. This now also shows after declining. A player who
        pressed "Leave room" sees no notice. Option: a clock counting the 2 minutes down.
      - **Notices** of the site stand above the screen instead of below it, where a full-height lobby
        would hide them.
      - All easy to undo.
  28. **The chat on the screens (item 7.2, D12).** The approved design of the game screen has none
      (`screens.md` UI2.1, WF-05).
      - **On the game screen** a "Chat" button with the unread count sits in the top right corner of the
        map, below the top bar. The chat opens there as a panel over the height of the map, between the
        map and the stats panel. While it is open the island is drawn smaller beside it, so the panel
        covers no hex of the whole-island view, no panel and no button; closing it gives the map its
        room back. Everything else of the screen stays as approved. Options: a button in the top bar,
        which moves the clocks; a panel over the map without making the island smaller; a chat that is
        always open.
      - **In the waiting room** the chat stands beside the room, always open.
      - **The unread count** starts after the player's own last message when the page is opened again,
        since the site does not keep what somebody has read. Option: keep it, which stores more about
        each player.
      - **A message** stays in the field until the room has saved it, and after a refusal, so nothing
        typed is lost. While the 2 seconds run, and for an empty field, the browser says so itself and
        sends nothing.
      - **Mute** is a button beside each other player's name at the top of the chat. A muted player who
        left the room is listed as "A player who left", as the room no longer gives the name.
      - All easy to undo.
  29. **The end of the match and the moved tab on the screens (item 7.3, D12).** The approved design of
      the game screen has no end of the match (`screens.md` UI2.1, WF-05).
      - **Where:** the card "The match is over" of Q104.4 stays at the top of the stats panel and now
        holds everything: the winners with their icons, the players in the room and those who left it,
        the rematch and "Leave room". The map, the boards, the windows and the chat stay usable. Option:
        a screen of its own, or a window over the map, which hides the island. The match record (14) can
        go into the same card or a window opened from it.
      - **The rematch question** shows the seconds left, "Accept" and "Decline", and who has accepted.
        The panel scrolls to it when it is asked; if Discoveries, Traditions or the menu is open, it
        shows at the bottom of that window, since 20 seconds are too short to find it. The player who
        asked still has to accept, as RM4.3 says. When the question goes without a rematch, the card
        says that not everyone accepted, without naming who.
      - **Leaving** goes at once to the lobby, without a question. The card says that a player who leaves
        cannot come back. A player whose ended room closed by itself, or who left it in another tab,
        reads that in the lobby.
      - **After the end** the top bar says "The match is over" instead of whose turn it is, and the
        tribes panel marks the winners instead of "Playing" and "Waiting".
      - **When a rematch starts,** the browser shows the new match only once the room has said who sits
        in which seat, so no tribe shows another player's name. Option: show it a moment earlier, with
        "Player 1" and so on until the names come.
      - **The two notices of a tab without its room** (Q148.21) keep their texts and get the look of the
        site's other panels, as does the request to reload after an update.
      - All easy to undo.
  30. **Browser tests of real matches (item 7.4).**
      - **Ending a match in a browser test:** a match left alone never ends, since the age 6 deck empties
        only when players take cards. The test lets the simulator's bots play both seats over the
        players' own room connections up to the last turn, and does the rest on the screens. Options: write
        an ending into the room's storage (fast, but then no match really ended), or play all of about 2,000
        actions by clicking (far too slow).
      - **One browser test at a time (protected, WF-04):** `playwright.config.ts` sets one worker. With two,
        GitHub's computers, which draw the 3D map without a graphics card, took up to 18 seconds for a
        click, and 3 of 5 jobs at the two larger sizes failed. One at a time takes the same 6 to 7
        minutes. Option: longer time limits (rejected, WF-06). `--workers=2` still works locally (FE-12).
      - **A site secret for tests (protected, WF-04):** `e2e/STAND_IN_VARS.ts` hands the local servers the
        site driver's fixed test secret, which wins over `.dev.vars`. A failed test keeps what was typed in
        its trace, so the tests must never hold a secret used elsewhere. The value is worth nothing
        outside a test server.
      - All easy to undo.
  31. **A rematch the database could not save (review finding R4).** The browser got no answer and its
      buttons stayed blocked. Now every asking and answer gets one: `accepted` once the room has saved it,
      also when the database is away after that, otherwise the new reason `not_saved`: "The server could not
      save that. Try again." `HARNESS.md` names it (WF-05). Option: reuse `rematch_not_possible`, whose
      text would be untrue. Easy to undo.
  32. **Text that runs backwards (RM5.4, review finding R12).** "Other control characters" could be read
      with or without the invisible characters that turn the direction of text around (U+202A to U+202E and
      U+2066 to U+2069). They can make a message read as something else than was sent, so they become
      spaces like the others; the spec says so now, with a scenario. The joiner inside emoji families
      and the direction marks of right-to-left languages stay. Option: let them through. Easy to undo.
- **Where:** `harness/spec/rooms.md` (RM1.7, RM1.11, RM3.1, RM5.6), `harness/scenarios/chat.yaml`,
  `harness/required.yaml`, `docs/plan/phase-12-rooms-and-chat.md`, `phase-13-saved-games-and-leaving.md`,
  `phase-14-match-history-daily-limits-and-maintenance.md`; the rest in the Progress items named there.

## Q149. Settled at the start of phase 13

- **From:** the starter of phase 13 (2026-12-24), reading the phase file against `saving.md`, its scenarios and the
  code of phase 12.
- **Questions and solutions:**
  1. **Scenarios that need phase 14.** Four scenarios of `leaving.yaml` check a match record ("When only one player is
     left the match ends and that player wins", "The last player left in a saved game wins it", "Deleting an
     account leaves every match of the player", "A guest user who logs out leaves every match they are in") and two
     of `saved-games.yaml` the daily counts ("Continuing is not a match start for the player's daily limit",
     "Continuing counts toward the site's matches of the day"). The approved plan builds both in 14, and this
     phase's known gaps say so. They carry phase 14 in `required.yaml` now, which needs the owner's approval (TE-04).
     Server tests in 13 cover the rest of them. Scenarios that expect no record stay: none can exist yet. Option:
     build match records and daily counts now. Easy to undo.
  2. **Two scenarios contradicted the spec** (WF-05). "A guest user signs up during a match and keeps their saved
     games" named the room GHIJKL, a code with I and L that RM1.5 rules out, and no such room; it has a saved game
     GHJKMN now. "A continued choice gives 5 seconds of free time again" expected 2 seconds from the time bank after
     7 seconds, though the choice's first 5 free seconds were unused; by TL4.3 the bank runs after 10, so it waits
     12. Easy to undo.
  3. **The database change. Hard to undo:** migration `0010` adds when a match was closed, its round and each
     player's victory points, so the lobby lists saved games without waking their rooms, and an index for the
     daily deletion. Running test rooms get their players' `unfinished_matches` rows. Nothing is removed. Option: ask
     each room, up to 3 per visit. The version before this phase cannot read a room in the state `saved`; the way
     back is written into the phase file before the deploy.
  4. **The saved form of a match. Hard to undo:** the state gains the clock of a closed or continued match and what a
     player who left had. A save without these fields reads as a match never closed or left, so
     `SAVE_SCHEMA_VERSION` stays 8 and no running match is lost. Option: raise it, which closes them all.
  5. **Free time after continuing (TL4.3)** can mean that the free time is added to what was left, or that it replaces
     it. It is added: "the clock goes on from where it stopped". Closing then never costs a player time. Option:
     replace it. Easy to undo.
  6. **Players who go away or leave during a vote (SV1.3)** were not covered. The players asked are those connected
     when the vote is called. Going away changes nothing: they can answer when back, and otherwise count as no.
     Leaving the match takes them out of the vote; the caller leaving ends it. Option: going away counts as
     yes, which would let a vote pass on a lost connection. Easy to undo.
  7. **The room of a saved game (SV2.3, SV3.1).** Its code still belongs to it, so its players can use it too; anyone
     else gets `room_not_found`. Its size is fixed. The 60 days run from the last closing, not from an attempt to
     continue; a saved game is not deleted while someone waits in it, but at the next daily run after that. Easy to undo.
  8. **Leaving (SV4.3, SV4.6).** An attacker who leaves while the attacked unit has to escape has no unit left to win
     the hex, so the attack is called off. The end-of-turn steps of a player who leaves are skipped, since they have
     no pieces left. A player who left can join another room, which takes them out of the old one, as after a match
     (RM2.2). Easy to undo.
  9. **Test rooms (RM10.1).** Bots count as connected, so a test match would never close by itself, at the cost of
     finding R5. Only persons count for the 5 minutes. A closed test match is a saved game that does not count toward
     the 3; its bots are in the room at once and accept. When no person is left the match ends. Option: delete
     a test match in place of closing it. Easy to undo.
  10. **Outdated rooms (AR-09, DO-06, review finding R7 of 12).** A room whose save version is not current deletes its
      match and chat at once and keeps the replay records of ended matches for their 30 days. Rooms closed that way
      by earlier phases have no row and no alarm, so nothing wakes them; they are small and stay. Easy to undo.
  11. **Where the messages go.** The vote, continuing and leaving are site messages with the room's code, as leaving a
      waiting room is; the room tells everyone what changed over its connection. A player who is not in the room has
      no connection to be refused on, and the scenarios expect `not_a_player`. Option: the room's connection, as for
      the rematch. Easy to undo.
  12. **Players who leave together (SV4.4).** When the daily cleanup deletes several guests of one match, they leave at
      the same moment; one after another, the last would win a match nobody is in. Easy to undo.
  13. **Settled while closing was built (1.1).** Unfinished matches get no index by room: it would write 4 more rows when
      a match of 4 starts, against a budget of 10. Everyone who played is in `match_players`, so their rows are found
      through it. The 5 minutes away run with the match's clock scale, as every match clock does (1 on the live site),
      so a browser test can wait for them. A match someone comes back to after its 5 minutes, before its late alarm,
      is closed all the same. Option: the index; unscaled 5 minutes. Easy to undo.
  14. **A choice during the free time given again (3.1).** TL4.3 does not say what happens to that free time when a choice
      of TL2 stops the turn's clock during it. What is left of it goes on after the choice, since the choice only
      stops the clock (TL2.2). Option: it is lost. Easy to undo.
  15. **Settled while the close vote was built (1.2).** An answer is final: a yes sent again changes nothing, and a no
      after a yes is refused with `no_question_open`. A vote that closed the match still counts as its caller's vote
      of that round when the match goes on (SV1.4 as it is written), so another player calls the next one in that
      round. The minute of the vote does not run with the match's clock scale, as the questions of a start and a
      rematch do not. A code of no match, or of a match the player is not in, gets `not_a_player`. Option: a yes can
      still turn into a no; a vote that closed the match is forgotten. Easy to undo.
  16. **Settled while continuing was built (3.2).** While a saved game is being continued, every player still in the match
      stays part of its chat, also before they are back in the room, so whoever comes back later reads all of it (RM5.1);
      read by RM5.2 alone, their history would start when they rejoin. The room has no owner, since its size is fixed, and
      it is shown as private, also when it was public before. Its rejoin waits outlast the room closing empty. With its
      code, anyone who is not a player still in the match gets the same answer as for a code that does not exist. A
      player who leaves this room is not told that the match was closed. Option: the chat starts anew for whoever comes
      back later. Easy to undo.
  17. **Settled while the saved games list was built (2.1).** The list starts with the match closed last. It also shows a
      player's saved test matches, which do not count toward the 3. The players' names and icons are those of when they
      joined the room, as in the room itself, and only the player's own victory points are sent (MP-02). The server sends
      a player's own open tabs the whole list when a tab connects and at each change. Option: names as they are now, which
      reads more of the database at each visit. Easy to undo.
  18. **Settled while deleting expired saved games was built (2.2).** One daily run deletes at most 100 saved games, those
      closed longest ago first; more wait for the next day. Each costs one call to its room, and the Free plan allows
      a run 1,000 calls to Cloudflare's own services
      (https://developers.cloudflare.com/workers/platform/limits/, read 2026-12-24), which the run shares with up to
      200 waiting rooms. Option: no limit. Easy to undo.
  19. **Settled while leaving was built in the engine (4.1).** SV4.2 names the pieces and cards that go. Everything else a
      tribe could use goes with them: its Food, resources, Action, Influence and Strength drop to 0 and, without complete
      cards, its age too, so it no longer counts when another tribe is compared as the strongest (TB4.3). Its scored
      victory points, upgrades, traditions, domestications, Health and time bank stay. The match keeps what it had the
      moment before for the match record (HI1.3), before a choice made for it at random. An attack that is called off
      stops only there: a unit the attacked tribe must lose because its Health reached 0 is still lost (TB3.3). When
      another player still has a choice to make as the turn of the leaver ends, the next turn begins, its clock stands
      still until the choice is made, and a summer Idea that meets a full pool is asked about after it; if the match ends
      at that moment, the choice falls away. In a closed match the turn passes too, and the next player gets the free
      time of TL4.3 and then that of their own turn. Option: the tribe keeps its Food, resources, Strength and age, and
      still counts as a rival. Easy to undo. SV4.2 says it since 2026-12-25, with the
      owner's go-ahead for the sentence and for the rulebook page.
  20. **Settled while leaving was built on the server (4.2).** When the last player asked in a close vote leaves and all
      others asked said yes, the match closes, also when nobody asked is left (SV1.3, as in SV1.2 when nobody else is
      connected). When a player leaves a saved game whose room waits, the size drops and those in the room are asked
      anew, also those who had said yes. When the last person leaves a test match its bots leave with them, so it ends
      without a winner, also with one bot. A player who has left gets `not_a_player`, a player of no such match or of one
      that is over `room_not_found`. When a match closes, a player who left it goes to the lobby without being told that
      it closed. Option: a yes to the start question stays; the last bot wins. Easy to undo. No rule text changed.
      The scenario "A player who left their running match shows as online" (WF-05) listed only the player who left; the
      two others are connected by HARNESS.md and so on the site (AC3.1), and are listed as in a match now.
  21. **Settled while the other ways of leaving were built (4.3).** An account is deleted, and a guest logged out, only once
      every match took the leaving. When a match cannot be reached, the player gets `not_saved` ("Try again"), stays logged
      in and has left only the matches that could be reached; the daily run keeps such a guest until the next day. A room
      gets all leavers of the day in one call, so nobody wins a match they all leave. One daily run leaves at most 100
      matches, beside up to 100 expired saved games and 200 waiting rooms, within the 1,000 calls to Cloudflare's own
      services the Free plan allows a run (https://developers.cloudflare.com/workers/platform/limits/, read 2026-12-24).
      The players who go on keep seeing the name a deleted player had in that match; "Deleted player" is for match
      records (HI1.4). For accounts deleted before this phase see 24. Option: log
      out or delete at once and leave the matches later, which could leave a match waiting for nobody. Easy to undo. No rule
      text changed. Two scenarios of `accounts.yaml` ("A guest user who logs out leaves their match and cannot log back in",
      "Deleting an account leaves its running match and the room it is waiting in") say `match: { players: 3 }` in given now
      (WF-05), as those of `leaving.yaml` do: without a match in given the seats are drawn at random, so Ann was not always
      seat 1.
  22. **Settled while the lobby and the waiting room were built (5.1).** The saved games stand above the public rooms, not below
      "Join a room": that column is 340 px wide at 1280x720 and has no room left there. The card shows only when there is a
      saved game, and says that each is kept for 60 days (SV2.3). A lobby with 3 of them is higher than 720 px, so the page
      scrolls; a notice then scrolls into view. "Leave match" asks first in a window. The offer to leave one (SV2.2) appears
      in the card when creating or joining is refused, not before, since saved test matches do not count toward the 3. The
      notice after a match closed names the vote to a player who saw it open, says that nobody else was connected to one
      who closed it alone, and names both causes (a vote, or everyone away for 5 minutes) to a player who was not
      connected, since the server does not send the cause. Option: send it, which changes a message; the list below "Join
      a room". Easy to undo. No rule text changed.
  23. **Settled while the vote and leaving were built on the game screen (5.2).** The vote is a card at the top of the stats
      panel, where the end of the match shows too, and moves into an open window. "Close match" calls the vote at once,
      with its rules written below it, since closing loses nothing; "Leave match" asks first. A player who has left does
      not see the vote, which is for the players in the match (SV1.5), and has no buttons for the game; their chat opens by
      itself (SV4.6) unless they closed it before. When a vote ends without closing the match its card goes away without a message.
      A refusal (such as a second vote in one round) shows over the map with "Dismiss". A player who left and is then
      out of the room, because the match closed or they left it in another tab, reads both causes, not that they can join
      it again. Option: a question before calling a vote; a message when a vote fails. Easy to undo. `screens.md` lists
      what the design lacks (FE-01, UI2.1); no rule of play changed.
  24. **Settled while review findings R1, R6, R7 and R8 were fixed.** A player whose account was deleted during a match before
      this phase leaves that match the next time its room follows its database row (SV4.5): when someone connects, leaves or
      continues, or when it closes. The last player who has an account then wins (SV4.4), also when they were just about to
      leave or to continue it. Each room looks once every time it wakes with a match, by up to 4 account ids. While the
      database cannot say who was deleted, leaving is refused with `not_saved` ("Try again"), so a deleted player can never
      win. A saved game with fewer than 2 players still in it cannot be continued: the answer is `room_not_found`, and the
      room ends the match. A room row with size 1 reads as size 2, so it can always be opened and left. Option:
      a migration that finds these matches, which cannot change the match kept in the room. Easy to undo. No rule text changed.
  25. **Settled while review findings R2, R4 and R5 were fixed.** The simulated matches call a close vote in 1 of 100 steps, about
      one in 20 turns; each step while a vote is open is an answer in 1 of 5 cases, "yes" in 9 of 10, so that votes pass, are
      refused and run out. A closed match is loaded from its save after up to 7 days and continued; in the random matches a
      player leaves it instead in 1 of 10 cases. `alarm-writes-per-turn` counts the vote's minute, the closing, the start
      question and the clock that goes on, and measures 1.15 of 2 (1.02 before). It is an average (Q124.13): a vote in every
      turn would bring it to about 3. The session for the other budgets has no votes, as it has no leaving. Option: a
      higher rate, or closing after everyone was away, which server tests cover. Easy to undo.
- **Not in the spec yet:** the sentences for `saving.md` (SV1.3, SV1.7, SV2.3, SV3.1, SV3.5, SV4.3, SV4.6). They change
  the rulebook page (Q8), which guests can open, and publishing it needs the owner's go-ahead; the exact words are
  under Waiting for the owner in the phase file. They go in before the items that need them are built.
- **Where:** `harness/spec/rooms.md` (RM10.1), `harness/scenarios/accounts.yaml`, `saved-games.yaml`, `harness/required.yaml`,
  `docs/plan/phase-13-saved-games-and-leaving.md`, `phase-14-match-history-daily-limits-and-maintenance.md`; the
  rest in the Progress items named there.

## Q150. Settled at the start of phase 14

- **From:** the starter of phase 14 (2026-12-25), reading the phase file against `history.md`, `rooms.md`, their
  scenarios and the code of phase 13.
- **Questions and solutions:**
  1. **The database change. Hard to undo:** migration `0011` adds tables for match records, match histories, the matches
     started today, the actions and chat messages of the day and the maintenance switch, and a column on `rooms` for a full
     room held back by RM7.4. It only adds (D1-02). Option: keep the records in the rooms, which are deleted.
  2. **What a match record keeps. Hard to undo:** records are kept for good, and a value left out now is missing from every
     match played until it is added. A record holds everything HI1.2 lists, with the players' account ids in place of
     names, and the current names are looked up when it is shown (HI1.4). Matches that ended before this phase get no record.
  3. **Match starts are one row per match, not one per player.** A match start may write 10 rows and writes 6 now (measured
     for 4 players), so a count per player would make 11. One row names the players, and says whether the match started or
     continued; both limits count today's rows, at most about 50. Easy to undo.
  4. **The actions of the day are counted in the room.** A write to the database at every action would add up to 15,000 rows
     a day. A player plays only one running match at a time (RM2.1), so the room counts in the row it saves anyway,
     starting from the day's count in the database, and writes the count back, one row for the match, when the
     match ends or closes or a player leaves. The new field is optional, so `SAVE_SCHEMA_VERSION` stays 8. The end of a
     match of 4 then writes about 12 rows, the whole budget: 6 now, 1 record, 4 history rows and this one. Option: a
     database write per action.
  5. **Creating a room and rematches at a limit (RM7.2, RM7.3, RM7.4).** RM7.2 named only joining and continuing, though a
     player who creates a room at the limit would be removed as soon as it fills. RM7.3 removes a player who reached a limit
     when a match starts, but a rematch removes nobody (RM4.3). Creating is refused too; so is asking for or accepting a
     rematch, with the reason of the limit. Written into the rules, with 3 scenarios (WF-05). Easy to undo.
  6. **A full room when the site has had its 50 matches (RM7.4).** Its players are told at once and not asked to accept. The
     room asks again only after its players or its size changed, as the rule says, also after midnight. Option: ask by itself
     at 00:00 UTC, when most players would be gone. Easy to undo.
  7. **At the action limit (RM7.2)** making room in a full pool is accepted too. It can come at the end of the turn, and
     without it a player could end the turn only by running out of time. Those choices count, as every accepted action.
     Written into the rule. Easy to undo.
  8. **Leaving at the same moment, and tied winners (HI1.3, HI2.1).** Guests deleted by the same daily run leave together
     (Q149.12), so they share a place. An entry of the history shows every winner. Written into the rules. Easy to undo.
  9. **How a username opens a history (HI2.3).** A match shows the name a player had when they joined (AC2.3), so a name can
     belong to someone else by now. The views get the player's account id. It is random and proves nothing: only the
     session token does (AC-01). Bots and deleted players have none. Option: look the name up. Easy to undo.
  10. **Test rooms (RM10.1)** count toward no limit, their chat messages included, and get no match record.
  11. **The pause between mutes and rematch questions** (review finding R6 of 12) is 2 seconds, as between chat messages, for
      each connection, refused with the new reason `too_fast`. It is rule RM8.7 with 2 scenarios (WF-05). It is kept with the
      connection, so it writes nothing. Option: no reason, the message is ignored. Easy to undo.
  12. **Maintenance on open pages (RM9.2).** A page that is already open shows the message at once, since the site tells every
      open tab. It says so in the rule. When maintenance is over, the player presses "Try again"; the page does not ask by
      itself, which would cost requests. The rules page and the privacy notice ask the site once when they open. Easy to undo.
  13. **Using the site during maintenance (RM9.3).** A browser cannot send the secret with a WebSocket. The page for the people
      who run the site (`/maintenance/`, beside `/test-room/`) trades the secret for a cookie that scripts cannot read and
      that holds a signed pass with an end time, not the secret. Option: send the secret with every message from the page's
      storage. Easy to undo.
  14. **Switching on closes rooms in steps.** One request of the Free plan may make 1,000 calls to Cloudflare's own services
      (Q149.18), so each closes a limited number and says how many are left; the page goes on until none is.
      The switch itself is on from the first step, so nothing new starts meanwhile. Easy to undo.
  15. **Opening a history or a record that is not there** (builder of 1.2). Two new reasons, `player_not_found` and
      `record_not_found`. A room and a saved game keep showing the name a deleted player had in that match (AC2.3); the site does not
      look up again whether the account still exists, so a click on such a name is answered with `player_not_found`. "Deleted
      player" in records and histories opens nothing and has no id. Option: look the accounts up at every view of a room,
      which costs database reads. Easy to undo.
  16. **A history comes in pages of 20 matches** (builder of 1.2), newest first; each page names the place where the next one
      starts, so a match that ends meanwhile does not shift them. Option: another size. Easy to undo.
  17. **Which record a room's match has** (builder of 1.2) is kept in a new column `record_id` of `rooms`, in migration `0011`,
      written in the row that the end of a match writes anyway. Option: work the id out from the start of the match, which
      only the room knows. Easy to undo until the deploy.
  18. **The browser tests start more than 50 matches a day** (builder of 2.1) when they run more than once on one computer. The
      Worker's variable `SITE_MATCHES_PER_DAY` replaces the 50 when it is a positive whole number, as `CLOCK_SCALE` does for the
      clock. Only the browser tests' own servers set it; it is not in `wrangler.jsonc`, so the live site keeps 50. Option: empty the
      table between tests. Easy to undo.
  19. **When two rooms want the last match of the day** (builder of 2.1). The room whose last yes comes second is held back as in 6,
      its answers are cleared and its players stay. For a rematch the question ends and everyone stays in the room.
      Option: count when the room fills, so rooms that never start use up matches. Easy to undo.
  20. **A saved game that fills with a player at the action limit** (builder of 2.2) removes that player as a new match does
      (RM7.3): told why, without a rejoin wait. The game stays among their saved games, and the others keep waiting. The 10 starts do not count
      there. A saved test match can always be continued (RM10.1). Option: the match continues without asking the limit
      again. Easy to undo.
  21. **Test servers on a port that `fetch` refuses** (builder of 2.3). Windows on the owner's computer hands out free ports from
      1024 (its default is 49152), so a Worker started by the tests could get one of the 19 blocked ports and fail with "bad port".
      The check, the server tests and the harness keep those ports taken while they run. Option: change Windows' range
      (`netsh int ipv4 set dynamicport tcp start=49152 num=16384`, as administrator), which only the owner can do and
      which no check would notice if it changed back. Easy to undo.
  22. **The address of the maintenance switch** (builder of 3.1) is `/site/maintenance`, beside the site's other addresses that need the
      secret, not `/api/maintenance` as the kit's release process names it; the fields `isUnderMaintenance` and `inProgress` are the
      kit's. Test matches are counted apart. Each step closes at most 20 rooms, picked at random so that rooms that cannot be reached
      do not hold up the others. Counting reads every room once per request, saved games included; only the people who run the site
      ask, and an index would add a written row to the match end, whose budget is full. Easy to undo.
  23. **The check went over its 5 minutes** (fixer of 3.1). The harness plays the site's scenarios on up to 3 servers at once (one per 2
      cores), each in its own process with its own database, before the kit's runner asks for their answers; an answer to
      another scenario than the one asked for fails it. The coverage of the rules is measured over the engine's tests only, with the
      same limits. Options: raise the time budget; play fewer scenarios in the check; a change in the kit's runner. Easy to undo.
  24. **Who sits where when a scenario gives no match** (builder of 3.2). "When only one player is left the match ends and that player
      wins" expects seat 1 to win, but gave no `match`, so the seats were drawn at random (RM1.13) and it failed about half of the time. Its room now
      gives `match: { turn: 1 }`, which seats the players as listed; what it expects is unchanged. No other scenario of a
      running, ended or saved room without a `match` depends on that draw. Option: expect the winner by name only, which checks less. Easy to undo.
  25. **How the site is closed during maintenance** (builder of 3.2). The pass of 13 comes from `POST /site/maintenance-pass` with the secret
      and lasts 12 hours, also when maintenance is switched off and on again; option: another time, or a pass per maintenance.
      `GET /api/site-status` tells any page whether the site is closed to it (`{ isUnderMaintenance }`, false with the pass). A
      connection to a room is refused with status 503; an open page is closed with code 4009 and a page that connects gets the same, which a
      browser can read where it cannot read a status. Only `/api/human-check` and `/api/contact-address`, which hold public settings,
      still answer. In the room of an ended match every chat, mute and rematch message reads the switch, one small
      query each. Easy to undo.
  26. **Two clicks on one name, and names in sentences** (builder of 4.1). In the tribes panel a click on a name showed that tribe in the
      stats panel, and HI2.3 wants it to open the match history. The name is now the link, and a button "Board" on the card shows the tribe;
      option: the name keeps showing the tribe, and another button opens the history. A name inside a sentence, a heading or a button ("Trade
      with Bob") is no link, since a button cannot hold one, and every player in a match is in the tribes panel; option: links there
      where possible. Written into HI2.3 and UI2.1. Easy to undo.
  27. **The player's own account id** (builder of 4.1) is in the site's view of the player too (`SiteView.account`), so their own name in the
      lobby opens their history. It proves nothing (9). Option: find it in the list of players online. Easy to undo.
  28. **The browser test of the rematch takes more than 2,000 actions a day** (builder of 4.2). Its random players took 710 to 1,835
      actions each in one match (16 measured), so two matches in one room pass the limit almost every time. The server counts
      them right: after two matches it had noted 2,128 and 2,199, exactly the actions in the two replays. As in 18, the
      variable `ACTIONS_PER_DAY` replaces the 2,000 when it is a positive whole number; only the browser tests' own servers set it (to
      1,000,000), it is not in `wrangler.jsonc`, and the live site keeps 2,000. No other browser test plays a whole match, and the setting
      covers them all. Option: a shorter second match, which would no longer test that a rematch reaches its end. Easy to undo.
  29. **The match record after a match, and the limits on the screens** (builder of 4.2). The card at the top of the stats panel gets a button "Match
      record" that opens the record in a window; without a record (a test match, a match from before this phase) there is no button.
      Option: the winners' points on the card too. At the 2,000 actions the refused action's message says that the player can still end
      the turn and answer choices. The reason for a refused action stood below the board in the stats panel, out of sight on every
      screen tried (1280x720, 1920x1080), so the panel now scrolls to it, for every reason. Option: only for this limit. A room held back by the site's 50
      matches shows the words of RM7.4 and how it asks again: after 00:00 UTC, one player leaves and joins again (6). Written into UI2.1. Easy to undo.
  30. **Maintenance on the screens** (builder of 4.3). RM9.2 says every page shows the message, so the test room page shows it too, in a
      browser without the pass: a test match could not be played there anyway. The page `/maintenance/` is the exception, since the switch is on
      it; written into RM9.3. Without the site's secret it shows only the field for it. "Switch maintenance on" goes on step by step and
      shows how many rooms are left; after 3 steps that lower the number no further it stops, says how many are still open and offers "Close the open
      rooms". Option: go on until someone closes the page. When the site cannot be asked, the rules page, the privacy notice and the test room page open
      as usual. Option: the message then too. The browser test switches maintenance on a third local server of its own (port 8790), or it would
      close the matches of the tests beside it. Easy to undo.
  31. **The game screen beside the approved design** (builder of 4.4). The time has three labels, where the design has "Turn time left" and
      "Free time · bank" in two; Q129.1 decided that, and UI2.1 now lists it. Its look now follows the design: small capitals, and the turn's time
      large and gold. Option: the design's two labels. Easy to undo.
  32. **The picture of the selected hex** (builder of 4.5). UI2.5 does not say what is in the picture. It shows the hex's own tile, its shore,
      and the units, settlements and domestications on it, as in the approved design, seen from lower than the map so that the hex fills the panel
      as designed; the water in it stands still. Option: the tile alone, or the map's own angle. The large board is a little smaller than before (60% of
      the picture's width, was 72%), or it hid the figures. The map draws the picture once when the selection or something on the
      island changes, so there is no second 3D drawing area; option: a second one, which loads every model twice into the graphics card.
      Only the player's own units and settlements can be selected, so an undiscovered hex is never in the panel. Easy to undo.
  33. **The Traditions and Discoveries windows as designed** (builder of 4.6). The design has one Discover button per card and no way to choose the
      techs, but D5.2 lets the player discover any 2 techs on the cards held. Each undiscovered tech has a tick, and the button of every card with a
      ticked tech discovers all the ticked ones; option: one button for all cards. The design has no Mastering, no resource to give up and one
      Adopt button for the home terrain, which needs a hex; those controls stay, in the design's look, and UI2.1 lists them. As designed, the
      complete cards are one line with their numbers and ages: what they give is in the Learnings, but how often a tech on them
      was mastered no longer shows; option: the cards with their techs, as before. Outside the player's turn the buttons are greyed out, since the design's
      buttons carry the prices; option: no buttons. A card text shows "[Human]" as "Human", and as "Humans" after a
      number or "all", on every screen; the card data and what is sent keep the brackets. Easy to undo.
  34. **Browser tests on a busy computer** (fixer, review finding R3). Two tests failed once because the computer was slow: with a longer wait the
      confirm-email panel had the focus 18 of 18 times, after 1.8 to 11.6 seconds, where the test allowed 5. That panel, the log-out button in a
      second tab and the username filled in for a guest now get 15 seconds; what the tests check is unchanged. Option: 5 seconds and a rerun. Easy to undo.
- **Where:** `harness/spec/rooms.md` (RM7.2, RM7.3, RM7.4, RM8.7, RM9.2, RM9.3), `history.md` (HI1.3, HI2.1, HI2.3), `screens.md` (UI2.1), `harness/HARNESS.md`,
  `harness/scenarios/daily-limits.yaml`, `chat.yaml`, `after-the-match.yaml`, `leaving.yaml`, `harness/required.yaml`; neither rule file is
  part of the published rulebook page. The rest in the Progress items of the phase file.

## Q151. Settled while phase 16 was planned

- **From:** the planner of phase 16 (2026-12-26), reading the owner's note of that day against the spec, the scenarios and the code.
- **Questions and solutions:**
  1. **The save format. Hard to undo:** a scouting can be halfway when a match is saved, and the action log gets other actions.
     `SAVE_SCHEMA_VERSION` goes from 8 to 9, so rooms saved before the deploy close themselves (AR-09). Option: an optional field and
     version 8, which keeps those matches, but their logs hold the old `scout` and could no longer be replayed exactly (MP-07).
  2. **The protocol** goes from 14 to 15 once for the phase, in its first item; nothing deploys between the items (AR-10). Easy to undo.
  3. **A scouting is three messages** (`start_scouting`, `uncover`, `finish_scouting`), since the player sees each hex before choosing the
     next. Each is an accepted action with its own row write and counts for RM7.2. Option: count the scouting once. Easy to undo.
  4. **Nothing else during a scouting.** The note says it cannot be cancelled. Other actions, ending the turn included, are refused with
     `choice_waiting`. It runs on the turn's own clock, not the 30 seconds of TL2.2. Option: other actions in between. Easy to undo.
  5. **What comes when.** The craft of U6.5 and tech gains such as "Scouting +1 Food" come when the cost is paid. The last step shows
     also when the unit can enter none of the hexes, with "Stay here" only. Option: gains at the end. Easy to undo.
  6. **Rule ids.** M3.3 and U6.2 keep their ids: they still say what players see of face-down hexes and which hexes a scouting opens,
     and the note names them as changed, not removed. No id is retired. Option: retire M3.3 and use M3.4. Easy to undo.
  7. **Finding the shore by trying (RM8.8, new).** Exhausting a hex out of sight was refused with `hex_face_down` over land and
     `cannot_exhaust` over sea. Both now give `hex_face_down`. Easy to undo.
  8. **Which choices are made on the map.** The note lists moving, scouting, creating, domesticating, the home terrain, exhausting, the helper
     and escaping, and says "every choice". Attacking and recovering are included. An action that needs a tile starts with its button in
     the tile's panel or window. For an escape the player clicks the last hex; when several paths end there the first free one is
     taken, as the path changes nothing else. Option: click each hex. Easy to undo.
  9. **Undiscovered neighbours and "connected" bonuses.** `isHexConnectedTo` also looks at face-down hexes, so a tile's number, sent in
     the view, tells a player with such a tech what lies under a face-down neighbour. That breaks V2.1 today. A face-down
     hex now counts as no type (M3.1). Option: count it but show the printed number. Easy to undo.
  10. **The starting view.** Point 4 wants the same view in every match, point 10 one on the player's own units. The zoom and the size of
      the fog are the same in every match and the view is centred on the player's own start tiles, always 4 and 5 hexes from the
      centre and 7 apart (S2.4). "Zoom out to the whole island" shows the whole fog. Easy to undo.
  11. **Where the screen rules go.** A new rule id is a gap until the owner approves an exception for it, and screens cannot be
      played in scenarios. The new texts extend UI1.3, UI2.1 to UI2.10 and UI3.1, whose exceptions cover "each part this rule lists".
      They describe the screens from phase 16 on; until it deploys the live site shows the old ones. Easy to undo.
  12. **Old scenarios.** One is changed so that it passes with both rules. Six contradict the new rules and leave with the item that
      builds them, not before, so that master's check stays green; the phase file lists them. The step `scout` stays and stands for the
      three messages. Option: move the six to phase 16, which weakens the check of phases 03 and 06. Easy to undo.
  13. **The rule wording waits.** `units.md`, `map.md` and `visibility.md` are on the published rulebook page (Q8), which guests can open;
      publishing needs the owner's go-ahead, and the check fails while the two differ. As in Q149, the exact words are under Waiting for
      the owner in the phase file. `rooms.md` and `screens.md` are not on the page and are changed now.
  14. **Budgets.** `home-pictures`, `match-pictures`, `tech-picture-small` and `tech-picture-large` are new; `game-assets` stays for the models.
      Large pictures are saved a little smaller than the 1200 x 816 of the three approved ones, whose files are 117 to 150 KB. Easy to undo.
  15. **The batches.** The first holds cards 1 to 5, 12, 25 and 26: the 3 approved pictures and the closest subjects early in the game. The rest
      is 12 parts of 12 cards. The rules page changes to the new pictures once, at the end, so it is published once for them. Easy to undo.
  16. **What a visit is.** From opening the site in a tab until that tab closes; a reload keeps the picture. The last picture is
      remembered in the browser, so the next visit shows another. Easy to undo.
  17. **One search at a time.** A line of "Your tile bonuses" and the icons of Find replace each other's choice, as on the test page. Easy to undo.
  18. **Phase 15 is smaller.** Its first item (the card pictures, with three samples) moves here, and it depends on 16 too. Easy to undo.
  19. **The test pages** moved from `tmp-map-styles/` to `design/sketches/tmp-map-styles/`, which git and the checks ignore. They are
      never committed and are deleted in the last item.
  20. **The last step of a scouting.** The test page moves the unit at the first click; the note says that only uncovering is a single
      click. The note is followed: "Move here" and "Stay here" are taken with a button on the tile. Option: one click. Easy to undo.
- **Where:** `harness/spec/screens.md`, `harness/spec/rooms.md` (RM8.8), `harness/HARNESS.md`, `harness/scenario-format.yaml`,
  `harness/scenarios/scouting-steps.yaml`, `undiscovered.yaml`, `board-help.yaml`, `scouting.yaml`, `harness/invariants.yaml`,
  `harness/budgets.yaml`, `harness/required.yaml`, `docs/plan/phase-16-map-panels-and-tech-pictures.md`, `phase-15-readiness.md`,
  `decisions.md` (D15).

## Q152. Settled at the start of phase 16

- **From:** the starter of phase 16 (2026-12-26), checking the order of the items against the code.
- **Questions and solutions:**
  1. **Where the protocol rises.** Q151.2 puts 14 to 15 in item 1. The items that can go on before the owner's answer about the
     rulebook page come first, and item 3 changes the view. The version rises once, with the first item that changes a message.
     Easy to undo.
  2. **What of the icons is on the rulebook page.** The phase file said that all new icons are. The page holds only the unit and
     resource drawings, which keep their shapes, and their colours: of item 10 only the new colours of Health and Strength change it.
     They move to item 1.1 and are published together with the new rules, so the page is published twice in this phase (1.1 and
     18), not three times. The rest of item 10 does not wait. Easy to undo.
  3. **The owner's prepared files and the check.** `art/tile-animals/animalDrawings.ts` belonged to no TypeScript project, which ESLint
     refuses. `art` is added to `tsconfig.json`, so the file is checked in full. Option: ignore `art/` in ESLint, which checks less.
     Item 6 moves the drawings into the game and takes `art` out again. Easy to undo.
  4. **The number of budgets.** `readBudgetLimits.test.ts` counted 18 budgets; the four new ones (Q151.14) make 22. The test's number is
     brought in line with `budgets.yaml`. Easy to undo.
- **Where:** `docs/plan/phase-16-map-panels-and-tech-pictures.md` (Progress), `tsconfig.json`, `tools/harness/readBudgetLimits.test.ts`.

## Q153. Settled while prices, board actions and tile bonuses went into the view (phase 16, item 3.1)

- **From:** the builder of item 3.1 (2026-12-26).
- **Questions and solutions:**
  1. **What "can be paid for now" means.** `board_actions` looks only at Experience, marked boxes and Influence, by the same tests as the
     actions themselves. It says nothing about whose turn it is, which the screen knows already, nor about full resources, since the
     player can then give one up. Option: also empty outside the player's turn. Easy to undo.
  2. **The order of the tiles in a bonus line.** The view lists them by their place on the map, like all its hexes, so that the order
     says nothing. The scenarios list the same tiles in another order; the harness compares them without looking at the order.
     Option: the order of the saved state. Easy to undo.
  3. **An empty list of prices in a scenario.** `steal_prices: {}` would have passed whatever the view held, since the harness compares only
     the fields a scenario names. The harness now fails when the view prices a card that the scenario does not name. Easy to undo.
  4. **The steal button's name.** It shows "Steal: 4 Influence"; for a screen reader and the tests it is "Steal: 4 Influence, card 7", as the
     button that takes a card already does, since two cards can cost the same. Easy to undo.
- **Where:** `src/rules/ownViewOf.ts`, `src/client/StealButton.tsx`, `tools/harness/viewsForThen.ts`, `stealPricesForThen.ts`,
  `tileBonusesForThen.ts`, `tools/simulator/findViewProblems.ts`.

## Q154. Settled while the tiles that can be chosen went into the view (phase 16, item 3.2)

- **From:** the builder of item 3.2 (2026-12-26).
- **Questions and solutions:**
  1. **What "can be chosen" means.** A tile is listed when the engine would accept the action at that moment: the rules, the cost and the
     strength, tried on the engine's own functions, so there is no second set of rules (FE-02). An attack is listed also when it still needs
     another choice ("take" or "destroy", Plenty's). Outside the player's turn, while a choice waits and when the match is over or closed, the
     lists are empty. `board_actions` (Q153.1) stays filled outside the turn, since it answers only "can be paid for". Option: list tiles
     whatever the cost and let the server refuse. Easy to undo.
  2. **Escaping.** `waitingChoice.paths` stays as it is; the view adds each last tile once, with the first free path to it (Q151.8), so the
     screen does not pick the path. Easy to undo.
- **Where:** `src/rules/tileChoicesOf.ts`, `unitTileChoicesOf.ts`, `escapeTilesOf.ts`, `prepareAttack.ts`, `src/shared/TileChoices.ts`,
  `tools/simulator/findViewProblems.ts`.

## Q155. Settled while the sea, the fog and the shore were drawn (phase 16, item 4)

- **From:** the builder of item 4 (2026-12-26).
- **Questions and solutions:**
  1. **The fog's fixed shape.** It is the test page's: every hex within 7 of the middle of the map, 169 in all. The setup never lays a hex
     further out, and both now use one number (`FARTHEST_ISLAND_REACH`); a test over 1,000 seeds for 2, 3 and 4 players checks it. An
     island reaches 7 in about 1 match of 1,000; the water next to such a hex then lies outside the fog, and shows only once
     that hex is discovered. Option: one ring more, which makes everything smaller when zoomed out. Easy to undo.
  2. **A still picture without a file.** The swirls are drawn once by the graphics card when a match opens and then stay as they are, so
     there is no picture to load. Option: a picture file, which counts in `match-pictures`. Easy to undo.
  3. **The sea picture.** `map-sea.webp` is made again from `drawn_sea.mjs` in the same size with stronger compression: 251 KB instead of
     389 KB, with no difference seen side by side. Option: the first file. Easy to undo.
  4. **The colour under the sea picture.** Until the picture has loaded, the screen is the sea's dark blue instead of beige. Easy to undo.
- **Where:** `src/client/map/FOG_HEXES.ts`, `Fog.tsx`, `useFogSwirls.ts`, `discoveredSeaOf.ts`, `src/shared/FARTHEST_ISLAND_REACH.ts`,
  `public/backgrounds/map-sea.webp`, `src/client/styles/designTokens.css`, `tools/harness/measureMatchPictures.ts`.

## Q156. Settled while scouting in steps went into the engine (phase 16, item 1.2)

- **From:** the builder of item 1.2 (2026-12-26).
- **Questions and solutions:**
  1. **The daily limit during a scouting (RM7.2).** A player whose 2,000th action starts a scouting could neither finish it (over the
     limit) nor end the turn (Q151.4), and would have to wait for the time-out. `uncover` and `finish_scouting` are now accepted
     at the limit and count, as making room is. RM7.2 says so, with a new scenario in `daily-limits.yaml`. Option: let the turn's time
     run out. Easy to undo.
  2. **Two reason codes that were only on paper.** `choice_waiting` and `nothing_to_choose` stand in HARNESS.md, but the game never
     sent them: another action while a choice of TL2 waits, or an answer without a choice, is refused with `invalid_choice`. They are now
     sent for scouting only; the older refusals stay as they are (WF-07). Option: use them for TL2 as well. Easy to undo.
- **Where:** `harness/spec/rooms.md` (RM7.2), `harness/scenarios/daily-limits.yaml`, `harness/required.yaml`,
  `src/server/handleActionMessage.ts`, `src/rules/applyScoutingAction.ts`, `src/shared/REASON_CODES.ts`.

## Q157. Settled while everything that scouts took the new steps (phase 16, item 1.3)

- **From:** the builder of item 1.3 (2026-12-26).
- **Questions and solutions:**
  1. **How a bot ends a scouting.** The old message named the move before the hexes were known. Now a bot stays when its own hex gives
     Food; otherwise it moves onto a turned-up hex that gives Food, or else onto any it can enter. Option: choose at random. Easy to undo.
  2. **How the browser tests scout.** A scouting can no longer be tried again after a refusal, since the first hex is paid for at once, and
     both hexes can be ones the unit cannot enter. The tests now read the match from the replay export and pick a first hex the unit can
     enter. Option: pick blindly, which fails in some matches (TE-07). Easy to undo.
  3. **Longer matches at the end of a phase.** The simulator plays each of the 40 matches per player count for 200 steps. A scouting now takes
     3 of them, so the matches get less far, and the phase-end check found no trade in the matches that start with every part unlocked (2
     before). At the end of a phase each match now plays 400 steps, which gives 25 trades; the ordinary check keeps its 200. Option: let the bots
     trade on purpose, which changes how all simulated matches go. Easy to undo.
- **Where:** `src/bots/nextScoutingStep.ts`, `src/bots/scoutsForFood.ts`, `e2e/scoutAndMove.ts`,
  `tools/simulator/SIMULATION_COUNTS.ts`, `tools/simulator/playSimulation.ts`.

## Q158. Settled while the shoreline was hidden (phase 16, item 2)

- **From:** the builder of item 2 (2026-12-26).
- **Questions and solutions:**
  1. **When the answer of RM8.8 comes.** Actions check several things in their own order, and some of those orders answered differently over
     land and over sea. One check now stands before all of them, right after "not your turn", for every place an action names, the
     player's own units included. An action that names a place out of sight gets `hex_face_down` also when a choice waits or a scouting is under way.
     Option: a check in each action, which the next new action can forget. Easy to undo.
  2. **Trade range over Waterbody.** "All Waterbody count as trade range" also counted undiscovered Waterbody, so a trade that was
     accepted or refused told what lay there. M3.1 says a face-down hex counts as no type for any rule, so it no longer counts. Easy to undo.
  3. **Domesticating a face-down hex.** With "Domestication range +1" the game accepted a face-down hex when its type fitted and refused it otherwise.
     M3.1 says nothing can be done on it: always `hex_face_down`. Easy to undo.
- **Where:** `src/rules/apply.ts`, `src/rules/placesNamedIn.ts`, `src/rules/isHexInSight.ts`, `src/rules/isInTradeRange.ts`, `src/rules/domesticate.ts`,
  `src/rules/isHexConnectedTo.ts`, `src/rules/sharedViewOf.ts`, `tools/simulator/findOutOfSightAnswers.ts`, `tools/simulator/findShorelineLeaks.ts`.

## Q159. Settled while the view and clicking were built (phase 16, item 5)

- **From:** the builder of item 5 (2026-12-26).
- **Questions and solutions:**
  1. **How near the map opens.** Always 1.8 times the view of the whole fog: about the nearest at which two start tiles, 7 apart, fit on every
     screen whichever way they lie. A page opened again later in a match is centred on the player's pieces and the discovered tiles next to
     them, and zooms out when they lie further apart. Until the player moves the map, it stays centred when the chat opens. Option: zoom in
     on one of the two tiles, nearer. Easy to undo.
  2. **Zooming out.** It stops at the whole fog and centres it, so a player who lost the map finds it with −, now that the button for the
     whole island is gone. It went a little further out before. Option: keep that. Easy to undo.
  3. **A tile the selected unit cannot move to** opens its panel, as UI2.2 says for every tile that is not to be chosen; until now the move was
     sent and refused. The list "Move to" still tries it and says why, until item 7.1. A click in the fog does nothing. Easy to undo.
  4. **Tiles open at any time.** The panel also opens after the match and while the player has a choice to make, then without the unit's actions.
     Only during a scouting do clicks on the map belong to the scouting. Option: closed then, as before. Easy to undo.
  5. **Arrow keys and panels.** The arrow keys move the map also when a panel has the focus; Page Up, Page Down, Home and End
     scroll it. UI2.2 excepts only typing, lists and open windows. Easy to undo.
- **Where:** `src/client/map/openingCameraOf.ts`, `openingHexesOf.ts`, `zoomCamera.ts`, `usePanByArrowKeys.ts`, `src/client/chooseHex.ts`,
  `src/client/GameBoard.tsx`, `src/client/SelectedHexPanel.tsx`.

## Q160. Settled while the event tiles were built (phase 16, item 6)

- **From:** the builder of item 6 (2026-12-26).
- **Questions and solutions:**
  1. **A storm with another event has no glow.** The note says such a tile "shows only the storm", and also that Easy going and Plenty tiles
     glow. The storm wins: no glow, animals or baskets; the bottom border of the board shows both colours. Option: the glow of the
     other event inside the storm. Easy to undo.
  2. **Easy going and Plenty on one tile.** The test page never shows this and would draw the baskets over the animals. The game shows both,
     smaller baskets between the animals, and both glows, one inside the other. Option: only one of the two. Easy to undo.
  3. **An exhaustion counter on an event tile.** It stays visible on top of the storm, and the deer or the big basket on its side steps back
     behind it. The test page has no counters. Option: the animals and baskets cover it. Easy to undo.
  4. **The selected tile.** The storm and the glow stay inside the wide selection outline, as they do inside a settlement's outline. Easy to undo.
  5. **The coloured bottom border lies just under the board,** so that the board's own frame, the green border of a food type tech and the
     selection stay whole. On the test page it covers the lowest strip of the board. Easy to undo.
- **Where:** `src/client/map/events/`, `src/client/map/eventBorderSvg.ts`, `src/client/map/ExhaustionCounterMarker.tsx`.

## Q161. Settled while choosing on the map was built (phase 16, item 7.1)

- **From:** the builder of item 7.1 (2026-12-26).
- **Questions and solutions:**
  1. **The label and the button.** A glowing tile says "Move here", the words of the test page; once it is clicked, the orange button "Move" stands in its
     place. Option: "Move" on both. Easy to undo.
  2. **Zoomed far out** a tile is too small for its label. It then has a gold mark of 24 by 24 pixels, and the button still has its text.
     Option: labels that overlap. Easy to undo.
  3. **Where the keyboard goes.** Selecting a unit with the keyboard puts the focus on its first glowing tile; Tab goes on to the next one, Enter
     picks it, and Enter again takes the action. The map moves when the tile lies outside its room. Option: the player tabs there from the bottom
     bar, past every panel. Easy to undo.
  4. **Any discovered tile by keyboard (FE-06).** A tile without an own piece opened by mouse only. A button that shows only when Tab reaches it, "Step
     through the discovered tiles", lets Tab go from tile to tile and Enter open the panel; Escape ends it. UI2.2 says so now. Option: every
     tile is always a stop for Tab, up to 60 before the panels. Easy to undo.
  5. **"Clicking anywhere else".** A click on another tile, the fog, the sea or any panel takes the button away; dragging the map, + and − do not, so
     that the player can look around first. Easy to undo.
  6. **A unit that can move nowhere** has no glowing tile and no sentence. The old list offered every neighbour and the game then said why not. The view
     does not hold the reason (Q154.1). Option: a sentence such as "Your Human cannot move now". Easy to undo.
- **Where:** `src/client/TileChoiceButtons.tsx`, `TileStepButtons.tsx`, `TileChoiceSentence.tsx`, `useTileChoosing.ts`, `moveChoiceOf.ts`, `chooseHex.ts`,
  `src/client/map/TileGlow.tsx`, `MapTileButtons.tsx`, `harness/spec/screens.md` (UI2.2).

## Q162. Settled while scouting on the map was built (phase 16, item 7.2)

- **From:** the builder of item 7.2 (2026-12-26).
- **Questions and solutions:**
  1. **Why a tile is closed.** The test page worked it out in the browser, which FE-02 forbids, and did not know M4.3. The view now says it for each
     opened tile (`land`, `storm`, `straight_crossing`), from the same function that refuses the move, and also how many tiles a scouting uncovers, for
     the number of steps. The protocol version stays 15, which has not been deployed yet (Q152.1). Option: only "closed". Easy to undo.
  2. **Cancelling.** The cost is paid with the first tile, so until then the scouting can be left with "Cancel" or Escape. A click on another tile does
     nothing, as Q159.4 has it. A refused first tile leaves the first step open. Option: any click elsewhere cancels. Easy to undo.
  3. **Tiles under the steps.** At 1280×720 the steps covered tiles to choose. The map now moves just enough when a scouting begins, or when the page is
     opened during one. Zoomed in so far that they do not fit, the unit is centred. Option: the player drags the map. Easy to undo.
  4. **The bottom bar while scouting** shows only the scouting unit, since nothing else can be done. "Scout" shows only when the player can act; it
     showed in other players' turns too and was then refused. Option: the whole bar. Easy to undo.
- **Where:** `src/client/scoutingChoiceOf.ts`, `useScouting.ts`, `ScoutingSteps.tsx`, `UnitControls.tsx`, `src/client/map/useScoutedTilesInView.ts`,
  `src/rules/closedTileReasonOf.ts`, `scoutingViewOf.ts`, `harness/spec/screens.md` (UI2.2).

## Q163. Settled while the other choices on the map were built (phase 16, item 8)

- **From:** the builder of item 8 (2026-12-26).
- **Questions and solutions:**
  1. **Where an action starts.** The tile's panel has one list, "Choose a tile for", with a button for each action that needs another tile. A
     button shows only while the view lists a tile for it, so an action that cannot be paid for is not there (Q154.1), as with moving (Q161.6).
     Option: always there, and faded. Easy to undo.
  2. **While choosing** the tile's panel is closed and the glowing tiles are those of the action, not of moving. "Cancel" beside the sentence or
     Escape goes back to the unit; a click on another discovered tile opens that tile. Option: the panel stays open. Easy to undo.
  3. **Creating** takes two choices on the map: the second parent, then the tile of the new Human. The first is skipped when only one unit can be the
     second parent. A single helper of a build is still chosen on the map, since the button on its tile is what takes the action. Easy to undo.
  4. **Attacking a settlement** has two buttons in the panel, to take it and to destroy it, and the button on the tile says "Take" or "Destroy".
     Option: one button, and the question afterwards. Easy to undo.
  5. **Exhausting and recovering** offer every tile connected to any of the player's units, as the rules allow; the old lists held only the tiles
     around the selected unit. Easy to undo.
  6. **Choices the spec did not name.** The unit to lose, and the unit or settlement an ability is used with, were lists of tiles too. They are now
     chosen on the map, and UI2.2 names them: two Humans in Shrublands cannot be told apart in a list. Option: keep the lists. Easy to undo.
  7. **A choice that waits** (the unit to lose, an escape) has no "Cancel", and its tiles stay glowing while the player looks at other tiles. A click on
     a tile that glows picks it and does not open its panel. After the answer is sent they go dark; when it is refused they glow again. Easy to undo.
- **Where:** `src/client/tileActionChoiceOf.ts`, `waitingTileChoiceOf.ts`, `unitTileActionsOf.ts`, `useTileAction.ts`, `TileChoiceCard.tsx`,
  `src/client/map/useTilesInView.ts`, `harness/spec/screens.md` (UI2.2).

## Q164. Settled while the names of tiles were built (phase 16, item 9)

- **From:** the builder of item 9 (2026-12-26).
- **Questions and solutions:**
  1. **Which lists light up.** The bottom bar's "Your units" and "Your settlements", and the units and settlements in the stats panel, other
     tribes' boards included. Reaching a name with the keyboard lights its tile up too. The light is the pale one of a selection, so it is not
     taken for a gold tile to choose. Option: only the bottom bar. Easy to undo.
  2. **During a scouting** a click on a name only brings its tile into view, since nothing else can be selected until the scouting is over
     (U6.2). Option: the click does nothing. Easy to undo.
  3. **The word "hex"** stays in the texts that had it ("That hex is too far", "Hex upgrades"): it is the rulebook's word, and holds no number or
     coordinate. The map's own texts say "tile". Option: "tile" everywhere on the screens. Easy to undo.
  4. **What the browser test reads.** Every screen that a browser test takes a picture of is also searched for tile numbers and coordinates, in
     texts, tooltips, accessible names and fields. It cannot read what is drawn on the map itself; the text beside the map that describes each
     board is read. One text is let through: the rules page's figure of an escape, whose "hex 1" and "hex 2" are places in the figure.
     There is no replay screen; a replay is only a debug export from the server, with coordinates in it, that no player sees. Easy to undo.
- **Where:** `src/client/tileName.ts`, `pieceText.ts`, `PieceButton.tsx`, `useListedTile.ts`, `e2e/tileNames.spec.ts`, `e2e/checkScreen.ts`,
  `e2e/tileNumbersIn.ts`, `harness/spec/screens.md` (UI2.2).

## Q165. Settled while the icons were drawn (phase 16, item 10.1)

- **From:** the builder of item 10.1 (2026-12-26).
- **Questions and solutions:**
  1. **The new stat icons on paper.** The approved drawings give victory points, end points, age, upkeep, experience and craft one light colour each, for
     the dark panels. On the light paper of a discovery card they could not be seen, so each has a darker shade of the same colour there, as every
     resource has, at least 4.5:1 against the card. Option: the text's own dark colour. Easy to undo.
  2. **"Mountain Belt"** is a land, not the extra type Mountain, so it gets no Mountain icon in a text. The example page gave it one. Option: as on the
     example page. Easy to undo.
- **Where:** `src/client/styles/designTokens.css` (`--colour-stat-*`), `src/client/icons/iconColourToken.ts`, `STAT_WORDS.ts`.

## Q166. Settled while the stats panel, board actions and bottom bar were built (phase 16, item 11)

- **From:** the builder of item 11 (2026-12-26).
- **Questions and solutions:**
  1. **Board actions outside your turn** (UI2.6 names only what can be paid for). They look the same and can be clicked; the server refuses with "It is
     not your turn", as Q153.1 settled for the view. Option: fade them outside your turn. Easy to undo.
  2. **A tile bonus with no tile on the map** shows "0 tiles", faded, and cannot be clicked. Option: leave the line out, which would hide what a
     tech is good for. Easy to undo.
  3. **A lit line and another tribe's board.** The tiles stay lit until the line is clicked again. Option: put them out. Easy to undo.
  4. **Empty lines of the selected tile.** UI2.6 names "Exhaustion: None"; "Forage type None" and "Foraging gives Nothing" go the same way. Option:
     keep them. Easy to undo.
  5. **Lost settlements and domesticated** are lines of the last group, since UI2.6 gives them no place of their own. Option: lists. Easy to undo.
  6. **The bottom bar at 1280x720.** Four units with a selection and Scout do not fit in one line there. Below 1600 pixels wide the bar is 104 pixels
     high instead of 88, "Selected" stands above Scout, and the units may take two lines. Option: scroll inside the bar. Easy to undo.
  7. **A colon after the cost** of a board action, as UI2.6 writes it, so that screen readers read exactly what is shown. Option: no colon, as on the
     example page. Easy to undo.
- **Where:** `src/client/TribeBoard.tsx` and the components it uses, `src/client/UnitControls.tsx`, `src/client/styles/designTokens.css`.

## Q167. Settled while the place under the tribes was built (phase 16, item 12)

- **From:** the builder of item 12 (2026-12-26).
- **Questions and solutions:**
  1. **What a tile gives, in Find** (UI2.10 says "what foraging gives"). It is what foraging gives the player now, the same numbers as on the tile's
     board, so a tile that gives Food only because of a tech counts as Food. Option: only what is printed on the tile. Easy to undo.
  2. **Selecting from a list.** A unit or settlement chosen in the bottom bar or the stats panel shows its tile's panel in place of the chat or Find, as
     a click on the map does. A second click on a tile whose panel is hidden brings the panel back instead of ending the selection. Option: only a click
     on the map does so. Easy to undo.
  3. **While a tile is chosen for an action, or during a scouting,** the tile's panel is hidden and nothing takes its place; Find and Chat stay as
     buttons. Option: show Find. Easy to undo.
  4. **A search while a unit is selected** stays on the map, as UI2.10 hides it only while scouting. The tiles that can be chosen
     are never darkened: they glow gold as without a search, as points 6 and 10 of the note say, and one that matches also has the search's bright
     edge around its glow. This holds for every choice of a tile. Corrected with item 10.2; item 12 had darkened them. Option: hide the search then
     too. Easy to undo.
  5. **Heights on a small screen.** Below 1600 pixels wide Find's icons scroll between its title and its result line, and the open chat takes three
     quarters of the column, so that messages still fit with 4 players; the tribes panel scrolls in what is left. Option: half for each. Easy to undo.
- **Where:** `src/client/SharedPlace.tsx`, `usePlaceUnderTribes.ts`, `FindPanel.tsx`, `tilesWithAnyOf.ts`.

## Q168. Settled while an icon was put before every stat (phase 16, item 10.2)

- **From:** the builder of item 10.2 (2026-12-27).
- **Questions and solutions:**
  1. **Tech names with a stat in them** (15, such as "Storing Food" and "Idea of Deity"). They are names, so they get no icon; the tech's text does.
     UI2.9 says so now. Option: an icon inside the name. Easy to undo.
  2. **Which drop-downs become buttons.** All three on the game screen: what to give up, Plenty's choice, and the choice for a tech. The last also
     when it offers techs instead of stats (Gathering), so that a choice always looks the same. "Nothing" is a button too. The number of players of a
     new room stays a drop-down: it names no stat. Option: keep a drop-down for Gathering. Easy to undo.
  3. **The match record** is the same table in its window over the game and on the match history pages, so its icons show on both. Option: only in the
     game. Easy to undo.
  4. **Usernames** with a stat in them ("Food") get no icon. Easy to undo.
  5. **The check.** Every browser test that takes a picture of the game screen also fails when a stat is written without its icon. It leaves out what
     only screen readers read. Option: a check by eye. Easy to undo.

## Q169. Settled while the panels became slate (phase 16, item 13)

- **From:** the builder of item 13 (2026-12-27).
- **Questions and solutions:**
  1. **Lists of buttons inside a panel** (units, settlements, tile bonuses, Find's icons) keep one flat colour of their own. On the example page the
     rock shows through them, but the note says buttons stay plain. Option: let the rock show through. Easy to undo.
  2. **Room for the edge.** The stone edge takes the place of the empty margin inside each panel, so text starts where it did. In the tribes panel the
     title stands a little higher, so that at 1280x720 the same part of a tribe shows as before. Option: larger panels. Easy to undo.
  3. **The check.** Every browser test that takes a picture of the game screen also fails when a text on slate has a contrast under 4.5 to 1 on the
     slate's lightest or darkest patch, a patch being about the size of a letter. Switched-off buttons are left out. Option: a check by eye. Easy to undo.
  4. **The pictures** `slate.webp` and `slate-edge.webp` moved from `art/rock-panels/` to `public/rock-panels/`, so there is one copy of each. Option:
     a second copy in `art/`. Easy to undo.
- **Where:** `src/client/Slate.module.css`, `src/client/styles/designTokens.css`, `e2e/expectReadableOnSlate.ts`.

## Q170. Settled while the home screen was built (phase 16, item 14)

- **From:** the builders of item 14 (2026-12-27).
- **Questions and solutions:**
  1. **Site screens over a match.** The account and match history screens are hide also when they are opened over a match, as the note names those
     screens. So are the messages in place of the whole site: update, maintenance and larger screen. Option: slate over a match. Easy to undo.
  2. **Pages of their own.** The privacy notice, the test room page and the maintenance page have the hide and the picture of the visit too, as UI3.1
     says every screen before a match. The rules page keeps its own look. Option: only the screens the note names. Easy to undo.
  3. **Room for the edge.** The waiting room's chat has a wider margin, so that the laced edge does not touch its text. Option: a thinner
     edge. Easy to undo.
  4. **"Reconnecting" in the waiting room.** The text stood on the bare picture. It has a hide panel of its own now, like the other notices, and notices
     have a little more margin at the sides. Option: text with a shadow on the picture. Easy to undo.
- **Where:** `src/client/Hide.module.css`, `src/client/HomeScenery.tsx`, `src/client/homePictureOfVisit.ts`, `e2e/expectReadableOnPanels.ts`,
  `src/client/RoomConnectionNotice.tsx`.

## Q171. Settled while the ground for the tech pictures was built (phase 16, item 15)

- **From:** the builder of item 15 (2026-12-27).
- **Questions and solutions:**
  1. **The kinds of rock.** The note names three and suggests two more. All five are used: warm sandstone, dark rock, pale limestone, red clay and
     yellow sandstone. Option: other rocks. Easy to undo until the pictures are drawn.
  2. **The scenes.** The note leaves the scenes open. `art/tech-pictures/scenes.txt` gives every tech a main shape of its own, a layout and a rock; a test
     refuses a main shape that is there twice, in whatever word order, but cannot see whether two look alike. For that `side_by_side.mjs` shows
     all pictures at card size and the 24 pairs most alike. Option: the owner chooses the scenes. Easy to undo.
  3. **The large picture.** It stands beside the tech on the side with most room, at most 640 pixels wide, over the window, and never takes a click. One
     shows at a time. For the keyboard each small picture is a button named "Picture of <tech>". Option: in the middle of the screen, or opened by a click.
     Easy to undo.
  4. **Which techs have a painting.** The game reads it from `src/client/paintedTechs.json`, which the drawing tool writes and a test compares with the
     files. It leaves with the placeholders in item 18. Option: ask the server and fall back when it has none, a lost request each time. Easy to undo.
- **Where:** `art/tech-pictures/`, `tools/tech-pictures/`, `public/tech-pictures/`, `src/client/LargePictures.tsx`, `src/client/CardPicture.tsx`,
  `tools/harness/measureTechPictures.ts`.

## Q172. Settled while the first batch of tech pictures was drawn (phase 16, item 16)

- **From:** the builder of item 16 (2026-12-27).
- **Questions and solutions:**
  1. **The rock of Prey Respect.** The list had it on pale limestone, as Grief, and both have a kneeling figure beside a lying body. It is on yellow
     sandstone now; the 3 techs of card 12 still have 3 kinds of rock. Option: keep limestone with another scene. Easy to undo.
- **Where:** `art/tech-pictures/scenes.txt`, `art/tech-pictures/cards/12.mjs`.

## Q173. Settled while the placeholders were removed (phase 16, item 18)

- **From:** the builder of item 18 (2026-12-27).
- **Questions and solutions:**
  1. **The size on the rules page.** The page shows a picture 96 pixels wide, so the small ones (200 pixels, 4 MB for all 456) are enough. Each is fetched
     when it comes into view. The large ones would add 40 MB, and with them the page would pass the 512 files claude.ai allows. Easy to undo.
  2. **The sentence above the cards** said the pictures are "printed on them", which was true of the old ones. It says "with a picture for each tech"
     now. Easy to undo.
  3. **The site's own rules page** takes the pictures from `/tech-pictures/`, where the game has them, instead of a second copy. Easy to undo.
- **Where:** `tools/rulebook/`, `docs/rulebook/published.json`, `src/client/CardPicture.tsx`, `src/client/techPictureUrl.ts`,
  `tools/tech-pictures/techPictures.test.ts`, `e2e/CARD_IN_ROW.ts`.

## Q174. Settled while the review's findings were fixed (phase 16)

- **From:** the fixer of findings F1, F2 and F5 to F8 (2026-12-27).
- **Questions and solutions:**
  1. **When a unit can scout.** The screen offered "Scout" next to any fog, also to a tapped unit, one without a move left or a tribe that could not pay. The
     view now lists for each unit the tiles a scouting can begin with, tried on the engine's own `startScouting.ts` as Q154.1 does for the other
     actions, and the button and the gold tiles follow that list. The protocol stays 15, which is not live yet. Option: the refusal after the
     click. Easy to undo.
  2. **The browser tests at 2560x1440** took 19.0 of 20 minutes. Playwright's `--shard` divides them over two jobs of 38 tests; no list of files has to be
     kept, so a new test cannot be left out. Option: a longer limit, or a list of files per job. Easy to undo.
  3. **`tools/tech-pictures/` in `protectedPaths`** (WF-20): the budget check reads `TECH_PICTURES_FOLDER.ts` there. Easy to undo.
- **Where:** `src/shared/UnitTileChoices.ts`, `src/rules/unitTileChoicesOf.ts`, `src/client/UnitControls.tsx`, `src/client/scoutingChoiceOf.ts`,
  `src/client/useScouting.ts`, `.github/workflows/check.yml`, `kit.json`.

## Q175. Settled while the ground for redrawing the tech pictures was made (phase 16, finding F4)

- **From:** the fixer of finding F4, its first step (2026-12-27).
- **Questions and solutions:**
  1. **What counts as cave paint.** The colours of the 24 pictures of the first batch were measured by hue and strength. Reds and yellows may be as strong as
     the strongest there; green, blue and purple only as weak as the greys there. At most 0.1 % of a small picture may lie outside; the first batch has at most
     0.04 %. Option: a list of allowed paints in the drawings, which misses what light and glow make of them. Easy to undo.
  2. **Which pictures are redrawn.** 329: all that fail the colour check, and by eye those with dark outlines, writing or a cartoon look, among them all from card
     81 on. For 20 only the colours change. 95 later pictures stay. Option: only the 257 that fail the check. Easy to undo.
  3. **Alphabet without letters.** A kneeling carver cuts rows of strokes, dots and bows into a tall white stone. Option: marks pressed in clay, which Writing and
     Clay Tablet already have. Easy to undo.
  4. **`sharp` 0.35.5** (development only, released 2026-09-27) reads the WebP files for the check. Miniflare already installs this version, so nothing new is
     downloaded; 0 KB in the client bundle. Without it a browser would have to read them, as the drawing tool does. Easy to undo.
  5. **Symbols shows signs.** Its picture (card 28) is a wall of single cave signs, though the note wants no writing. They stay, since signs are what the tech is
     about and they spell nothing. Option: another scene without signs. Easy to undo.
  6. **Tone in place of the last edges.** In Body Language (7) the folded arms lost their dark edge and ran into the chest of the same colour, so one arm is paler than
     the other and the chest behind them browner. The drops in Earthenware (40) were blue-grey, too small for the check to count, and are chalk. Option: arms that
     run into the chest, and the old drops. Easy to undo.
- **Where:** `tools/tech-pictures/`, `art/tech-pictures/palette.mjs`, `art/tech-pictures/patches.mjs`, `art/tech-pictures/scenes.txt`, `package.json`.

## Q176. Settled while the browser screenshots were made smaller (phase 16, finding F3)

- **From:** the fixer of finding F3 (2026-12-27).
- **Questions and solutions:**
  1. **The form of the screenshots.** As PNG a full retake is 637 MB, since the slate, the hide and the paintings compress badly, and git keeps every version for good.
     The browser tests save them as lossy WebP at quality 70, which Playwright writes itself, so no dependency is needed. The whole folder is 57 MB, where the PNG
     files of the earlier phases took 147 MB; small text reads as in the PNG beside it. Options: quality 80, about a quarter larger with no difference seen; only one
     screen size. Easy to undo.
  2. **What stays PNG.** The 44 model previews in `harness/screens/models/`, which Blender writes and phase 16 did not change, and the pictures that tests compare
     with each other, which are never saved. Easy to undo.
  3. **The harness report** takes both forms in its section "Models and the island" (`tools/harness/picturesSection.ts`, protected). Easy to undo.
- **Where:** `e2e/screenshot.ts`, `e2e/firstPage.spec.ts`, `harness/screens/`, `tools/harness/picturesSection.ts` and its test.

## Q177. Settled at the start of phase 17 and while its new wording was written (item 1)

- **From:** the starter and the builder of item 1 (2026-12-28).
- **Questions and solutions:**
  1. **A start hex without a neighbour to open.** Point 19 opens a tile next to each starting unit, never Mountain Belt or Sea. In 3,000 islands each, 32 of
     12,000 start hexes with 2 players and 424 of 42,000 with 3 and 4 have no other neighbour; such a Human also cannot move until the sea can be crossed. The
     island is drawn again until every start hex has one (S2.4). Options: open no tile there, or one farther away. Easy to undo.
  2. **The spec before the rulebook page.** The check compares the spec with the published page, and publishing needs the owner's word. The spec changes now, as the
     phase asks, so the check fails on that one line until the page is published. Option: the wording waits in the phase file, as in Q151.13; the scenarios
     would then contradict the spec. Easy to undo.
  3. **End points of 0.** They are shown too: "3 (+0)", so the number always means the same. Option: no brackets at 0. SC1.4. Easy to undo.
  4. **The board of a hex keeps the hex's own price** ("-6 Food -2 Health"); what this player would pay stands on the button. Option: the real price on the
     board, which would change with every Food gained. UI2.11. Easy to undo.
  5. **When a button shows a price.** Only when Health would pay for missing Food. The other action buttons still name the action without its cost (Q111.1). Option:
     every action that costs Food or Health. UI2.11. Easy to undo.
  6. **One rule for all prices.** A1.6 and A1.7 hold for every cost, so also for a tech's ability: Cheese (-2 Food) can take Health, and Farming (-1 Health) needs 2.
     TD2.3 is gone and its id is not used again; TD2.4 says what follows for spirit guidance 3. Option: the same words in each rule. Easy to undo.
  7. **Leaving a hex that is Inhospitable and Easy going** costs an Action like any other move, since Easy going does nothing there (E1.7). It was free before.
     Follows from point 3 of the note.
  8. **The last choice at the start.** When a unit could move onto none of its neighbours, any neighbour but Mountain Belt and Sea is opened, also an
     Inhospitable one, as point 19 says (S2.6).
  9. **Scenarios** (WF-05). Three leave, with their names in `required.yaml`, because they say the opposite of the new rules: "A player without Food cannot scout",
     "A price in Health can take Health to 0, and the tribe then loses a unit of its choice" and "The choice of a unit to lose waits after a Health price takes
     Health to 0". Two in `time.yaml` ("While the player whose turn it is makes their own choice their turn clock stops" and the one after it) needed a player at 0
     Health in their own turn; it now comes from attacking a tribe with Throwing, and what they expect is unchanged. 55 are new, with `phase: "17"`: 12 in
     `events.yaml`, 11 in `setup.yaml` and 32 in `payments.yaml`.
  10. **New in the format:** `event` on a hex of `view`, `face_up_hexes`, and `prices` in `view`. A match made from a seed alone opens its extra hexes for the
      `events` the scenario gives, not for the cards that were dealt, or a scenario could not test the Inhospitable case.
  11. **The invariant `payments-leave-health`** says that a payment leaves at least 1 Health and takes Health for Food only when no Food is left.
  12. **Exceptions for S2.4 and S2.5** (`coverage-exceptions.yaml`) name the new parts of the island test. Their dates of approval are the old ones; the new words are
      approved with this phase.
- **Where:** `harness/spec/`, `harness/scenarios/`, `harness/HARNESS.md`, `harness/scenario-format.yaml`, `harness/required.yaml`, `harness/invariants.yaml`,
  `harness/coverage-exceptions.yaml`; the code in items 2 to 7 of phase 17.

## Q178. Maintenance switches by itself at every deploy (phase 17, item 10)

- **From:** the owner (2026-12-28), who asked for the automatic switch in phase 17. It replaces the line in the introduction of the note of 2026-12-28 that has the
  owner switch maintenance by hand for each phase; the note itself is not changed.
- **What:** the kit's release process (`kit/process/release.md`, "Deploying while people may be using the site"), with these differences:
  1. **Running matches are closed and saved** (RM9.2) and the release goes on, saying how many. The kit stops with "In progress, can't deploy". Players continue
     their saved games afterwards (RM9.4). Easy to undo.
  2. **The addresses are the project's own**, `/site/maintenance` in place of `/api/maintenance` (Q150.22). Easy to undo.
- **The owner's choice:** the site reopens as soon as the deploy job succeeds, before the live check. Option: after the live check. If the deploy fails or is cancelled,
  maintenance stays on.
- **The secret** is in `.env.site-secret` (already ignored by git) and in the GitHub secret `SITE_SECRET`, both stored by the owner.
- **Where:** Builds and Progress item 10 of phase 17; `docs/plan/README.md`; `docs/plan/phase-18-the-new-look.md`.

## Q179. The city scenario of "one event per tile" left out a bonus (phase 17, item 2)

- **From:** the builder of item 2 (2026-12-28).
- **Question:** "A city on a hex named by the Easy going and Plenty cards forages no extra Food" started with 2 Food and expected 0. A city's own hex also gives the
  settlement's +1 Food (ST3.1, M2.3), as "A city forages its own hex at the end of its owner's turn and still gives the village's craft" already shows. So 2 Food ends at 1,
  with or without the extra Food of Plenty, because the Food limit is 6.
- **Solution:** the scenario starts with 1 Food. Without the extra Food it ends at 0, with it at 1, so it now tests the rule (WF-05). The spec is unchanged. Option: expect
  1 Food and keep the start, which would pass with the old rule too. Easy to undo.
- **Where:** `harness/scenarios/events.yaml`.

## Q180. Matches from before the deploy, and the extra hexes at the start (phase 17, item 3)

- **From:** the builder of item 3 (2026-12-28).
- **Questions and solutions:**
  1. **Matches and saved games from before the deploy go on** (AR-09, MP-07). `SAVE_SCHEMA_VERSION` stays 9: the saved state keeps its shape, and a match goes on from
     that state, never from its seed. It keeps the hexes it has open and follows the new rules from its next action. What is lost: the replay of such a match, kept only
     to look into faults. The same seed now opens more hexes and can give another island, so its log no longer leads to the match that was played. A match that began
     before the deploy and goes on after it cannot be replayed by either version. Option: version 10, which closes every running match and every saved game for good;
     phase 16 did that because the state and the actions changed shape (Q151.1). Easy to undo before the deploy; a raise could not be undone after it. A later item of
     this phase that changes the shape of the saved state has to settle this again.
  2. **How the hexes are drawn.** The number that decides them is drawn from the seed after everything else, so the turn order, the cards and nearly every island
     stay as they were for a seed; only an island with a start hex shut in by Mountain Belt and Sea is another one. Easy to undo.
  3. **Three seeds in the simulator's own tests** (`simulateMatch.test.ts`) are others: the matches play out differently, and the old seeds no longer reach a
     leaving while closed, a choice that runs out of time and an escape. What the tests expect is unchanged. Easy to undo.
  4. **The browser tests' scouting helper** (`e2e/scoutAndMove.ts`) lets the unit stay when none of the hexes it can turn up can be entered. With one neighbour already
     open, that is so for 43 of 10,500 tribes with 3 and 4 players (1 before), and real rooms have random islands. Option: scout from fixed seeds. Easy to undo.
- **Where:** `src/rules/openHexesAtStart.ts`, `dealMatch.ts`, `createMatchSetup.ts`, `createIsland.ts`, `createStateFromGiven.ts`; `tools/simulator/simulateMatch.test.ts`.

## Q181. How the bots pay Health for missing Food, and what the simulator checks (phase 17, item 5)

- **From:** the builder of item 5 (2026-12-28).
- **Questions and solutions:**
  1. **When a bot pays Health for Food.** For every price, as for prices in Health before: only when at least 4 Health is left. It forages a Birth hex only when it
     has Health left for feeding its units too. Option: pay down to 1 Health, after which the end of the turn takes units. Bots play only in tests. Easy to undo.
  2. **What `payments-leave-health` compares.** After scouting, foraging, a spirit guidance, an ability, building, upgrading and rebuilding: the tribe has at least 1
     Health, and it lost no more Health than the action's own price in Health plus the Food it was short of. An attack is left out: its price has no Food or
     Health, and the Health it takes is lost, not paid. Easy to undo.
  3. **The simulator must have seen it.** The run fails when no simulated match paid Health for missing Food, as it does for attacks and trades. Easy to undo.
  4. **Four scenarios of item 3 never ran.** The game driver did not list the field `face_up_hexes`, so the 4 scenarios that use it were reported as "cannot run yet",
     which the ordinary check does not fail on. The field is listed now and they pass.
  5. **The price a player was shown** (added by the fixer of review finding F8, 2026-12-28). After every accepted action that has a price in the player's view, the simulator
     takes that price off, adds the Food and Health the action gives, and compares the result with the tribe. It is part of `views-show-open-information`. Option: only
     foraging, as `foodPricesOf.test.ts` does. Easy to undo.
- **Where:** `src/bots/`, `tools/simulator/`, `tools/harness/GAME_DRIVER.ts`.

## Q182. A double click on the last tile to uncover, and the tribes panel's counts (phase 17, items 6 and 7)

- **From:** the builder of items 6, 8 and 9 (2026-12-28).
- **Questions and solutions:**
  1. **A double click could move a unit.** When the server's answer to the last "Uncover" came between the two clicks of a double click, the second click fell on
     "Move here" or "Stay here", and a move cannot be taken back. A tile taken with one click now ignores the second click of a double click, by the browser's own
     count of clicks, on the tile and on its label. The keyboard and separate clicks work at once. A click on the same spot within the computer's double-click time
     (usually half a second) counts as the second one. Option: wait a moment before "Move here" can be clicked, which would slow every player down. UI2.2 says it.
     Easy to undo.
     **A held key** (added by the fixer of review finding F3, 2026-12-28) did the same: the first glowing tile gets the keyboard focus, and Enter or Space still held down from
     the step before pressed it. A glowing tile now ignores the repeats of a held key, for every choice of a tile. A new press acts at once, also a long one. UI2.2 says it.
  2. **The four counts in the tribes panel have no equal columns any more** (item 7), because "23 (+14)" does not fit in a quarter of the panel at 1280 wide. Since the fix of
     review finding F1 (2026-12-28), the numbers, their icons and the margins of the tribes' boxes are a little smaller on screens under 1920 wide, and all four stay on one
     line, also "23 (+14)" beside a scroll bar. Option: the old size, with age on a second line that "Find on the map" hides. Easy to undo.
- **Where:** `harness/spec/screens.md` UI2.2; `src/client/useTileChoosing.ts`, `useRepeatedClick.ts`, `TileChoiceButtons.tsx`; the tribes panel.

## Q183. What a release does when something goes wrong (phase 17, item 10)

- **From:** the builder of item 10 (2026-12-28).
- **Questions and solutions:**
  1. **Maintenance was already on when the release began.** An earlier deploy failed, and the site may hold a changed database with the old code. A release that then
     stops leaves it on and says so; it switches off only what it switched on itself. Option: always switch off. Easy to undo.
  2. **`git push` fails.** The release asks GitHub which commit master is at. Not arrived: it switches maintenance off. Arrived: it goes on. No answer: maintenance
     stays on, since a deploy may be running, and the command to switch it off is named. Option: switch off. Easy to undo.
  3. **GitHub's copy of the secret.** GitHub never shows a secret's value, so only a workflow can try it. The workflow "Site secret" reads `/site/maintenance` with it at
     every branch push that starts the branch check, and changes nothing. The release refuses unless the newest such run succeeded and is newer than the stored
     secret. It works before the workflow is on master, because a push to a branch runs that branch's own workflow files. What it cannot see: a live secret that was
     changed after that run; then the deploy's last job fails and names `npm run maintenance:off`. Options: a job in the branch check, which would fail that check
     whenever the live site is down; a check in the Deploy workflow, when maintenance is already on. Easy to undo.
  4. **What else it refuses on:** another branch than master, changes outside `docs/` that are not committed, a push that GitHub would refuse, and protected
     files the owner has not approved, since the Deploy workflow would refuse them with the site already closed. Easy to undo.
  5. **A room that does not close.** As on the page `/maintenance/`, 3 requests that close nothing end it. The release switches off and pushes nothing. A request without an
     answer is sent up to 5 times, 3 seconds apart.
- **Added by the fixer of review findings F2, F5 and F6 (2026-12-28):**
  6. **Which code counts as tested.** The release and the Deploy workflow now ask the same tool (`findPassedCheck.ts`). A commit counts when its Check run passed and
     nothing differs from it except the paths the branch check skips: `docs/`, `harness/screens/` and the approval file. It looks through the last 50 commits; a test
     keeps the list equal to the one in `check.yml` and `site-secret.yml`. Without such a commit the release refuses before it touches the site, also for a fix or a
     revert made on master, which is then checked on a branch first. When GitHub does not answer, the workflow runs the check; the old step took that for "tested".
     Option: let the check run during the deploy, with the site closed for its 8 minutes or more. Easy to undo.
  7. **A push that arrives late.** This refines 2. After a failed `git push` the release asks GitHub 7 times in half a minute. The last answer decides, and the release
     goes on as soon as the push has arrived. Option: keep maintenance on after every failed push, which would leave the site closed after an ordinary refusal. Easy to
     undo.
  8. **`npm run deploy` stays**, because the kit's rules name it, and "Deploying" says never to use it. Option: remove it, or make it refuse. Easy to undo.
- **Where:** `tools/release/`; `.github/workflows/deploy.yml`, `site-secret.yml`; "Deploying" in `docs/plan/README.md`.

## Q184. The browser tests at 1280x720 and 1920x1080 in two jobs each (phase 17, finding F11)

- **From:** the fixer of findings F9 to F11 (2026-12-28).
- **Question:** the job for 1920x1080 was cut off at its 20 minutes on a runner that was 1.67 times as slow as the one before; the job for 1280x720 had taken 16.5 minutes
  on an ordinary one.
- **Solution:** every size runs in two jobs with Playwright's `--shard`, as 2560x1440 does since Q174.2. The tests and the limit stay the same. Each extra job costs about 2
  minutes to set up. Options: a longer limit, which hides tests that get slower; running the job again by hand each time. Easy to undo.
- **Where:** `.github/workflows/check.yml`.

## Q185. Settled at the start of phase 18

- **From:** the starter (2026-12-28), from the owner's note `2026.12.28 - ready.txt`, `APPROVED.md` in both sketch folders, `screens.md`, D1 to D16 and `docs/stack.md`.
- **Questions and solutions:**
  1. **What the note replaces.** Decision D17 lists it for D3, D6 to D9, D11, D12, D14 and D15; everything it does not name stays. The spec has the new wording from the start:
     `screens.md` UI2.1, UI2.2, UI2.9, UI3.1 and UI3.2, `accounts.md` AC2.5 and AC4.1. No rule of the game changes, no message or view changes shape, and nothing
     in the saved state, so `PROTOCOL_VERSION` and `SAVE_SCHEMA_VERSION` stay. These two files are not on the rulebook page. Option: each item writes its own part.
     Easy to undo.
  2. **The map stays in Three.js,** which draws the paintings as flat pictures. Choosing tiles, camera, fog and boards are kept. Option: a plain 2D canvas, a smaller download but a new
     map from the ground up. `docs/stack.md` says it. Easy to undo until item 7.
  3. **Nothing on the map moves by itself.** The water moves today; the approved pictures are still, and the spec never asked for moving water. A still map is drawn only when
     something changes, so it is also faster. Option: moving water over the painting. UI2.2. Easy to undo.
  4. **Water that is not discovered stays under the fog,** although some approved pictures show open sea far from the discovered tiles: UI2.2 and M3.3 hide it, and the note's
     text says nothing else. Option: open sea, which would give the shoreline away.
  5. **What an event tile shows** stays as UI2.2 has it: 6 versions, a deer with a bird and a small animal, a big and a small basket. Only the style and the edges change.
     Option: only the animals in the pictures. Easy to undo.
  6. **Which texts get the painted font.** The title, headings and the words on buttons. A number in a heading is painted, as "Round 14" is in the approved picture; a count, a cost or an amount
     on a button is plain, as in "Discoveries 1/3". Usernames are always plain, also in a heading or on a button. Small capitals above a value ("Victory points") are labels and stay
     plain. Option: plain numbers everywhere. UI2.1. Easy to undo.
  7. **Characters the font does not have.** The marks our own headings and buttons use are drawn in the same hand when the web font is made. Anything else falls back to Alegreya SC, which
     stays in the site for that. Option: everything missing falls back, which mixes two styles in one heading. Easy to undo.
  8. **The end of a match.** One city for each winner, as the note says; when nobody is left there is no winner and no picture. Option: an empty land. UI2.1. Easy to undo.
  9. **The players' colours.** The shown colours never fall under the contrast of 3 to 1 that AC2.5 asks of the chosen ones, also in the preview where a player chooses them. The licence of the
     animal pictures asks to say that they were changed, so the privacy notice says it (AC4.1). Option: no line. Easy to undo.
  10. **Budgets.** No limit changes. Two texts name the old look and are changed by the item that changes the files, each with its measuring code and in its own `HARNESS:` commit:
      `game-assets` becomes "The map's paintings in public/map/", summing every file there (item 7; until then both folders count); `home-pictures` becomes "the home background plus the
      panels' pictures, the font and the painted tent" (item 12.1). The text of `match-pictures` names the drawn sea, the slate and the animals and storms; it becomes "the cave wall, the panel, button and
      box pictures and the event icons" (item 3.2; the fog has no pictures of its own, which finding R2 of the review corrected), and what lies in `public/map/` counts only in `game-assets`.
  11. **Scenarios and checks that name the old look.** No scenario names it, and `required.yaml` stays as it is. What does, in the checks: `tools/harness/HOME_PICTURES.ts`,
      `MATCH_PICTURES.ts` and `measureGameAssets.ts`; `npm run models` with `tools/check/validateModelsTool.ts` and `modelProblems.ts` (they go with the models in item 7, since there is nothing
      left to check); `tools/rulebook/` (item 17); in `e2e/`, `homePictures.spec.ts`, `expectReadableOnPanels.ts`, `hideDrawnSea.ts` and `undiscoveredMap.spec.ts`; `docs/enforcement.md`.
      The exception for UI2.1 names the phase 18 review too; its date is the old one, and the new words are approved with this phase.
  12. **The rules page shows 4 pictures of the old 3D map** (`docs/design/map/`: the island, lands, units and settlements), which the note does not name. They are replaced by pictures of the painted map
      with the same content. Option: keep them, and the page shows a map that no longer exists. Easy to undo.
  13. **Readiness and the font.** Phase 19 said that no original font is served. The painted font is made from the owner's own (D16), so that line has an exception now.
  14. **What the owner has not seen drawn.** The note says that the small things that are not drawn yet are shown to the owner before they go live. The finisher makes one page of
      pictures of them, and it is shown together with the question for approval. Option: a list in words.
  15. **The selected tile's large picture (UI2.5) is drawn in the map's own tilt,** so its tile is 186 px wide in place of 256, at the same height. The paintings are made for that one tilt; in the
      old, wider picture they would be stretched. Option: paintings made again for the panel, twice the files. Easy to undo.
- **Where:** `harness/spec/screens.md`, `harness/spec/accounts.md`, `harness/coverage-exceptions.yaml`, `docs/stack.md`, D17, `docs/plan/phase-19-readiness.md`; the code in phase 18.

## Q186. Making and checking the painted font (phase 18, item 8)

- **From:** the builder of item 8 (2026-12-29).
- **Questions and solutions:**
  1. **The font tool runs outside the project** (WF-09). `art/font/painted_font.py` needs fontTools 4.69.1 (2026-11-25), brotli 1.2.1 (2026-10-22) and skia-pathops 0.9.2 (2026-02-16), Python packages that read, thicken and
     pack a font. They are pinned in `art/font/requirements.txt` and installed in a folder outside the project (`art/font/README.md`), so nothing is added to `package.json`, and nothing to the client but the font file itself, 12 KB.
     Option: a development dependency on npm, which every install and check would carry for a file made once. Easy to undo.
  2. **The marks drawn in the same hand** are `? ( ) ' / · ✓ −` and the long dash `–` of the rules page. The test finds these in our headings and buttons (the dash in the rules page's text). An exclamation mark, curly quotes, `&` and `%`
     are not used there, so they are not drawn. The test fails when a new text needs one; then it is drawn, or the text changes. Nothing is on a list of characters meant to fall back. Easy to undo.
  3. **The size and thickness are in the font file:** 1.36 times as large, the strokes 3.2 % of the original letter's size thicker, as 0.75 px is at the size of a panel's title. The size tokens stay as they are, also for a
     character that falls back. Option: larger sizes and a stroke in CSS on every heading. Easy to undo.
  4. **The budget `home-pictures` counts the font from this item on,** not from 12.1, so that no file is left out of it. Its text says so; its limit stays 300 KB. Item 12.1 still changes the rest of the text (Q185.10).
- **Where:** `art/font/`, `public/fonts/`, `src/client/styles/paintedFont.css`, `tools/check/headingAndButtonTexts.ts`, `harness/budgets.yaml`.

## Q187. Painting all the lands (phase 18, item 2)

- **From:** the builders of item 2 (2026-12-29).
- **Questions and solutions:**
  1. **The peaks of Mountain Belt are a little smaller than in the approved picture.** There they reach over the tile above, and UI2.2 says that rocks stay inside their own tile; the spec wins. Option: peaks as in the picture,
     with an exception in UI2.2. Easy to undo.
  2. **Mountain Belt and Sea have a second set of pictures with a free middle too,** like the lands that can be settled, because an event for Mountain or Waterbody happens on them and its animals or storm need the place. Option: the event
     drawn over the peaks and the fish. 12 more files. Easy to undo.
- **Where:** `art/map/lands/mountain_belt.mjs`, `art/map/lands/sea.mjs`, `public/map/`.

## Q188. The fog's edge and the cave wall (phase 18, item 3.2)

- **From:** the builder of item 3.2 (2026-12-29).
- **Questions and solutions:**
  1. **What the fog's edge may cover.** UI2.2 lets it cover small parts of the edges of the discovered tiles, and does not say what happens to a settlement there, whose tents and outline reach the edge. The fog lies over the
     land and under everything that stands on it, so a settlement stays whole, as units and boards do. Option: the fog over them, which cut off the tips of the tents and parts of the tribe's outline. Easy to undo.
  2. **The cave wall is painted at 1920x1080 and enlarged to 2560x1440,** as the approved picture was measured. Option: painted at the full size, a larger file with a finer grain than the approved one. Easy to undo.
- **Where:** `src/client/map/paintings/PAINTING_RENDER_ORDERS.ts`, `src/client/map/FOG_SHADER.ts`, `art/cave-wall/`, `public/backgrounds/match-wall.webp`.

## Q189. The painted units (phase 18, item 4.1)

- **From:** the builder of item 4.1 (2026-12-29).
- **Questions and solutions:**
  1. **Warriors and a Leader beside a settlement, a pen or a field.** The approved picture shows only a Human there, at 0.84 of its size. Two or three people at that size reach over the tile to the left, so they stand there at 0.72.
     Option: 0.84 for them too, over the edge of the tile. Easy to undo.
  2. **Each unit has a painting for every tribe's colour,** in place of one painting with a separate layer for the colour. The 20 new files are 0.26 MB together, and a layer would be drawn as a second picture for every unit.
     Option: the layer, with fewer files. Easy to undo.
  3. **A Human beside a settlement stands a little further to the left than in the trial,** by 12 of the 320 parts of a tile's width, as in the approved picture. Option: as in the trial. Easy to undo.
- **Where:** `art/map/people/`, `src/client/map/paintings/PAINTED_PLACES.ts`, `public/map/`.

## Q190. The painted settlements, pens and fields (phase 18, item 4.2)

- **From:** the builder of item 4.2 (2026-12-29).
- **Questions and solutions:**
  1. **Several tribes on one hex.** Two tribes can have a pen on the same Herds hex, or a field on the same Grains hex. The approved picture shows one tribe. One pen or field is drawn, with a flag for each tribe. Option: a small pen
     for each tribe, too small to read. Easy to undo.
  2. **A pen or field on a hex with a settlement** is drawn small, at the front right, beside the board, with a small flag. The approved picture does not show this case. Option: only the board says it. Easy to undo.
  3. **An event never hides a settlement, a pen or a field.** The clouds of a storm would cover them, and UI2.2 says that the pieces stay visible on top. So they are drawn over the clouds, with the rain and the lightning over them.
     Option: under the clouds. Easy to undo.
  4. **The pen and the field have one painting each, and the flag has one for every tribe's colour,** because only the flag has the tribe's colour. Option: 8 paintings of pens and fields. Easy to undo.
  5. **The 3D tiles go now, not in item 7** (2.4 MB), so that item 5 has room in `game-assets`. They showed only when a painting did not load; such a tile now shows in its land's plain colour, with its board.
     Option: keep them until item 7. Easy to undo.
- **Where:** `art/map/pieces/`, `art/map/animals/`, `src/client/map/DomesticationPiece.tsx`, `src/client/map/paintings/`, `public/map/`, `public/models/`.

## Q191. The painted boards and badges (phase 18, item 5.1)

- **From:** the builder of item 5.1 (2026-12-29).
- **Questions and solutions:**
  1. **A board with four amounts shows them in two rows of two,** about 40 % larger than four in one row. The approved pictures show at most three. Option: one row, as today, too small to read at match size. Easy to undo.
  2. **The green border for a food type tech** is not in the approved pictures. It is a rough band of bright green inside the dark border, on all four sides, so that it is told from the mossy green strip under the board of a Plenty
     tile. On the board of the selected unit it lies inside the pale border. Option: a green spot behind the food type only. Easy to undo.
  3. **In the panel's large picture (UI2.5), the board of a tile with a piece is smaller, and it moves to the right when a unit stands beside a settlement, a pen or a field.** Before, it covered half of a tapped Warrior or Leader there.
     A tile without a piece keeps the large board. Option: the same large board everywhere, over the unit. Easy to undo.
  4. **A board or badge whose painting does not load is a plain box** in the tribe's colour (cream without a tribe), so that its numbers can still be read. Option: numbers and icons straight on the land. Easy to undo.
- **Where:** `art/map/pieces/`, `src/client/map/`, `src/client/SelectedHexPicture.tsx`, `public/map/`.

## Q192. The event pictures and the players' pictures (phase 18, item 14)

- **From:** the builder of item 14 (2026-12-29).
- **Questions and solutions:**
  1. **What the contrast of 3 to 1 is measured on.** AC2.5 asks it of the shown colours. The toned colours always keep it; the light and shade of the stone lies over both and is not counted, as grain is not in any other painting. For a
     pair chosen exactly at the limit, the average of the finished picture measures 2.8 to 3.0 to 1. Option: no light and shade on such pairs, so that they look flat beside the others. AC2.5 says so since the review (R6). Easy to undo.
  2. **The rough edges and the stone are drawn by the browser** over the unchanged animal files, so any two colours work and nothing more is downloaded. Option: 32 redrawn animal files with rough edges. Easy to undo.
  3. **The licence file of the animal pictures names the change too,** in the sentence that already said what was changed, because their licence asks for it. The privacy notice says it from item 13.2 on (Q185.9). Option: only the privacy
     notice. Easy to undo.
- **Where:** `src/client/shownIconColours.ts`, `src/client/StoneFilter.tsx`, `src/client/PlayerIconImage.tsx`, `public/player-icons/LICENCE.txt`.

## Q193. The painted event tiles (phase 18, item 5.2)

- **From:** the builder of item 5.2 (2026-12-29).
- **Questions and solutions:**
  1. **Animals and baskets on a tile with pieces.** The approved pictures show them only on a tile without a piece. Beside a single piece they stand smaller, left and right of the board, as before. Where a unit stands beside a settlement, a pen or a
     field, all of them are on the right, and where a settlement has a pen or a field, all are on the left, so that they do not cover it. With all three on one tile they are partly behind the pen or field. Option: no animals or baskets there. Easy to undo.
  2. **The large picture of the selected tile (UI2.5) shows the event too:** the storm, the animals or baskets and the coloured edge. Before, it showed the land without them, and since item 2 with an empty middle. The board covers some of
     them there. Option: without the event, as before. Easy to undo.
  3. **What differs between the 6 versions.** The approved pictures have one deer and one bird. The versions also have a grazing deer and a flying bird, drawn in the same style, 3 shapes of lightning and their mirror images, and
     baskets with herbs, berries, both or nothing. All birds are ochre, as in the pictures; before, they had 3 colours. Option: only other places for the same animals. Easy to undo.
  4. **The fog covers small parts of a storm and of the silver and green edges,** as in the approved pictures and as on every other tile. Before, they lay over the fog. Option: over the fog. Easy to undo.
- **Where:** `art/map/events/`, `art/map/animals/`, `src/client/map/events/`, `src/client/map/SelectedHexDrawing.tsx`, `public/map/`.

## Q194. Choosing on the map, painted (phase 18, item 6.1)

- **From:** the builder of item 6.1 (2026-12-29).
- **Questions and solutions:**
  1. **What a selected tile looks like.** The approved pictures show only the pale border of the board. UI2.2 asks for a strong highlight, and any discovered tile can be selected. It has a rough pale edge with a soft light, thinner than before, inside
     the tribe's outline and inside the silver or green edge of an event, so that all of them show. Nothing lies over the middle of the tile. A tile pointed at in a list has the same edge, wider and brighter. Option: only the border of the board. Easy to undo.
  2. **The words on the orange button of a clicked tile are in the painted font,** as UI2.1 asks for the words on buttons. The approved picture shows them in the plain font, as it was drawn before the font was chosen for buttons. The gold and pale labels keep the plain
     font, because they name what a tile is for; UI2.1 names them as an exception since the review (R1). Option: the plain font on both. Easy to undo.
  3. **What was not drawn:** "Stay here" is a pale label and a pale edge; a closed tile has a dark brown label with light text; the mark when zoomed far out is a gold pebble. Under the mouse a label is brighter, pressed it is darker. Easy to undo.
  4. **Find.** A tile that matches has a rough, bright edge, wider and paler than the gold of a tile to choose. The other tiles are darkened by a painting in the tile's own outline; their boards stay bright, as before. Easy to undo.
  5. **The glowing edges are computed on the graphics card,** as the fog is, so nothing is downloaded, they are sharp at every zoom, and they add light to the painting below. Option: a painting for each edge. Easy to undo.
  6. **The check that text can be read covers the four painted labels too,** in the middle of each label, where the text is. Easy to undo.
- **Where:** `src/client/map/TORCH_SHADER.ts`, `src/client/map/TORCH_LOOKS.ts`, `src/client/TileButtons.module.css`, `art/map/pieces/label.mjs`, `public/map/`, `e2e/expectReadableOnPanels.ts`.

## Q195. Exhausted land, and the labels that 6.1 did not see (phase 18, item 6.2)

- **From:** the builder of item 6.2 (2026-12-29).
- **Questions and solutions:**
  1. **The grey and the cracks are computed on the graphics card** from the same painting of the land, so nothing is downloaded and any land, version and beach can be exhausted. Option: a second painting of each, about 2 MB. Easy to undo.
  2. **What stays in colour on an exhausted hex.** UI2.2 names the pieces. The event stays in colour too: the storm, the animals or baskets and the coloured edge, because it still happens there. Option: grey as well. Easy to undo.
  3. **A Mountain Belt or Sea hex can be exhausted, but has no board** for the stone to lie on. The stone lies where the top left corner of a board would be. An exhausted Sea hex is grey and cracked with its shore. Option: in the middle of the hex. Easy to undo.
  4. **On the yellow tribe's stone the tree is dark,** as the icons on its badges are, because a pale tree can hardly be seen on yellow. The approved pictures show only a blue and a red stone. Option: pale on all four. Easy to undo.
  5. **The panel's large picture (UI2.5) shows the grey and cracked land without the stone,** as it shows no badges; the line "Exhaustion" below it says whose counter it is. Option: the stone there too. Easy to undo.
  6. **Keyboard focus on a label or a mark** is a pale line with a dark band on both sides, in the label's own round shape. Before, it was a pale rectangle that could hardly be seen on bright land. Easy to undo.
- **Where:** `src/client/map/paintings/EXHAUSTED_SHADER.ts`, `src/client/map/ExhaustionCounterOnBoard.tsx`, `src/client/TileButtons.module.css`.

## Q196. The 3D models leave (phase 18, item 7)

- **From:** the builder of item 7 (2026-12-29).
- **Questions and solutions:**
  1. **A piece whose painting does not load** was drawn as its 3D model. It is now a plain cone in the tribe's colour, the mark that already stood there until the models had loaded; a tile stays a plain hex in its land's colour. Option: nothing at all, which would hide a unit from the player. Easy to undo.
  2. **The dependency `gltf-validator` is removed** (WF-09), with the check `npm run models`: it checked only the files in `public/models/`, and there are none left. It was a development tool, so the download does not change. Option: keep a check with nothing to check. Easy to undo.
  3. **The harness report's gallery** "Models and the island" becomes "The island" and shows only the island's screenshots. Easy to undo.
  4. **The budget `game-assets`** measures only `public/map/`, as decided in Q185.10, and its name and description in `harness/budgets.yaml` say so. The limit stays 8 MB. Easy to undo.
- **Where:** `src/client/map/PieceMarker.tsx`, `package.json`, `tools/check/`, `tools/harness/`, `harness/budgets.yaml`.

## Q197. Room in the check (phase 18, extra item)

- **From:** the builder of "Room in the check" (2026-12-29).
- **Questions and solutions:**
  1. **The engine's and the client's test files share their workers** (`isolate: false`). Building a browser page for each of the 86 client files was most of their time: 37 seconds, now 13. The pretend browser is then shared too, so after every test its address and storage are emptied; without that, tests failed in some
     orders. Six shuffled runs of the client tests and two of the engine tests, all in one worker, pass. Coverage is the same to the hundredth. Option: a fresh worker for each file, about 30 seconds slower. Easy to undo.
  2. **The server tests load the source as one bundle** instead of file by file for each test file: 67 seconds instead of 81. A fault planted in the server still fails them. Coverage is counted in the engine tests only, which do not use the bundle. Option: without it. Easy to undo.
  3. **`tsc` and Prettier keep their own caches** in `node_modules/.cache/` (GitHub starts without them). Both look at the content of files, so a planted fault is still found. ESLint gets none: its cache misses faults that come from another file's types. Without the caches the two steps take 43 seconds alone instead of 17. Option: no caches. Easy to undo.
  4. **A `wait` in a site scenario lasts what the scenario says.** The driver moved the clocks by the whole time and then took 0.4 to 0.5 seconds more to connect everyone again, and over 1 second under load, so "59 seconds" became more than a minute. It now moves the clocks one second less and lets its own work fill that second. No scenario,
     limit or expected answer changed. Option: as it was, failing under load. Easy to undo.
  5. **The simulator hands out its matches one by one, on half of the computer's threads,** and the site scenarios use 5 local servers instead of 3 on 8 threads (still 2 on GitHub). The same matches with the same seeds give the same results. Easy to undo.
  6. **The rules engine reads the text of each card once,** at the start, and adds up the effects on a hex with less work (`effectTextsOfTech.ts`, `hexNeighbours.ts`, `moveUnit.ts`, `resolveBrackets.ts`, `sumOfHexEffects.ts`). No rule changes: the simulated matches give the same results with 17 % less computing.
     Option: the engine as it was, and a slower check. Easy to undo.
  7. **The test that a room answers every refused message** (`src/server/roomRejections.test.ts`) waits until the room has saved its earlier write before it sends its messages. On a busy disk the answers came late, but all of them came. Its limit and what it checks stay. Option: as it was, failing now and then on a busy computer. Easy to undo.
  8. **The leak checks of the simulator write each message out as text once,** not twice (`findLeaks.ts`, `findShorelineLeaks.ts`). They check the same. Option: as it was, slower. Easy to undo.
- **Where:** `vitest.config.ts`, `package.json`, `tools/check/`, `tools/harness/`, `tools/simulator/`, `src/client/testing/`, `src/rules/`, `src/server/roomRejections.test.ts`.

## Q198. The buttons (phase 18, item 9.1)

- **From:** the builders of item 9.1 (2026-12-30).
- **Questions and solutions:**
  1. **Which buttons are plain.** UI2.1 paints the words on buttons and names the exceptions: a unit, a settlement, a tile, costs and amounts. A choice between resources or effects ("Production", "+1 Skill"), a tile bonus and a board action say what something costs or gives, and the same words are
     plain everywhere else. They keep the plain font, on the same hide, and UI2.1 now says so. On a button with both, the words are painted and everything from the first amount on is plain ("Take", then "-1 Influence"). Option: painted there too. Easy to undo.
  2. **How a button changes,** which no approved picture shows: brighter under the mouse; darker and without its shadow when pressed; a pale line with a dark band around it with the keyboard focus; dark, with grey words, when it cannot be used, also an ochre one. A chosen or opened
     button has a rough golden line and golden words. Option: other looks. Easy to undo.
  3. **The buttons outside a match are the same dark hide,** also on the pale panels that item 9.2 replaces. Option: pale buttons until then. Overtaken by item 9.2, which replaced those panels (Q199.4), so nothing is left to approve.
  4. **The check that text can be read covers the two button pictures,** and leaves out text that is fully see-through, such as the button for stepping through the tiles before the keyboard reaches it. Nobody sees that text. Option: count it, against a ground it is not shown on. Easy to undo.
  5. **The budget `home-pictures` counts the button pictures,** 24 KB, and its text says so; `match-pictures` counts them too, and its text named them already. The limits stay 300 and 700 KB. Item 12.1 still changes the rest of the text (Q185.10). Easy to undo.
- **Where:** `src/client/Buttons.module.css`, `src/client/ButtonText.tsx`, `art/button-panels/`, `public/button-panels/`, `harness/spec/screens.md`, `harness/budgets.yaml`, `tools/harness/`, `e2e/`.

## Q199. Boxes, panels and fields (phase 18, item 9.2)

- **From:** the builder of item 9.2 (2026-12-30).
- **Questions and solutions:**
  1. **What the rough golden line marks outside a match.** UI2.1 gives it to the tribe whose turn it is. Outside a match it marks what is chosen (Private or Public, the player's picture) and what asks for attention: a refusal or notice, the question before a match starts, a saved game that waits
     for the player and the question to leave one. A waiting saved game had a green line; its green words "Waiting for you" stay. Option: a green line of its own. Easy to undo.
  2. **How a field, a choice and a tick box change,** which no approved picture shows: a little lighter under the mouse, and the site's golden outline with the keyboard focus. A chosen ring and a ticked box turn golden. Option: other looks. Easy to undo.
  3. **A list to choose from keeps an arrow,** drawn in the same hand. The approved picture of the lobby shows none, but without it the field looks like one to type in. Option: no arrow. Easy to undo.
  4. **The old pale hide is gone from the site,** with its script `art/hide-panels/hide_panels.mjs`; the smoked hide has the same file names. The light hide of the cards and the rules page is another one (items 11.1 and 17.1). Option: keep the files, which nothing uses. Easy to undo.
  5. **The budgets `home-pictures` and `match-pictures` count the box pictures.** The text of `home-pictures` says so; the text of `match-pictures` named them already. The limits stay 300 and 700 KB. Easy to undo.
- **Where:** `src/client/Boxes.module.css`, `src/client/Hide.module.css`, `art/boxes/`, `art/button-panels/`, `public/box-edges/`, `public/hide-panels/`, `harness/budgets.yaml`, `tools/harness/`.

## Q200. The words of the budget for the home picture (phase 18, item 12.1)

- **From:** the builder of item 12.1 (2026-12-30).
- **Question:** Q185.10 has the text of `home-pictures` name the painted tent too, but the tent is made in item 12.2.
- **Solution:** the text names what is counted now: the cave wall, the panel, button and box pictures and the painted font. Item 12.2 adds the tent, if it is a picture of its own. The limit stays 300 KB. Option: name the tent already, before anything counts it. Easy to undo.
- **Where:** `harness/budgets.yaml`, `tools/harness/HOME_PICTURES.ts`.

## Q201. The lobby, its title and its tent (phase 18, item 12.2)

- **From:** the builder of item 12.2 (2026-12-30).
- **Questions and solutions:**
  1. **The tent is a drawn file (SVG), not a painted picture.** UI3.2 asks for the tab icon as an SVG of the same tent, so one drawing serves both. It is drawn after the approved tent, with the same shapes, bands and strands of hide. Option: a picture from the map's brush, which the tab icon could not use as an SVG. Easy to undo.
  2. **The title's letters are filled with the picture of the ochre buttons,** and have a dark edge and shadow so that they can be read on the wall. At 1280x720 the title is 38 px in place of the approved picture's 60 px, so that the lobby still fits. Option: one plain colour. Easy to undo.
  3. **The dark hide and the sooty boxes are a little browner and lighter than item 9.2 made them,** because side by side with `approved-lobby-panels.png` they were greyer. This shows on every screen outside a match, and in the boxes of the chat in a match. Option: as they were. Easy to undo.
  4. **The check that text can be read does not take a picture inside the letters for the ground under them.** It found the title's own ochre behind the title. The title lies on the wall, which is judged by eye (FE-11); such letters on a panel would still be checked against that panel. Option: a title in one plain colour. Easy to undo.
  5. **The budget `home-pictures` counts the tent,** 7 KB, and its text says so. The limit stays 300 KB. Easy to undo.
- **Where:** `src/client/SiteTitle.tsx`, `art/tent/`, `public/painted-tent.svg`, `art/button-panels/`, `public/hide-panels/`, `src/client/styles/designTokens.css`, `e2e/textsOnPanel.ts`, `harness/budgets.yaml`, `tools/harness/HOME_PICTURES.ts`.

## Q202. The tab icon (phase 18, item 16)

- **From:** the builder of item 16 (2026-12-30).
- **Question:** the approved picture of the tab icon has a soft dark rim and slightly brighter colours than the tent beside the title, and UI3.2 asks for the same tent.
- **Solution:** the icon is exactly the drawing beside the title, in a square frame, without the rim and with the same colours. At 16 and 32 px it stands out on a light and on a dark tab. A browser test compares the two drawings. Option: the rim and brighter colours, so a second drawing. Easy to undo.
- **Where:** `art/tent/`, `public/favicon.svg`, `public/favicon.png`, `e2e/firstPage.spec.ts`.

## Q203. The end of a match (phase 18, item 15)

- **From:** the builder of item 15 (2026-12-30).
- **Questions and solutions:**
  1. **A shared win,** which no approved picture shows: each winner has a squarer picture, with the Leader and Warriors in front of the city instead of beside it, so that people and city stay large enough with 2 to 4 side by side. Option: the wide picture made smaller, only 27 px high with 4 winners. Easy to undo.
  2. **The pictures are put together from the map's own paintings,** so the city, the Leader and the Warriors look as they do on the map. They are in `public/map/` and count in the budget `game-assets`. A match loads only the winners' pictures, when it ends. The land around the city differs a little from the approved picture, which has a piece of coast. Option: painted by themselves. Easy to undo.
  3. **On screens narrower than 1600 px the card is tighter:** a smaller title on one line and less space around things. Without it, "Leave room" was out of sight at 1280x720 when a rematch was refused. Option: the same spaces as on a large screen. Easy to undo.
  4. **The card "You left the match" has the same worn golden edge,** because it is the same box. Option: a dark edge. Easy to undo.
- **Where:** `src/client/WinnerPictures.tsx`, `src/client/EndOfMatch.module.css`, `art/winner-pictures/`, `public/map/winner-*.webp`, `e2e/endOfMatch.spec.ts`.

## Q204. The waiting room and the account screens (phase 18, item 13.1)

- **From:** the builder of item 13.1 (2026-12-30).
- **Questions and solutions:** no approved picture shows these screens; they follow the approved lobby.
  1. **A free place in the waiting room has a broken, worn line around it,** like the free holding places in `approved-discoveries.png`, in place of a dashed one. Option: a sooty box like a player's. Easy to undo.
  2. **A panel that has the keyboard focus has the worn golden edge,** in place of a clean golden frame around it. It shows when a screen is opened by keyboard. Option: the clean frame. Easy to undo.
  3. **"Owner" and "Accepted" stand in small sooty patches with worn edges.** "Accepted" keeps its green words, without the green line. Option: a green edge, one more picture. Easy to undo.
  4. **The two colours to choose for a player's picture have rough edges and are shown exactly as chosen,** while the picture beside them shows the toned colours (AC2.5). Option: toned there too, so that the field would not show the colour that was picked. Easy to undo.
  5. **The buttons in the account settings are a little narrower,** because the painted font is wider and an email address no longer fitted on one line beside them at 1280x720. Option: the same width as elsewhere. Easy to undo.
  6. **The budget `home-pictures` counts the picture of the broken line,** 4 KB, with the other box pictures. The limit stays 300 KB. Easy to undo.
- **Where:** `src/client/Boxes.module.css`, `src/client/Hide.module.css`, `src/client/WaitingRoom.module.css`, `src/client/AccountSettings.module.css`, `art/button-panels/edge.mjs`, `public/box-edges/free.webp`, `tools/harness/HOME_PICTURES.ts`.

## Q205. The other screens outside a match (phase 18, item 13.2)

- **From:** the builder of item 13.2 (2026-12-30).
- **Questions and solutions:** no approved picture shows these screens; they follow the approved lobby.
  1. **A notice above the lobby or the waiting room has the worn golden edge,** such as "The connection was lost" or why the player is no longer in a room, because it asks for attention (Q199.1). In a match the same notice stays on slate with its grey edge, because there gold marks the tribe whose turn it is (UI2.1). Option: the panels' plain edge. Easy to undo.
  2. **The names of the groups in a match record are golden,** like all other headings on these panels; they were white. This shows on the page and in the window of a match. Option: white. Easy to undo.
  3. **The message for a small screen has the painted tent,** in place of the plain icon of a settlement. Option: no picture. Easy to undo.
  4. **The privacy notice, the maintenance page and the test room still show no site title,** as before the phase. Option: the title with the tent there too. Easy to undo.
- **Where:** `src/client/SiteScreens.module.css`, `src/client/Hide.module.css`, `src/client/MatchHistories.module.css`, `src/client/LargeScreenPage.tsx`, `src/client/App.module.css`, `src/client/PrivacyNotice.tsx`.

## Q206. The top bar, the tribes and the bottom bar (phase 18, item 10.1)

- **From:** the builder of item 10.1 (2026-12-30).
- **Questions and solutions:**
  1. **The golden line is around the tribe whose turn it is** (UI2.1), also when that player is away. Before, the player's own tribe had a golden border all the time; now "(you)" behind the name tells which one is theirs, as in the approved picture. When the match is over, no tribe has the line; the winners are marked "Winner". Option: the line around the winners then. Easy to undo.
  2. **A tribe that has left has the broken, worn line** of a free place (Q204.1), in place of a dashed one. Option: a dark box like the others. Easy to undo.
  3. **The stripe in the event's colour below each event spot is back.** It had been missing since item 5.1, which took out two colours that the stripe still used. It is a brush stroke now, and its violet and green are those of the approved picture, a little brighter than before. Option: the duller colours. Easy to undo.
  4. **The event pictures are 48 px in place of 54,** so that their rings stay inside the box's edge. In the approved picture they are about 40 px. Option: 54 px, with the ring over the edge. Easy to undo.
  5. **"Your units" and "Your settlements" in the bottom bar are golden,** as in the approved picture. Option: the muted colour of before. Easy to undo.
  6. **The budget `match-pictures` counts the picture of the broken line,** 4 KB. The limit stays 700 KB. Easy to undo.
- **Where:** `src/client/GameScreen.module.css`, `src/client/TribeCard.tsx`, `src/client/TribesList.tsx`, `src/client/EventSpotCard.tsx`, `src/client/styles/designTokens.css`, `tools/harness/MATCH_PICTURES.ts`.

## Q207. The stats board, Find, the chat and the tile's panel (phase 18, item 10.2)

- **From:** the builder of item 10.2 (2026-12-30).
- **Questions and solutions:**
  1. **"Your board" is golden, and the headings below it stay muted,** as in the approved picture. Another tribe's "Bob's board" is golden too. Option: all golden. Easy to undo.
  2. **The steps of a scouting,** which no approved picture shows, are dark worn boxes. The one that comes next has the rough golden line and a brown ground, and the numbers stand on small rough patches in place of circles. Option: no brown ground. Easy to undo.
  3. **The vote to close the match and a refused action have the rough golden line,** which marks what asks for attention (Q199.1). The box of a refused action is as tall as before, because "Leave room" is only partly in sight below it at 1280x720. Option: a plain dark box. Easy to undo.
  4. **How a chip of Find changes,** which no approved picture shows: its edge turns golden under the mouse, and a chosen one is ochre with a golden edge and a glow, as before. Option: the look of a chosen button. Easy to undo.
  5. **On screens narrower than 1920 px the number of tiles of a bonus stands below what it gives.** Beside it, "Leafy Greens" took two lines and "on or next to Waterbody" ran over its place. Option: a smaller font. Easy to undo.
  6. **On screens narrower than 1920 px the boxes have 10 px clear above the icon and 8 below,** in place of the approved 12 and 10, which are kept from 1920 px on. Their edge is thinner there too. Option: 12 and 10 everywhere, and more to scroll. Easy to undo.
  7. **The name of a card on another tribe's board ("Card 10") is painted,** because UI2.1 paints headings and the Discoveries window does it already. Option: plain. Easy to undo.
- **Where:** `src/client/StatsPanel.module.css`, `src/client/FindPanel.module.css`, `src/client/ScoutingSteps.module.css`, `src/client/EndOfMatch.module.css`, `src/client/RoomChat.module.css`, `src/client/GameScreen.module.css`, `src/client/TribeBoard.tsx`, `src/client/styles/designTokens.css`.

## Q208. Discoveries (phase 18, item 11.1)

- **From:** the builder of item 11.1 (2026-12-30).
- **Questions and solutions:**
  1. **The light hide of the cards to take comes in 3 pictures,** 20 KB together, so that the 3 cards of the row have different edges, as in the approved picture. Option: one picture, and 3 cards with the same edge. Easy to undo.
  2. **The large picture of a tech, which no approved picture shows, has uneven edges too,** like the small one on the card. Option: smooth rounded corners, as before. Easy to undo.
  3. **On screens larger than 1920x1080 the large picture of a tech stays on the screen.** Before, it was placed as if nothing were drawn larger there, and at 2560x1440 it ran over the right edge for the cards in the middle and on the right. Option: none, it was a fault. Easy to undo.
  4. **The window looks the same at every screen size.** With the larger pictures and text of the approved picture it scrolls more at 1280x720: the 3 cards of the row are whole, and the player's own cards begin below them. Option: smaller pictures and text there. Easy to undo.
  5. **The line around a free holding place is fainter than around a free place in the waiting room,** as in the approved picture. Option: the same line. Easy to undo.
  6. **The budget `match-pictures` counts the 3 pictures of the light hide.** The limit stays 700 KB. Easy to undo.
  7. **The check that text can be read covers the light hide too,** without its outermost edge, where no text stands. Option: only by eye. Easy to undo.
- **Where:** `art/boxes/light_hide.mjs`, `public/hide-panels/`, `src/client/DiscoveriesWindow.module.css`, `src/client/Hide.module.css`, `src/client/GameDialog.module.css`, `src/client/LargePictures.tsx`, `src/client/largePicturePlace.ts`, `src/client/styles/designTokens.css`, `tools/harness/MATCH_PICTURES.ts`, `e2e/expectReadableOnPanels.ts`.

## Q209. Traditions, the match record, the menu and leaving (phase 18, item 11.2)

- **From:** the builder of item 11.2 (2026-12-30).
- **Questions and solutions:**
  1. **Longer texts in a window of a match stand in a solid dark box:** the whole match record, what "Close match" does (in the menu) and the question before leaving. No approved picture shows them; the note asks that the lines in the stone do not show behind text (point 9). Option: straight on the slate, as before. Easy to undo.
  2. **When spirit guidance 4 is paid partly in Health, its price stands on two lines at the right edge of its button.** The approved picture shows only prices of one line. Option: a smaller font on one line. Easy to undo.
  3. **Nothing shows any more below a message that sticks to the bottom of Discoveries or Traditions** (a refused action, a vote, a rematch question). Before, the text under it stuck out in a strip of 17 px at the window's edge. Option: none, it was a fault. Easy to undo.
  4. **The number of unread messages on the Chat button stands on a small rough patch of ochre,** in place of a smooth, rounded one. Option: rounded. Easy to undo.
- **Where:** `src/client/GameDialog.module.css`, `src/client/TraditionsWindow.module.css`, `src/client/MatchRecordWindow.tsx`, `src/client/MatchMenuItems.tsx`, `src/client/LeaveMatchQuestion.tsx`, `src/client/GameChat.module.css`.

## Q210. The look of the rules page (phase 18, item 17.1)

- **From:** the builder of item 17.1 (2026-12-30).
- **Questions and solutions:**
  1. **The cards stand on the light hide of Discoveries; the icons, the hexes and the figures stand on a paler one** (corrected in item 17.2: the cards were on the paler hide first). The note says that the cards are "the same light hide as in point 9", and its text wins over the approved picture, which shows them
     paler. The text does not name the icons, the figures and the hexes. The approved picture shows the icons on pale hide, so they keep it, and the other two follow them. On the cards the icons and the smaller texts are darker, so that they can be read on the darker hide. Option: the hide of Discoveries for all of them. Easy to undo.
  2. **The buttons and the search field have straighter sides than in the approved picture,** where they are almost round: they use the edge of the site's buttons, in pale colours. A chosen button is dark hide, as in the picture. Option: rounder ones, with a new edge. Easy to undo.
  3. **Names of techs and lands are painted; the kind of forage on a hex, such as "Skill", is bold in the plain font,** because it is small. Option: painted too. Easy to undo.
  4. **The pictures of the techs have uneven edges,** as in Discoveries; in the approved picture of the rules page their edges are nearly straight. Option: straight edges. Easy to undo.
  5. **The message for a small screen and the maintenance message on the rules page look like those of the other pages:** the cave wall with a panel of dark smoked hide, and the tent on the first. No approved picture shows them. Option: plain text on pale hide. Easy to undo.
  6. **The colours of players 2, 3 and 4 in the figure of the start hexes are lighter,** so that the numbers on them are easier to read; the attacker in the figure of an escape has the same blue. Option: the darker colours of before. Easy to undo.
  7. **The page's pictures lie beside it, and its fonts stay inside it,** the painted one too (17 KB in the page), as the other fonts already did. On the site the page uses the same picture files as the game. The bold Alegreya SC, which nothing on the page used, is gone from it. Option: the font beside it too. Easy to undo.
  8. **A test finds a painted text on the page with a character that the painted font does not draw,** as on the site (Q186.2). Option: only by eye. Easy to undo.
  9. **The buttons "All ages" and "Age 0" to "Age 6" above the cards are in the plain font,** as in the approved picture, although UI2.1 paints the words on buttons. UI2.1 names them as an exception since the review (R1). Option: painted. Easy to undo.
  10. **The check that text can be read covers the pale hide too** (`e2e/expectReadableOnPanels.ts`). Option: only by eye. Easy to undo.
- **Where:** `tools/rulebook/`, `art/boxes/light_hide.mjs`, `art/boxes/pale_hide.mjs`, `art/button-panels/edge.mjs`, `public/hide-panels/`, `public/button-panels/pale-edge.webp`, `e2e/rulesPage.spec.ts`, `e2e/expectReadableOnPanels.ts`.

## Q211. The rules page's pictures, and its update on claude.ai (phase 18, item 17.2)

- **From:** the builder of item 17.2 (2026-12-30).
- **Questions and solutions:**
  1. **The 4 pictures of the rules page are taken from the game itself,** with made-up matches: an island with all 84 hexes discovered and no events, and small islands with a painted name below each for the lands, the units and the settlements. Option: a drawing made only for the page. Easy to undo.
  2. **The picture of the units shows three tribe colours, one for each kind of unit,** each standing and tapped. The old one also showed the Warrior in all four colours. The text below it now describes the painted units. Option: a row with all four colours. Easy to undo.
  3. **The scripts that drew the old 3D pictures (`art/blender/`) are deleted,** since nothing is made with them any more. The new pictures are made with `npx playwright test -c rules-pictures.config.ts`; no check runs it. Option: keep them; they stay in git's history. Easy to undo.
  4. **The browser test of the rules page is four tests in place of one,** so that each keeps the normal limit of 30 seconds; item 17.1 had raised the limit of one to 120. They check the same things. Option: one test with a longer limit. Easy to undo.
- **Where:** `docs/design/map/`, `e2e/rules-pictures/`, `rules-pictures.config.ts`, `tools/rulebook/buildRulebookPage.ts`, `docs/rulebook/published.json`, `e2e/rulesPage.spec.ts`, `e2e/expectAccessible.ts`, `e2e/checkScreen.ts`.

## Q212. The end of the sea, the rows at 1280x720 and the selected tile's outline (phase 18, findings F1 to F3, R7)

- **From:** the fixer of the review's findings (2026-12-30).
- **Questions and solutions:**
  1. **Where the sea reaches the end of the fog, the water fades out unevenly into the cave wall** (F1). It ended in a hard black line. No approved picture shows this place. Options: more fog around that water, but then the fog no longer has the same shape and size in every match (UI2.2); or a
     sharp edge of water without the black. Easy to undo.
  2. **At 1280x720 the buttons of the bottom bar and "Close" and "Clear" in Find have narrower sides, and the words of the last two are one step smaller** (F2, F3), so that every row still fits when a computer draws the text a little wider. Option: a third line in the bottom bar and a
     heading of two lines in Find, which take room from the map and the list. Easy to undo.
  3. **The pale outline of the large picture of the selected tile is rough,** like the outline of the tile on the map (R7). Option: the clean line. Easy to undo.
- **Where:** `src/client/map/SeaEnd.tsx`, `src/client/map/outermostSeaOf.ts`, `src/client/map/FOG_SHADER.ts`, `src/client/map/paintings/PaintedTileBase.tsx`, `src/client/GameScreen.module.css`, `src/client/FindPanel.module.css`, `src/client/SelectedHexPicture.tsx`.

## Q213. Settled while phase 19 was planned

- **From:** the planner of phase 19 (2026-12-30), from the owner's note `2026.12.30 - ready.txt`, its approved sketches and the spec.
- **Questions and solutions.** Easy to undo unless it says otherwise:
  1. **Matches from before the deploy** (AR-09). The order of the tribe (point 6) is new in the saved state, so `SAVE_SCHEMA_VERSION` goes from 9 to 10. A migration from 9 to 10 gives every tribe its starting
     order: units first, then settlements. Discover actions in an older log name 2 discoveries: the log must still load, but such a match can no longer be replayed, as in Q180.1. Option: no migration, which closes every running
     match and saved game for good, as phase 16 did; allowed until version 1 is public, but the owner chose in phase 17 to let them go on. **Hard to undo:** the version before this phase closes a match saved as version 10.
  2. **The verb.** "Discover a discovery" reads badly. The note says "learns", so a discovery is learned; the action, its button and the scenarios' `discover` and `discovered` stay.
  3. **"No discovery is ever learned for free"** against D7.26 (Gathering). Gathering gives the effect of a bonus another player has, not the discovery itself, and it had to be learned first. It stays. Nothing else in the spec
     teaches a discovery without the action. D7.27 draws a card, which teaches nothing.
  4. **How far the word goes.** The note names screens, rules page, rulebook, spec and cards. The scenarios are the owner's view of the product, so they and their fields change too. Names in the code, `public/tech-pictures/` and the
     budget ids `tech-picture-small` and `tech-picture-large` are seen by no player and stay (WF-07).
  5. **Scenarios.** Three say the opposite of point 1 and leave the required list; others change their names with point 2. The spec and scenarios are written by item 1 on the phase's branch, as in phases 17 and 18, and not on master
     now: the rulebook page and the live rules page are made from the spec, and would show rules that the live game does not have.
  6. **Which reason a grey button gives.** One short sentence, the first that holds: not your turn, a scouting or choice to finish first, the unit is new, tapped or has moved, locked, a limit reached, no tile or target, the price. For the
     price it names what is missing. Option: all reasons.
  7. **"All of a unit's options".** The actions its kind can take at some time in the game (U1), locked ones included. Actions a kind never takes are not there. The spec's lines that hide a button until it can be used go (UI2.2, UI2.6 part 7).
  8. **"Every other button in a match".** Every button that takes an action of the game, the close vote included (SV1.4). The daily limit (RM7) is not a rule of the game and is not in the view, so its message stays.
  9. **The map's buttons.** Only the Scout button scouts, since the click pays at once and cannot be taken back. Double clicks and held keys are ignored as for moving (Q182.1), above all because the next unit is selected right after a Forage.
     The buttons hide during any other choice of a tile, and where labels show no word. The mark of point 7 and the Hunt button have nearly the same place; they never meet, since nobody hunts on an Inhospitable tile.
  10. **Where the order is kept.** On the server, in the tribe: it must survive a refresh and a saved game, and a registered user plays from any browser (AC1.1). It changes with the action that adds or loses a piece, so that costs no extra row; the
     player's own change is one accepted action and one row. It is in the action log, so replays stay exact, and it raises only that player's state version (MP-04). Option: the browser's storage, which costs nothing but is lost on another computer.
  11. **"Can do nothing more".** The view says for each unit whether an action it takes itself is legal now: move, scout, forage, hunt, attack, create, train, build, domesticate, exhaust, recover, trade, or an ability that taps or moves it.
     The next unit is the next in line that can do something, so untapped units that cannot act are passed over.
  12. **The selection made by the game and the chat.** UI2.10 lets a selected tile's panel take the chat's place. For a selection the player did not make, an open chat stays, and the keyboard focus never moves out of a text field or an open window.
  13. **The board's own lists** of units and settlements (UI2.6 part 5) are the same for every tribe, and another tribe's order is hidden, so they get no numbers.
  14. **"Move (free)"** shows only for the free move of Easy going (E1.5). The note says that only events colour the label. The last step of a scouting costs nothing for any tile (U6.3), so nothing is better there.
  15. **"+1" and limits.** It follows E1.6 alone. The boards' numbers ignore the Food and resource limits too (UI2.2).
  16. **When the forecast is made.** At any time, for every tribe, from what it has now. Outside the tribe's own turn the past-tense effects (T4.1) of its last turn are over and do not count; its city does. It uses only open information (V1.1). A tribe that has left,
     and a finished match, have none.
  17. **What the stripes show when Health reaches 0.** The approved picture shows all Health striped with "-8", although the sum was 9. Health then becomes 6 (TB3.3) and later steps take from that; a unit lost before the feeding is not fed (T5.11). The stripes show the present
     Health as lost, and the engine follows the steps of T5 to know whether 0 is reached. The button's total counts all units, as the note says. Gains after the upkeep are not taken off.
  18. **The map's limit** holds for the opening view and after a change of the window's size too, or the map could stand where it cannot be dragged. The fog is the same large hexagon in every match (`FOG_HEXES`), so the limit gives nothing away.
- **Where:** `docs/plan/phase-19-discoveries-map-buttons-and-upkeep.md`, D18; the spec and the code in phase 19. Readiness is phase 20 from now on.

## Q214. Settled by the starter of phase 19

- **From:** the starter of phase 19 (2026-12-30), who compared the phase file with the owner's note, the approved sketches, the spec and the code.
- **Questions and solutions.** All easy to undo.
  1. **How the Discover message names one discovery.** Stored action logs are read with the same schema as new messages (`GAME_ACTION_SCHEMA`), and old logs hold lists of 2. The message keeps its list `techs`; the engine refuses every list
     that does not name exactly 1, with `invalid_choice`. So old logs load as they are, and the scenario "two at once are refused" can be played. `PROTOCOL_VERSION` still goes to 17, because an old page would send 2. Option: one name in place of
     the list, with a second schema for old logs.
  2. **The start of a turn.** The note selects "the untapped unit with the lowest number", and passes over units that can do nothing. At the start the first untapped unit that can do something is selected; when none can, the first untapped one;
     when all are tapped, none. Option: always the first untapped one, from which the selection would jump on at once.
  3. **Opening the page again in the middle of the own turn** selects a unit in the same way, since the selection is not kept anywhere. Option: nothing selected.
  4. **When the selection stays.** After every action that leaves the selected unit able to act, also one that is not the unit's (learning, taking a card). A selected settlement or other tile stays selected too. Ending the turn clears it. When the
     selected unit is lost, the next in line follows, as when it is tapped. Option: only after the unit's own actions.
  5. **Forage on the map when there is something to choose.** Today the choices are fields in the tile's panel, filled in before the click. The Forage button on the map opens a small window with the same fields, "Forage" and "Cancel", and nothing is
     done before "Forage". It opens for a Plenty tile that needs a choice, and when the resources foraging gives do not all fit. Option: forage at once with what the panel's fields say, which the player may not see while the chat is open.
  6. **Which grey buttons a unit has.** One button for each kind of action. "Rebuild" stands there once for each lost level, and once in grey when none is lost. The two buttons for attacking a settlement (take, destroy) show only beside an enemy
     settlement, as variants of Attack. The tribe's Exhaust and Recover stay with every unit. Scout stands in the bottom bar while a unit of the player is selected. After the match, and for a player who left, the buttons are gone, as today.
     Option: every variant in grey, up to 5 buttons more on every unit.
  7. **The close vote's reason.** The room's view does not say that the player has already called a vote in this round (SV1.4). It gets one field for it, seen only by that player.
  8. **10 % and the corners of the map.** By calculation, 10 % outside is not enough to show a tile at a corner of the fog whole: that takes 13 to 15 %. The note asks for "about 10%" and for every tile at the edge to be reachable. The limit is 10 %, and
     only towards the corners as much more as the outermost tile needs. The same holds when the map is zoomed out so far that more than 10 % shows by itself. Option: a strict 10 %, with a corner tile partly under a panel.
  9. **Names of files and budgets.** The scenario files `techs.yaml` and `settlement-techs.yaml` become `discovery-effects.yaml` and `settlement-discoveries.yaml`, and the two budgets keep their ids but get names without "tech", since the owner sees them in
     the harness report. The keys `techs:` in `data/cards.yaml` change with the spec. Renamed scenarios keep the phase they had in `harness/required.yaml` (TE-04).
  10. **The rulebook page is published once for items 1 and 3.** Its own texts (`tools/rulebook/`) change together with the spec in item 1.1. Item 3 then changes nothing on it.
- **Where:** `docs/plan/phase-19-discoveries-map-buttons-and-upkeep.md`, Progress; the spec in item 1.1, the code in the items named there.

## Q215. Settled while the spec of phase 19 was written (item 1.1)

- **From:** the builder of item 1.1 (2026-12-30).
- **Questions and solutions.** All easy to undo.
  1. **Greyed out buttons are a rule of their own, UI2.12,** with the order of the reasons (Q213.6), because they hold for the whole match. UI2.2, UI2.5 and UI2.6 point to it. Option: repeat it in each of those rules.
  2. **"Give up" on the board stays hidden until the resources are full.** It is a choice that goes with another button, not an action, so it is not greyed out. Option: always there, in grey.
  3. **A conquered settlement goes to the end of its new tribe's list,** like a new one (UI2.7). Option: none in the note.
- **Where:** `harness/spec/screens.md`, UI2.6, UI2.7 and UI2.12.

## Q216. Settled while the scenarios of phase 19 were written (item 1.2)

- **From:** the builder of item 1.2 (2026-12-30).
- **Questions and solutions.** All easy to undo.
  1. **The Food bar when a city brings in Food.** The note says that this Food "is counted first", and also that the stripes show "what the upkeep cost takes, up to all the Food the player has". The city's Food pays first, so the stripes show only what is gone of the Food the
     tribe has now. UI2.6 says so. Option: the whole price, at most all the Food, which would show Food as lost that is still there afterwards.
  2. **An action with several possible tiles or targets** gives the reason of the one that comes nearest to being possible, in the order of UI2.12. Option: the first target, or "no tile" whenever one tile is not possible.
  3. **"With what is missing"** (UI2.12) names each part of the price the player has too little of, with the amount they must have: "Needs 4 Influence". Health is 1 more than the price, since 1 must be left (A1.7). Food is named when Health cannot pay for what is missing
     (A1.6). Option: only the difference.
  4. **Another player's choice in the player's own turn** (an escape, C3) gives "a choice must be finished first", although the engine answers `not_your_turn`. It is the player's turn, so the other sentence would be untrue. Option: "not your turn".
  5. **An order that is refused** (UI2.7), with a piece missing, named twice or not the player's own, always gets `invalid_choice`. Option: a code for each case.
- **Where:** `harness/HARNESS.md`, UI2.6, `unavailable-actions.yaml`, `end-of-turn-forecast.yaml`, `tribe-order.yaml`.

## Q217. How the bots play with one discovery for each Idea (phase 19, item 2.1)

- **From:** the builder of item 2.1 (2026-12-30).
- **Questions and solutions.** Bots play only in tests. All easy to undo.
  1. **Matches between bots took too long.** One Idea now teaches half as much, and 2 bots needed up to 531 rounds. The limit of 400 stays. The bots now learn on the card with the fewest discoveries left, gain Ideas on Experimenting hexes when they hold enough
     Production, give up what they need least for the Idea of a summer morning (before, at random, also the Idea itself), and look for undiscovered land when what they need is not on the map. Option: a higher limit, which is the owner's choice.
  2. **A tribe's last unit** cannot be lost (TB3.3), so its bot works for Production before Food, and pays for it down to 1 Health. Before, such a tribe foraged Food for hundreds of rounds. Option: feed it first, as before.
  3. **Two seeds in the simulator's own tests** are others, as in Q180.3: the old ones no longer reach a choice that runs out of time and an escape. What the tests expect is unchanged.
- **Where:** `src/bots/`, `tools/simulator/simulateMatch.test.ts`.

## Q218. Choosing the one discovery in the Discoveries window (phase 19, item 2.2)

- **From:** the builder of item 2.2 (2026-12-30).
- **Questions and solutions.** All easy to undo.
  1. **One choice over all cards held.** A round mark stands beside every discovery that can be learned, in place of a tick box. Choosing another one, also on another card, moves the choice, and only the button of that card can be used. Option: a
     Learn button beside every discovery, which UI2.1 does not say.
  2. **The button says "Discover"**, without a number, since it is always 1. The card's number is in its name for screen readers. While the server answers, the message is "Learning the discovery.". Option: the discovery's name on the button.
- **Where:** `src/client/OwnCards.tsx`, `OwnCardTech.tsx`, `DiscoverButton.tsx`.

## Q219. "Learned" in place of "discovered" on the cards (phase 19, item 3.1)

- **From:** the builder of item 3.1 (2026-12-30).
- **Question.** The screens marked a discovery on a held card "Discovered" or "Not discovered". Q213.2 says that a discovery is learned, and only names the action, its button and the scenarios' words as unchanged.
- **Solution.** The marks and the messages say "learned"; the button stays "Discover", and tiles are still "discovered". Easy to undo. Option: keep "Discovered" on the cards.
- **Where:** `src/client/OwnCardTech.tsx`, `heldTechText.ts`, `REASON_TEXTS.ts`.

## Q220. The words of the renamed scenarios (phase 19, item 3.2)

- **From:** the builder of item 3.2 (2026-12-30).
- **Question.** With "tech" replaced word for word, names read "A discovered discovery is in effect at once" and "discovers 1 discovery".
- **Solution.** About a discovery the names say "learn" and "learned", as the spec does (D5). The action `discover` and the field `discovered` stay (Q213.2). Only the names change, not what a scenario tests. Easy to undo. Option: word for word.
- **Where:** `harness/scenarios/`, `harness/required.yaml`, `harness/HARNESS.md`.

## Q221. The reasons for a unit's actions (phase 19, item 4.1)

- **From:** the builder of item 4.1 (2026-12-30).
- **Questions and solutions.** All easy to undo.
  1. **An enemy that is too strong.** UI2.12 has "there is no tile or target for it", but an enemy stands there. The reason is `strength_too_low`, before the price, as the engine checks it. Option: "no target".
  2. **Upgrade.** Without a settlement on the unit's hex nobody can say which level is meant. It is locked until villages or cities are unlocked; after that the reason is that nothing can be upgraded on this hex (`cannot_build_here`). Option: always the second.
  3. **Rebuild with nothing lost** is locked until any settlement level is unlocked, and then has no target. Option: always "no target".
  4. **Attacking a settlement has a reason of its own**, one for "take" and "destroy" together, since both cost the same. It is in the view only beside another tribe's settlement (UI2.5). Attack without a settlement keeps its own reason.
  5. **Domesticate has one reason**, that of the kind that comes nearest; kinds already domesticated do not count unless both are.
- **Where:** `src/rules/actionChecksOf.ts` and the files it uses, `src/shared/ActionChecks.ts`.

## Q222. The reasons for the tribe's actions and the close vote (phase 19, item 4.2)

- **From:** the builder of item 4.2 (2026-12-30).
- **Questions and solutions.** All easy to undo.
  1. **"Use all boxes again" with no used box** has no target. The engine answers `box_marked`, whose sentence says that a box is used, which would be untrue. Option: the engine's code.
  2. **A box that costs too much** says how much experience it needs ("Needs 5 Experience"), like every other price. Option: only that it cannot be paid.
  3. **An ability that taps a unit** says "tapped" when every unit of its kind is tapped, and "no target" when the tribe has none. An ability that needs a settlement has no target without one, and drawing a card has none when the deck is empty. Option: `invalid_choice`, as the
     engine answers, which tells the player nothing.
  4. **The close vote's field** (Q214.7) is the round in which the player last called a vote, `calledCloseVoteInRound`, seen only by that player. `closeVoteRefusalOf` compares it with the round of the match. Option: the reason itself; the server would then have to send the room's view
     again at every new round.
  5. **The simulator checks the offers of the player whose turn it is after every 4th step**, not after every step, to keep `check-time` low. Option: every step. Replaced by Q245.2.
- **Where:** `src/rules/actionChecksOf.ts` and the files it uses, `src/shared/ActionChecks.ts`, `src/shared/closeVoteRefusalOf.ts`, `tools/simulator/findOfferedActionProblems.ts`; a new scenario in `unavailable-actions.yaml`.

## Q223. The order in the saved state, and matches saved before it (phase 19, item 5.1)

- **From:** the builder of item 5.1 (2026-12-30).
- **Questions and solutions.** The saved format itself is hard to undo after the deploy (Q213.1); the rest is easy.
  1. **How the order is kept.** Every unit and settlement of a tribe has a number (`id`) that it keeps for the whole match, and the tribe has the list of these numbers in its order (`pieceOrder`) and the next free number (`nextPieceId`). A lost piece's number is not
     given to another one, so the screen can follow a unit when it moves (item 11). Option: a place on each piece, which changes for all later pieces when one is added.
  2. **No view shows the numbers or the order yet**, not even the player's own; item 5.2 adds them to `own`.
  3. **How a match says that it cannot be replayed.** The replay export has a new field `isReplayable`. It is true only when the match was saved in the present version from its start. A migrated match has `migratedFrom: 9` in its stored setup, which its replay record keeps too.
     Option: only the version number, which would say 10 for such a match.
  4. **Only version 9 is migrated.** A room saved in any other older version closes, as before. The migration is one write when the room wakes for the first time after the deploy.
- **Where:** `src/rules/withPiecesNumbered.ts`, `withNewUnit.ts`, `withNewSettlement.ts`, `withoutPiece.ts`; `src/server/migrateSavedMatch.ts`, `withPieceOrder.ts`, `exportedReplayOf.ts`; the test `src/server/migratedMatch.test.ts` with two saves made by the code on master.

## Q224. Changing the order of the tribe: messages and time (phase 19, item 5.2)

- **From:** the builder of item 5.2 (2026-12-30).
- **Questions and solutions.** All easy to undo.
  1. **Time that has run out.** UI2.7 lets a player change the order at any time, also in another player's turn; TL3.3 refuses every message after the player's deadline, and after a turn that ran out it does so until that player's next turn. Changing the order is therefore
     never out of time: it uses no clock and decides nothing. UI2.7 now says "or after their own time has run out", with a scenario. Option: refuse it until the player's next turn.
  2. **What the message names.** The new order is the list of the pieces' numbers (`id`, Q223), which only their own player's view holds, in `own.pieces`. An unknown number, one missing or one twice gives `invalid_choice`. Option: name kinds and tiles, which change with every move.
  3. **An order equal to the present one is accepted** like any other and counts as an action; the screen need not send it. Option: refuse it.
  4. **The simulator changes orders in the random matches only** (`reorderShare` 0.03, a quarter of them wrong), with random numbers of its own, so the matches that measure the rounds and the budgets play out as before. Option: in all matches.
- **Where:** `src/rules/changeOrder.ts`, `ownPiecesOf.ts`, `apply.ts`; `src/server/handleActionMessage.ts`; `tools/simulator/reorderStep.ts`; `harness/spec/screens.md` UI2.7; `harness/scenarios/tribe-order.yaml`.

## Q225. What the end of the turn will take (phase 19, item 6.2)

- **From:** the builder of item 6.2 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **Health that comes in before upkeep** (a city on a Health tile, or "When [Leader] was connected to your unit +1 Health") pays first, as Food from a city does (Q216.1). UI2.6 only counted 1 for each thing missing and 2 for each unit on an Inhospitable tile; it now adds "less the
     Health that comes in before upkeep". Option: only the sum of what is lost, which would show more Health as lost than is gone afterwards.
  2. **While a tribe chooses the unit it loses at the end of its turn,** the stripes show what the steps still to come would take, with one unit fewer. Which unit it will be is not known yet, so one that does not stand on an Inhospitable tile is taken as lost, if there is one. UI2.6 says what
     the stripes show then. Option: no stripes until the unit is chosen.
- **Where:** `src/rules/endOfTurnLossOf.ts`, `src/shared/EndOfTurnLoss.ts`; `harness/spec/screens.md` UI2.6; `tools/simulator/findForecastProblems.ts`.

## Q226. The events that matter to a unit after the match (phase 19, item 7)

- **From:** the builder of item 7 (2026-12-31).
- **Question and solution.** Easy to undo. UI2.2 shows the red mark on every Inhospitable tile with units of the player and does not say what happens when the match is over. The mark says what the player loses when they end their turn, which is no longer true then, so after the match
  no mark, "Move (free)" or "+1" is shown, as the stripes of upkeep go too (Q213.16). In another player's turn the marks stay. UI2.2 now says so, with a scenario. Option: keep the red mark on the finished map.
- **Where:** `src/rules/eventHintsOf.ts`; `harness/spec/screens.md` UI2.2; `harness/scenarios/event-hints.yaml`.

## Q227. Greyed out buttons in the tile's panel and the bottom bar (phase 19, item 8.1)

- **From:** the builder of item 8.1 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **While the game asks the player for a choice** (making room, losing a unit, an escape), the bottom bar shows that choice where the units and Scout stand, as before, since there is no room for both. Everything in the tile's panel stays, greyed out, and so does End turn. UI2.7 says so now.
     Option: Scout in grey beside the choice.
  2. **End turn can be used after "Scout" is pressed and before the first tile is uncovered,** because nothing has been paid and the rules allow it. It was hidden then. Option: greyed out, although no rule refuses it.
  3. **"Domesticate" is one grey button** while no tile is in reach. When there is one, a button stands there for each kind that has a tile, as before. Option: always one for animals and one for grains.
  4. **Trade stands with every unit,** as before, like Exhaust and Recover, although only a Human within trade range makes it possible. UI2.5 says so now. Option: only with a Human.
  5. **A trade that takes resources costs Influence for them,** which the view's reason does not know: it is about the trade itself. A trade with too many resources is still answered by the message above the board. Option: a price for every selection of resources in the view.
- **Where:** `src/client/ActionButton.tsx`, `unitTileActionsOf.ts`, `unitIntentsOf.ts`, `ScoutButton.tsx`, `BottomBar.tsx`; `harness/spec/screens.md` UI2.5 and UI2.7.

## Q228. Greyed out buttons on the board, in the windows and in the menu (phase 19, item 8.2)

- **From:** the builders of item 8.2 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **A trade that takes resources costs Influence for them (TR1.5).** The view now gives the reason for each number of resources taken, so the buttons turn grey as soon as the resources ticked cost too much. This replaces Q227.5. UI2.5 says so, with a scenario. Option: a message after the click.
  2. **What was hidden on the player's own board stays there in grey** (UI2.12): turning Influence into craft, the experience boxes, "Use all again" while no box is used, and abilities that are used up or have nothing to work on, also in another player's turn or while a choice waits.
     The choices of what to give up still show only when the player can act. Option: hide what is used up.
  3. **"Master" is one grey button** while there is nothing to master, as with "Domesticate" (Q227.3). UI2.8 says so. Option: no button.
  4. **"Discover" is grey until a discovery is chosen on its card,** with the sentence "Choose a discovery on this card first."; a reason from the rules comes first. UI2.8 says so. Option: a message after the click.
  5. **After the match, and for a player who has left it,** the board and the tile's panel have no action buttons (UI2.5), but the windows Discoveries and Traditions can still be opened, and their buttons stay in grey, as they did before. UI2.8 says so. Option: hide them.
  6. **The view's `boardActions` goes,** because `actionChecks` says the same with the reason. Two scenarios of `board-help.yaml` now check `why_not` in place of `board_actions`, with the same meaning, and the field leaves `HARNESS.md`. The message's shape changes under `PROTOCOL_VERSION` 17, which this phase raised already. Option: keep both.
  7. **Buttons that answer a question stay as they are:** the answers to a close vote and leaving the match are switched off only while the server's answer is awaited.
- **Where:** `src/rules/tradeChecksOf.ts`; `src/client/ActionButton.tsx` and the buttons that use it, `ABILITY_REASON_TEXTS.ts`, `SHORT_REASON_TEXTS.ts`; `harness/spec/screens.md` UI2.5 and UI2.8; `harness/scenarios/unavailable-actions.yaml` and `board-help.yaml`.

## Q229. How the limit of the map is worked out (phase 19, item 9.1)

- **From:** the builder of item 9.1 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **What counts as outside.** The map's jagged edge is taken as the 6 straight sides of a hexagon with the same area as all its tiles. Counted tile by tile, 9 to 11 % of the map area is outside at the sides and at the 4 corners at the top and bottom, and 12 to 15 % at the left and
     right corners. Option: count every tile's own edge, which allows no smooth line to slide along.
  2. **When more than 10 % shows by itself,** the map moves from the middle only as far as is needed to see the outermost tiles whole. When all of them are seen, it stays in the middle. Option: hold it in the middle always, with some tiles under a panel.
  3. **A drag that goes beyond the edge and comes back.** The map moves again when the pointer is back at the place it holds the map by, so that place stays under the pointer. The next drag starts at the edge. Option: the map turns back at once, and the pointer then holds another place.
- **Where:** `src/client/map/limit/`, `src/client/map/useMapCamera.ts`.

## Q230. Bringing a tile at the map's edge into view (phase 19, item 9.2)

- **From:** the builder of item 9.2 (2026-12-31).
- **Questions and solutions.** Easy to undo.
  1. **The limit and the card with the scouting steps.** The card lies over the top of the map area. A tile at the top edge can be brought to about 10 % of the height below the top, and the card covers about 17 %. The spec says that the limit holds every time the game moves the map, so the limit goes first:
     at the opening zoom the card can cover about half of such a tile. The player can move the map sideways or zoom in. Option: let the map go further down by the height of the card while it is there; it would then slide back when the card goes.
- **Where:** `src/client/map/cameraShowing.ts`, `src/client/map/useMapCamera.ts`.

## Q231. A drag against a slanting part of the map's edge (phase 19, before item 16)

- **From:** the builders of items 9.1 and 9.2, settled 2026-12-31.
- **Question.** UI2.2 says that dragging further does nothing. A drag straight to the side against a slanting part of the edge still moved the map up or down along it, up to about 100 px a drag, because the map went to the nearest allowed place.
- **Solution.** The spec stands and the code changes. A drag or an arrow key moves the map only the way it goes: straight to the side, it stops at the edge. A drag at an angle still moves the map along the edge, or it would get stuck there; UI2.2 now says so.
  Options: let the map slide on, and say so in the spec; or stop every drag dead at the edge. Easy to undo.
- **Where:** `src/client/map/limit/panToTheEdge.ts`, `src/client/map/useMapCamera.ts`; `harness/spec/screens.md` UI2.2.

## Q232. The check within its time again (phase 19, before item 14.2)

- **From:** the fixer of `check-time` (2026-12-31). The check took 5.13 of its 5 minutes on a quiet computer. It now takes 4.0 to 4.1. No match, seed, scenario, invariant or limit changed.
- **Questions and solutions:**
  1. **The rules engine does less for the same answers.** What the cards of a tribe do is read ahead at the start, for each discovery and number of masterings, instead of every time (`techReadingsOf.ts`). While it is not a player's turn, the reasons why their units cannot act are no longer all worked out and then replaced by "not your turn".
     The 34 simulated matches give exactly the same results as before, and 6,466 views from 10 of them are the same to the letter. The server needs about half the time for an action. Option: the engine as it was, and a check over its time. Easy to undo.
  2. **The simulator compares views with a comparison of its own** (`isSameData.ts`), twice as fast as the one of Node on a late view, and tested to give the same answers. It checks the same after every step. Option: Node's own. Easy to undo.
  3. **ESLint runs as two steps side by side:** the source, and everything else (`lint:source`, `lint:others`). Together they look at the same 3,525 files, once each, with the same rules. Option: one step, which ended after the harness. Easy to undo.
  4. **The site scenarios use 4 local servers instead of 5** on 8 threads (still 2 on GitHub), and the simulator starts with its longest matches. More at once only made everything slower. Easy to undo.
- **Tried and left out:** playing each long match in two halves side by side (no faster, as the processor is already full), and running ESLint with its own workers (each reads all types again).
- **Where:** `src/rules/`, `tools/simulator/`, `tools/harness/SITE_SCENARIO_SERVERS.ts`, `package.json`.

## Q233. The texts of the Events window (phase 19, item 14.2)

- **From:** the builder of item 14.2 (2026-12-31).
- **Questions and solutions.** Easy to undo.
  1. **One source for the texts.** The tile's panel (UI2.5) now says what its event does in the words of the Events window, after the event's name. They are longer than the ones it had. Option: the short texts stay in the panel, as a second source.
  2. **Icons.** The approved picture has icons only for Food, Health, Opportunity and Culture. UI2.9 wants one before every stat the game screen names, so Birth, Experimenting, Production, Influence, Strength, Action and Waterbody have theirs too: the spec wins. Option: an exception in UI2.9.
- **Where:** `src/client/EVENT_SPOT_TEXTS.ts`, `EventColumn.tsx`, `EventsWindow.tsx`, `SelectedHexPanel.tsx`.

## Q234. What the entries of "Your tribe" show (phase 19, item 10.1)

- **From:** the builder of item 10.1 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **The number of a tapped unit** is at 80 % and not at 60 % as in the approved sketch: at 60 % its contrast is 3.2, below the 4.5 every text on the screen must have. Option: 60 %, with an exception for this text.
  2. **One icon for all settlement levels.** The game has no icon of its own for a village or a city, so in the step with icons all three show the settlement's icon. The full text on pointing, and the name for screen readers, tell them apart. That step comes only with very many settlements. Option: two new icons.
  3. **", new" stays** behind the name of a new unit, as today, until the step with icons. The note and UI2.7 say only what happens to ", tapped". Option: leave it out with the tile.
  4. **The full text on pointing** comes only when the entry shows less than that: when it is tapped or the list has gone a step further. Otherwise it would repeat the same words. It also comes when the keyboard reaches the entry. Option: always.
- **Where:** `src/client/TribeList.tsx`, `TribeEntryButton.tsx`, `TribeList.module.css`, `useShownInEntries.ts`.

## Q235. Changing the order of "Your tribe" (phase 19, item 10.2)

- **From:** the builder of item 10.2 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **The keys.** UI2.7 says "with the keyboard" and names no keys. Shift with the left or right arrow key moves the entry that has the focus one place; the arrow keys alone move the map, and Alt with them goes back a page in the browser. The order is sent once, when Shift is let go or the focus leaves the entry, so a long way costs one action and one row, not one per step. The entry's tooltip names the keys when the keyboard reaches it, and screen readers hear each new place ("Human is now 2 of 7."). Option: Space to pick up and put down, which would take the place of selecting with Space.
  2. **The mark while the server has not answered** (FE-04) is a dashed line around the moved entry, beside the usual message "Changing the order.". The new order stays until the view that holds it arrives, because the server's answer comes just before that view and the list would jump back for a moment. Option: only the message.
  3. **A second change made before the answer** waits and is sent after it; sent at once, the server would refuse it as `stale_state`. Option: no change is possible while one waits. Q245.3 widens this to every action.
  4. **Escape during a drag** puts the entry back, and nothing is sent. Option: a drag can only be let go.
  5. **The others slide aside** in 0.14 seconds; with `prefers-reduced-motion` they are in their new places at once, and the dragged entry still follows the mouse. Option: no sliding for anyone.
- **Where:** `src/client/useTribeReordering.ts`, `useHeldEntry.ts`, `useMovedEntry.ts`, `useMovedAside.ts`, `reorderingHandlersOf.ts`, `GameStore.ts` (`acceptedOrder`).

## Q236. Where the selection goes (phase 19, item 11.1)

- **From:** the builder of item 11.1 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **Nobody left to act.** UI2.7 says that nothing new is selected. A tapped unit then stays selected; when the selected unit is lost, nothing is. Option: the lost unit's tile stays selected.
  2. **A unit and a settlement on one tile.** The selection is of the tile, whose panel holds the unit's actions, so it follows the unit, also when the settlement was clicked in the list. Option: tell the two apart.
  3. **Double clicks and held keys.** The panel used to close after each action. Now it stays or shows the next unit, so a double click on "Forage the land" would have foraged with two units. The second click of a double click takes no action in the panel, and a key held down presses no action button again. On the map the second click no longer selects or takes the selection away, so a double click on a tile to move to leaves the unit selected. Option: only the buttons on the map (Q213.9).
  4. **Choices made in the panel** (what to give up, Plenty's choice, resources of a trade) go back to their start after an accepted action, as they did when the panel closed. After a refused action they stay. Option: they stay until changed.
- **Where:** `src/client/tileSelectionAfter.ts`, `nextUnitInLine.ts`, `useSelectedHex.ts`, `hexClicksOf.ts`, `UnitActions.tsx`, `ActionButton.tsx`, `useStateUntilNextVersion.ts`.

## Q237. How a turn begins with a unit (phase 19, item 11.2)

- **From:** the builder of item 11.2 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **Find.** UI2.10 said that a match opens with Find, and UI2.7 that a turn begins with a selected unit. The unit's panel takes the place of Find, also of a Find opened over a tile, as a click in the list does; only an open chat stays. So the first player of a match sees the panel at once. "Find" brings it back. Option: an open Find stays too.
  2. **A choice in the morning.** While the game asks for it, nothing is selected; the first unit is selected after it. What the player selects themselves meanwhile stays. Option: the first unit all the same.
  3. **What was selected before the turn.** A tile the player looked at during another player's turn gives way to the first unit. Option: it stays.
  4. **The keyboard.** When the game selects a unit, the keyboard focus stays where it is, on a button too. Only when it was on something that is gone, and no window is open, does it go to the first glowing tile. Option: always the first glowing tile, as after a selection by the player.
- **Where:** `src/client/tileSelectionAfter.ts`, `firstUnitOfTurn.ts`, `useSelectedHex.ts`, `useListedTile.ts`, `usePlaceUnderTribes.ts`, `shouldFocusTiles.ts`; UI2.7 and UI2.10 in `harness/spec/screens.md`.

## Q238. Forage and Hunt on the map (phase 19, item 12.1)

- **From:** the builder of item 12.1 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **When the window opens.** The page cannot work out by itself whether the resources fit (FE-02), so the view names the tiles where foraging could give more than fits (`own.overflowingForages`). On a Plenty tile it looks at every choice, so there the window may offer to give something up that a choice of Food does not need. A second Idea is no question, since no room can be made for it (TB1.3). Option: the window opens whenever the pool is full.
  2. **The price for missing Food** (UI2.11) stands on a small dark tag just above "Forage", since "-3 Food -2 Health" beside the word would cover the Move label of the next tile. It covers the lower edge of the tile above. Option: icons with numbers only, on the button.
  3. **Small zooms.** The approved picture is for the default zoom at 1920x1080. Where hexes are smaller, down to the zoom at which labels lose their words, the text of the two buttons shrinks from 13 to 10 px and their sides get narrower, or they would cover the Move labels at the left and right. They stay at least 24 px high. Option: hide them at such zooms, which at 1280x720 would hide them in the opening view.
  4. **While an answer is awaited** for a move, a forage or a hunt, the two buttons are gone, as the Move labels are; they come back when the action is refused. Option: they stay, and a second click would be refused.
  5. **The window's buttons.** "Cancel" stands at the top right, where other windows have "Close". The window closes by itself when the unit can no longer forage. Option: "Cancel" beside "Forage", with "Close" as well.
  6. **A sentence of the scouting steps** said "so click “Stay here”.". It now says "so let it stay where it is.", since the label is only "Stay". The check of the painted font's letters also took this sentence for the text of a button and refused its quotation marks. Option: "so click “Stay”.", with that check made more exact.
- **Where:** `src/rules/overflowingForagesOf.ts`; `src/client/useUnitMapActions.ts`, `unitMapButtonsOf.ts`, `UnitMapButtons.tsx`, `unitButtonStyle.ts`, `ForageWindow.tsx`.

## Q239. Scout on the map (phase 19, item 12.2)

- **From:** the builder of item 12.2 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **The price for missing Food** (UI2.11) stands on the same small dark tag as at "Forage", above each "Scout". On the tiles at the left of the unit it reaches to the left, or it would lie under "Forage" at small zooms. Option: only one tag for all the Scout buttons.
  2. **Names for screen readers** give the direction from the unit: "Scout, north-east of Human in Meadows". The undiscovered tiles have no name of their own that tells them apart. Option: none.
  3. **While the scouting waits for its answer,** the "Move" labels are gone too, and not only the three buttons, since a scouting that has begun is finished before anything else. They come back when it is refused. Option: they stay, and a click on one is refused.
- **Where:** `src/client/unitMapButtonsOf.ts`, `UnitMapButtons.tsx`, `unitButtonStyle.ts`, `useUnitMapActions.ts`, `useGameChoices.ts`.

## Q240. The red mark on Inhospitable tiles (phase 19, item 13.1)

- **From:** the builder of item 13.1 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **Small zooms.** The mark is 27 px at the approved zoom and grows and shrinks with the map, but never below 24 px, so it can always be pointed at. It shows at every zoom, since UI2.2 names no exception for it. Option: hide it where labels have no words.
  2. **Where the explanation opens.** At the right of the mark as in the picture, and at the left when the mark is in the right half of the map; downwards in the upper half and upwards in the lower half. So it stays in view and moves along with the map. Option: always at the right.
  3. **A click on the mark** only shows the explanation. The rest of the tile is clicked as before. Option: it selects the unit too.
  4. **The last step of a scouting** from such a tile: at small zooms the label "Stay" lies over the left edge of the mark. Option: move the mark off its corner.
- **Where:** `src/client/InhospitableMarks.tsx`, `InhospitableMark.tsx`, `EventExplanation.tsx`, `warningMarkStyle.ts`, `explanationSideOf.ts`; `public/map/warning.svg`.

## Q241. "Move (free)", "Forage +1" and "Hunt +1" on the map (phase 19, item 13.2)

- **From:** the builder of item 13.2 (2026-12-31).
- **Questions and solutions.** All easy to undo.
  1. **No room for the longer words.** Under a hex radius of 74 px, as in the opening view at 1280x720, "Forage +1" and "Hunt +1" do not fit side by side between the "Move (free)" labels. There "Hunt +1" stands under "Forage +1", over the unit's picture. Option: smaller words side by side, which would be under 10 px.
  2. **A red mark at the left.** When the tile at the left has the red mark, the two buttons stand under each other at every zoom, or "Forage +1" would cover the mark. Option: cover a part of it.
  3. **"Forage +1" stands 40 px left of the tile's middle** at the approved zoom, not 55 px as in the sketch, since it would cover "Move (free)" on the tile at the left, which the sketch did not have. "Hunt +1" is where the sketch has it. Option: 55 px whenever that tile has no label.
  4. **Where the explanation opens.** Above or below its label, to the side where there is room, so that the label stays readable. Option: beside it, as at the red mark.
  5. **What "+1" says.** "Foraging here gives 1 Food more", with the tile's own forage type; where the player chooses, "Foraging here also gives 1 Food, Health, Opportunity or Culture, as you choose"; and "Hunting here gives 1 Food more". The sketch names no words. Option: none.
  6. **Far zoomed out,** where labels have no words, a free move has a mark in the event's colour. Its name and its explanation still say that it is free. Option: the gold mark.
- **Where:** `src/client/MapLabel.tsx`, `moveChoiceOf.ts`, `plentyHintOf.ts`, `unitButtonLayoutOf.ts`, `unitButtonStyle.ts`, `TileButtons.module.css`; `art/map/pieces/label.mjs`.

## Q242. The upkeep button and the stripes (phase 19, item 15.1)

- **From:** the builder of item 15.1 (2027-01-01).
- **Questions and solutions.** All easy to undo.
  1. **The longest total at 1280x720.** The board is too narrow there for Food, Culture and Opportunity on 2 lines beside "Upkeep (level 15)" in the approved letter sizes, so they stand on 3 lines. This happens only from level 14 on; at 1920x1080 and above it is 2 lines, as in the approved picture. Option: smaller letters.
  2. **The warning on another tribe's board.** "You will lose a unit" would be about the wrong tribe there, so it says "Will lose a unit". UI2.6 now says so. Option: with the player's name, for which there is no room at 1280x720.
  3. **Words for screen readers.** After the amount they hear "4 would be lost if the turn ended now" in place of "−4". Option: only the number.
- **Where:** `src/client/UpkeepButton.tsx`, `upkeepTotalText.ts`, `trackMetersOf.ts`, `MeterAmounts.tsx`, `MeterBar.tsx`, `TrackMeters.module.css`; UI2.6 in `harness/spec/screens.md`.

## Q243. The Upkeep window (phase 19, item 15.2)

- **From:** the builder of item 15.2 (2027-01-01).
- **Questions and solutions.** All easy to undo.
  1. **A level that has reached a limit.** The tables can add up to more than 16 or less than -5, and then do not match the level shown. The small line under the trail then also says "Everything below adds up to 21, but the level stays between -5 and 16." UI2.6 says so now. Option: say nothing.
  2. **Icons before every stat,** the window's title included, because UI2.9 asks for them everywhere; the approved picture has them only in the sum and the trail (as in Q233.2). Option: icons only where the picture has them.
  3. **The words about another tribe:** "It pays now:", "Bob's tribe" on the trail and the column "Tribe" in place of "You". Option: the player's name everywhere, which can be too long for the one line of the sum and for the column.
  4. **At 1280x720 the parts of the window stand a little closer together,** so that all of it shows without scrolling. Option: the approved distances, with scrolling.
- **Where:** `src/client/UpkeepWindow.tsx`, `UpkeepSumLine.tsx`, `UpkeepTrail.tsx`, `UpkeepTable.tsx`, `UPKEEP_ROW_TEXTS.ts`, `upkeepTextsFor.ts`, `GameDialog.tsx`; UI2.6 in `harness/spec/screens.md`.

## Q244. The browser tests on GitHub (phase 19, findings F1 to F5)

- **From:** the fixer of F1 and F2 (2027-01-01).
- **Questions and solutions.** All easy to undo.
  1. **Labels that touched on Linux only.** Chrome on Linux rounds the width of every letter to whole pixels, so "Forage" was 3 px wider there than on Windows and lay up to 0.2 px over the next label. The labels on the map now ask for exact letter widths (`text-rendering: geometricPrecision`), since they grow and shrink with the zoom. Nothing changes on Windows. Option: smaller words or other places for the two buttons.
  2. **A third part for the browser tests.** The second part at 1920x1080 ran past its limit of 20 minutes 3 times in a row, with every test that ran passing: the phase has more tests, and GitHub's computers were up to 1.9 times as slow as the day before. Every size now runs in 3 jobs in place of 2. The tests and the limit stay the same; each extra job costs about 2 minutes to set up. Option: a limit of 30 minutes.
- **Where:** `src/client/TileButtons.module.css`; `.github/workflows/check.yml`.

## Q245. Settled after the review of phase 19 (findings R1, R2 and R5)

- **From:** the fixer of R1 to R5 (2027-01-01).
- **Questions and solutions.** All easy to undo.
  1. **Why an enemy beside the unit cannot be attacked.** UI2.12 knew only "no tile or target", so the button said that no enemy was there. It now gives `cannot_enter` when the enemy's tile cannot be entered (C2.1) and `invalid_choice` when the enemy is in a settlement, whose own buttons stand beside it (UI2.5), next to
     `strength_too_low` (Q221.1). With several enemies, the one that comes nearest to being possible counts: too strong, then the tile, then the settlement. Beside an empty settlement there is still no enemy unit. The buttons for the settlement also say when its tile cannot be entered. Both codes were reasons
     already, so the message keeps its shape. UI2.12 says so, with 6 scenarios. Option: one sentence that is always true.
  2. **The check of what a view offers** runs after every step that changes the match, for every player, and no longer after every 4th step for one player (Q222.5). A step that changes nothing would only repeat the check. The simulator alone takes 71 seconds in place of 56, and the check 4.38 of its 5 minutes, in place of 4.09 to 4.21. Option: the sample, named in the invariant.
  3. **A change of order made while any action waits** is sent after the view that answers it. Before, it waited only for another change of order (Q235.3), and one made right after a Forage or Move was refused with "The game had moved on.". Option: no change is possible while an answer is awaited.
- **Where:** `src/rules/attackChecksOf.ts`, `checkOfAttempts.ts`; `src/client/UNIT_ACTION_REASON_TEXTS.ts`, `GameStore.ts`, `tribeOrderOf.ts`, `useMovedEntry.ts`; `tools/simulator/findOutcomeProblems.ts`; UI2.12 in `harness/spec/screens.md`; `harness/scenarios/unavailable-actions.yaml`; `harness/invariants.yaml`.

## Q246. The harness run on GitHub within its time, and the browser test of the map's edge (phase 19, findings F7 and F8)

- **From:** the fixer of F7 and F8 (2027-01-01).
- **What was measured** (this computer, phase-end counts): the simulator takes 337 of the harness run's 381 seconds; the site scenarios run beside it and are done after 89. No single part stands out: the checks after each step take two thirds of the simulator's time, the server's own work a fifth. The other steps of `npm run check` beside it add about 40 seconds here, on 8 threads; GitHub's computers have 4.
- **Questions and solutions.** All easy to undo.
  1. **The rules engine and the simulator do less for the same answers.** What whole cards with at most one mastering do is read ahead too, a price is worked out only when it is shown, a face-up tile is in sight without looking at its neighbours, and the check of hidden tiles works out only the reasons it compares. No match, seed, check or limit changed, and the 136 simulated matches give exactly the same results as before. The simulator takes 278 seconds alone, the harness run 317. Option: the engine as it was.
  2. **Tried and left out:** more matches side by side (no faster, much slower with 8), other memory settings for Node and another comparison of views (no faster).
     Remembering what each tribe's cards do between calls would save about 14 % more, but the rules engine may keep nothing between calls (AR-02), so only the owner could allow it.
  3. **The phase-end harness run has a job of its own on GitHub**, in Check and in Deploy, so it no longer shares a computer with ESLint, the type check and the others. `npm run check` there runs the ordinary counts as well, as on this computer. Nothing is checked less: the same counts, scenarios and limits, and Deploy waits for both jobs. Option: one job, with less room under the limit.
  4. **The harness log says how long the site scenarios and the simulation took**, so a slow run on GitHub can be explained.
  5. **The map does not pass its edge (F8); the test was wrong.** The two pictures of the failed run differ only in the ring around a "Scout" button. The drag began on that button and gave it the focus, and the arrow key made the browser show the ring, as it should for players who use the keyboard. Whether a button lies there depends on the random island. The test now drops the focus after its drags. Option: none; the ring belongs there.
- **Where:** `src/rules/` (`cardReadingsOf.ts`, `cardEffectsOf.ts` and others), `tools/simulator/`, `tools/harness/`, `.github/workflows/`, `e2e/mapView.spec.ts`.

## Q247. Settled while phase 20 was planned

- **From:** the planner of phase 20 (2027-01-02), from the owner's note `2027.01.02 - ready.txt`, its approved pictures and the spec.
- **Questions and solutions.** All easy to undo:
  1. **New units and the End turn button.** A unit created this turn can neither be tapped nor act until the next turn (U5.2). The note leaves settlements out because they cannot be tapped; a new unit is left out for the same reason, or the button could
     not change for the rest of a turn in which a Human was created. Option: a new unit counts as not tapped.
  2. **When the two buttons have their colour.** End turn only while it can be used. Discoveries also during other players' turns, since the note names no turn, but not after the match or for a player who has left. Option: only in the own turn.
  3. **When Experience lights up.** When a box can be used or the marks can be cleared now, as in the approved brief, so only in the player's own turn. Option: as soon as there is enough experience, also in another player's turn, when nothing can be spent.
  4. **Another tribe's board.** Its Strength button opens the window too, with that tribe's numbers, as Upkeep does. Its Experience is a plain box with the number: only the owner of a board can spend. Option: a window there without the boxes to spend on.
  5. **After the match, and for a player who has left,** the Experience window still opens and explains, and its buttons are greyed out, as in the Discoveries window (UI2.8). Option: no button then.
  6. **The tribes panel keeps one number for Strength,** without brackets, as in the approved picture: the note speaks of the two separate stats, which only the board has. Option: "3 (2)" there too.
  7. **What "the map" means for its limits.** UI2.2 measures them by the outer shape of the fog, which will have no visible end. They keep the same fixed hexagon (`FOG_HEXES`), now called the map's area. The fog outside it is only a picture: it cannot be clicked, and it is the same in every match,
     so it tells nothing (MP-02). It moves and zooms with the map, tile lines included. Option: a still picture behind the map, as the cave wall is.
  8. **Water at the end of the map's area** faded out into the cave wall (F1 of phase 18). It now fades into the fog. Option: none; the wall is gone.
  9. **The texts of the two windows** are the approved ones, checked against TB4, TB5, TB6, C1, C2, W3, SC1.2 and TB7.1. One changes: "Learn a discovery that gives Strength" becomes "Learn or master a discovery that gives Strength", since most of them give it when mastered. Option: the approved words.
  10. **Scenarios.** No rule of the game changes, and the view already holds everything. UI2.1 to UI2.9 are checked by browser tests (`coverage-exceptions.yaml`), so the phase adds browser and component tests and no scenario.
- **Where:** `docs/plan/phase-20-strength-experience-and-the-fog.md`, D19; the spec and the code in phase 20. Readiness is phase 21 from now on.

## Q248. Settled when phase 20 started

- **From:** the starter of phase 20 (2027-01-02), from the code of the game screen and the note.
- **Questions and solutions.** All easy to undo:
  1. **Discoveries while its window is open.** An open window's button has the golden edge and golden words, which cannot be read on lavender. It keeps the golden edge, with the dark words. Option: the usual brown button while the window is open.
  2. **What the colours say, in words for screen readers** (the approved brief asks for it). Discoveries is described by "You have an Idea to use." and End turn by "All your units are tapped and you have no Idea left."; a lit Experience by "You can use it now." The card needs nothing new: it already says "Playing".
     Option: the same words as a tooltip for everyone.
  3. **Spending leaves the Experience window open,** so that several boxes can be used in a row; the number, the boxes and the choice of what to give up follow at once, and a refusal shows inside the window, as in the other windows. Option: close it after each use.
- **Where:** `src/client/BottomBar.tsx` and the Experience window, items 2 and 4 of phase 20.

## Q249. The colours of the two changed buttons

- **From:** the builder of phase 20, item 2 (2027-01-02), from the check that every text on a panel can be read.
- **Question:** the approved sketch makes lavender and terracotta from the ochre button with a filter. On the darkest patches of the texture the dark words (#160d06) then have a contrast of 3.7 and 4.0 to 1, and the brief asks for at least 4.5.
- **Solution:** the texture's dark patches are lighter, so both are at least 4.5; the hue, the words and the edges are those of the sketch. Easy to undo. Option: the sketch's exact colours, with words that are harder to read.
- **Where:** `art/button-panels/face.mjs`, `public/button-panels/`.

## Q250. How the fog reaches the whole screen

- **From:** the builder of phase 20, item 3 (2027-01-02), from point 3 of the note and the time per frame.
- **Questions and solutions.** All easy to undo:
  1. **The same picture of the swirls repeats outside the map's area,** and its opposite edges are painted to run into each other, so no seam shows. Inside the map's area the fog is the one of before. Only zoomed out, on a wide window, does the same swirl show twice, far apart. Option: one much larger picture, which
     is coarser or takes more memory.
  2. **Water at the end of the map's area has the same uneven fog edge as all other water,** so the separate fade for it is gone. Option: a softer edge of its own there.
  3. **Under the fog lies one plain colour, the fog's darkest,** so that its thinnest places at the edge of a tile show nothing else. It also shows for a moment while the map loads. Option: none needed.
  4. **The speed measurement measures the whole map only while zooming.** Since the map stops at its edge, the whole map cannot be dragged, and the measurement waited for ever for a frame. Option: none; the movement does not exist.
- **Where:** `src/client/map/FOG_SHADER.ts`, `Fog.tsx`, `useMapCanvas.ts` (the colour is the token `--colour-map-ground`), `e2e/map-speed/mapSpeed.measure.ts`.

## Q251. The Strength and Experience windows while they were built

- **From:** the builder of phase 20, item 4 (2027-01-02), from points 4 and 5 of the note, the approved pictures and UI2.9.
- **Questions and solutions.** All easy to undo:
  1. **Icons in the texts.** In the approved pictures most stats in the texts of the two windows have no icon, and "Your Strength" has it before "Your". UI2.9 puts a stat's icon right before its name everywhere on the game screen, and the spec wins: every stat in the windows has its icon there,
     as in the Upkeep window. Option: an exception in the spec, with the icons of the pictures.
  2. **The Strength window while there are no brackets.** The note wants the window to explain the brackets, and the picture shows only the case with them. Without them it says "All of it counts in combat now. Strength you gain during a turn counts from your next morning; until then, what counts now
     stands in brackets." Option: no text then.
  3. **The choice of what to give up does not show after the match** or for a player who has left, also when the resources are full, since nothing can be spent any more. Option: show it there too.
  4. **The names Action, Influence and Craft are one pixel smaller in windows narrower than 1600 px,** with their icons (10 px in place of 11). In the approved look "Influence" fills its box to the last pixel, and in a browser on Linux it did not fit (F1 of phase 20). Option: the same size with the boxes closer together,
     which leaves less room to spare.
- **Where:** `src/client/StatsPanel.module.css`, `strengthTextsFor.ts`, `StrengthWindow.tsx`, `ExperienceWindow.tsx`, `ExperienceActions.tsx`.

## Q252. Settled while phase 21 was planned

- **From:** the planner of phase 21 (2027-01-02), from the owner's note `2027.01.03 - ready.txt`, the spec, the engine and the saved format.
- **Questions and solutions.** Point 9 is **hard to undo**; the others are easy to undo:
  1. **Which actions reveal something.** Scouting, as a whole (its hexes turn up), and taking or drawing a discovery card (the row is filled from the deck, or the card comes from it). Taking a card counts always, also in the rare case that the deck is empty and nothing new
     turns up. No action of a player has a random result today; the rule stands for one that would. Option: look each time whether a new card really turned up.
  2. **Which actions affect another player.** An attack and stealing a card, always; an action by which another tribe gains something by meeting (AG1.2); and recovering a hex that carries another tribe's exhaustion counter, which goes back to its owner. Moving, building, exhausting a hex and trading
     change nothing another tribe has (TR1.6), so they can be taken back. Option: count a trade and an exhaustion too.
  3. **What one press takes back.** One action with the choices the player made in it, such as what to give up for room. A scouting is one action from its first hex to the last move. While it, or any choice, is unfinished, Undo waits for it. Option: take back a half-made choice.
  4. **The morning is not an action,** nor is a choice the game asks for in it, so Undo begins after it. Option: none; the note says "the beginning of the current turn".
  5. **The player's own order of pieces** is not an action of the turn (UI2.7): Undo neither takes it back nor counts it, and keeps it. Only a unit whose creation is taken back leaves it. Option: changing the order is a step of Undo.
  6. **Time.** The clocks go on as if nothing was taken back, also over a close and a continue. Option: none; the note decides it.
  7. **Another player leaves the match during the turn.** Actions from before that stay, because the map and the discards changed with it. Option: work out which could still be taken back.
  8. **What the other players see.** The match as it is after the Undo, and on the card of the tribe whose turn it is how many actions it has taken back this turn, until the turn ends. Every action is open anyway (V1.2), so this tells nothing hidden (MP-02). Option: name the action that was
     taken back, which needs a text for each.
  9. **How it is kept (hard to undo).** The saved state gets one new part: for each action of the turn that can be taken back, what it changed, as it was before, and why the one before the first cannot be taken back. It is empty in a new turn. Because it may be absent, `SAVE_SCHEMA_VERSION` stays 10, no
     migration is needed, and matches from before the deploy go on; Undo works in them from their next action. Older code would leave the part out and go on, but it does not know the log's new entry. Option: keep one earlier state and play the other actions
     again, which would go wrong when a new version of the site changes a rule in the middle of a turn; or play the whole log again at each Undo, which older matches do not allow.
  10. **The action log and replays** (MP-07). An Undo is an entry of its own in the log, and the action it took back stays in it, so the log is still every accepted action in order and a replay gives the same state. Option: delete the entry, which would lose what really happened and let an old message be taken twice (RM8.3).
  11. **State versions** (MP-04). An Undo is an accepted action: the player's version rises by 1, and so does that of every player whose view it changes. It never goes back to an earlier number, so a message sent before the Undo is stale. Option: none.
  12. **Rows written** (DO-03). An Undo is one accepted action: the same 2 rows, and no alarm, since no deadline changes. Option: none.
  13. **The daily limit** (RM7.2). An Undo counts as an action, and the one taken back stays counted, because both are written. At the limit it is refused like other actions. Option: count neither, and bound the writes another way.
  14. **The message** is a new action without fields, and the view has two new parts, so `PROTOCOL_VERSION` goes from 17 to 18 (AR-10). Option: none.
  15. **Victory points** scored by an action go back with it, so the invariant `scored-points-never-drop` now leaves out an Undo. Option: none; the points would stay for an action that did not happen.
  16. **Where the rules stand.** In a spec file of its own, `undo.md` (UN), which the rulebook page does not show: Undo is a help of the site and not a rule of the board game, and the page would have to be published before the live game has it. `actions.md` A1.1 stays, since Undo is no action of the game.
     Option: a section in `turns.md`, and the page published again.
  17. **Three reasons** in place of one: nothing done yet, something was revealed, another player is involved. Option: one sentence for all.
  18. **What is selected after an Undo.** The unit the action had used, so that the player can go on with it; otherwise the selection stays. Option: always as it was.
  19. **The bots** of test rooms never undo; the simulator's players do, now and then, so that every kind of action is taken back in the checks.
- **Where:** `docs/plan/phase-21-undo.md`, D20, `harness/spec/undo.md`; the code in phase 21. Readiness is phase 22 from now on.

## Q253. Settled when phase 21 started

- **From:** the starter of phase 21 (2027-01-02), from the code of the game screen and the note.
- **Questions and solutions.** Both easy to undo:
  1. **The button.** Undo is an ordinary brown button between Traditions and End turn. It asks nothing first, since the player can take the action again, and it has no key of its own. Like End turn, it is not there after the match or for a player who has left. Option: Ctrl+Z as well, which must then not work in text fields.
  2. **The three sentences** on the grey button: "You have done nothing this turn that can be taken back." (`nothing_to_undo`), "Your last action revealed something new, so it stays." (`undo_revealed`) and "Your last action involved another player, or a player has left since, so it stays." (`undo_other_player`).
     Option: a sentence of its own for a player who has left, which needs a fourth reason.
- **Where:** `src/client/BottomBar.tsx`, `src/client/REASON_TEXTS.ts`, items 1 and 4 of phase 21.

## Q254. Settled while the engine learned to take actions back

- **From:** the builder of item 1 of phase 21 (2027-01-02), from the spec and the engine.
- **Questions and solutions.** Point 1 is **hard to undo** (it is the saved form of Q252.9); the other is easy to undo:
  1. **What is kept for each action.** The player's whole tribe and the hexes the action changed, as they were before. No action that can be taken back changes the decks, the card row or the discards, so these are not kept; an action that changes one of them stays done, as one that revealed something. The longest
     turns of the simulator make the room's saved row 120 KB in place of 27 (the limit is 512), and the server's time per action stays 3 of 10 ms. Option: only the values of the tribe that changed, which is smaller, but needs a list of every value a tribe has, and one forgotten in it would not come back.
  2. **Another player leaves before the player has done anything in the turn,** or after they took everything back. Undo then says that there is nothing to take back, since UN2.5 names that first. Option: say that a player has left.
- **Where:** `src/rules/withUndoRecorded.ts`, `undoStopReasonOf.ts`, `undoLastAction.ts`, `src/server/SAVED_ROOM_STATE_SCHEMA.ts`.

## Q255. Settled while the simulator learned to take actions back

- **From:** the builder of item 3 of phase 21 (2027-01-02), from the phase's exit criterion and the simulator's matches.
- **Questions and solutions.** Both are easy to undo:
  1. **Kinds of action the random players seldom make** (creating, training, building, domesticating and the like). When one is offered that the match has not taken back yet, the simulator now and then plays it as a real action and takes it back at once, so the match goes on as it was. Option: only undo what
     the players do by themselves; 7 of the 22 kinds were then never taken back in 120 matches.
  2. **Upgrading, rebuilding and choosing later** hardly ever came up in the simulated matches. A few more matches start with a settlement on the map, a lost one and a choice of Gathering left for later (1 for each number of players, 5 at the end of a phase, 60 steps each). Option: check these three with engine tests only.
- **Where:** `tools/simulator/takingBackStep.ts`, `intentsToTakeBack.ts`, `settledStartFor.ts`, `SIMULATION_COUNTS.ts`.

## Q256. Settled while the Undo button was built

- **From:** the builder of item 4 of phase 21 (2027-01-02), from UI2.7 and the width of the bottom bar.
- **Questions and solutions.** All easy to undo:
  1. **Which unit had taken the action.** UI2.7 said "the unit that had taken the action", but trading, exhausting, recovering, creating and domesticating neither tap nor move a unit, and the view does not say which unit was used. So the unit that Undo puts back on its tile, untaps, gives back a move or makes untrained is selected;
     after a building that two units did, the one on the settlement's tile. Otherwise the selection stays, which is nearly always that unit anyway. UI2.7 now says so. Option: the match remembers the unit of each action and sends it in the view.
  2. **Undo's place on a small screen.** On windows narrower than 1600 pixels Undo stands below Traditions, both a little lower than before, and not beside it. "Your tribe" then keeps its width; with Undo in the row, 6 units and 3 settlements showed only icons at 1280x720. Option: everything in one row, with icons sooner.
  3. **A press while the answer to the last action is on its way** does nothing, for a fraction of a second. Otherwise a quick second press is refused with a message that the match has changed. Option: send it as soon as the answer is there.
- **Where:** `src/client/UndoButton.tsx`, `BottomBar.tsx`, `selectionAfterUndo.ts`, `unitThatActedBeforeUndo.ts`, `GameScreen.module.css`; UI2.7.

## Q257. Settled while the count of actions taken back was put on the card

- **From:** the builder of item 5 of phase 21 (2027-01-02), from UN3.1 and UI2.4 on the smallest screen.
- **Question.** At 1280x720, with Find on the map open, the tribes panel shows little more than one card, so the words at the foot of the card, or on a lower card, were outside what is seen. Every player is to see them (UN3.1).
- **Solution.** The panel scrolls to the words each time the number rises. UI2.4 now says so. Easy to undo. Option: no scrolling, and the player scrolls to look; or the words higher on the card, which pushes its other lines down and still hides a lower card.
- **Where:** `src/client/TakenBackCount.tsx`; UI2.4.
