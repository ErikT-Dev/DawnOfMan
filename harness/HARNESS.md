# The Dawn of Man harness

The harness is the owner's definition of how Dawn of Man must behave, and the proof that it
does. It is correct when every check here passes. Nothing in this folder describes how the
product is built; it only describes what it does.

## Who owns what

- The owner owns everything in `harness/`. Claude may change it on the record (WF-05); the owner
  approves each change with its phase, before the phase deploys (WF-19).
- Claude may always propose new scenario files in `scenarios/proposed/`, for the owner to accept
  or reject. Accepted scenarios move out of `proposed/`.
- Generated output (`coverage.md`, `report.html`, `screens/`) is written by the tools, never by
  hand.

## The files

| File | What it is for |
|---|---|
| `HARNESS.md` | This file: the files, the scenario format, the actions and reason codes, what passing means |
| `spec/overview.md` | The pitch, version 1 at a glance, what is in and out of scope |
| `spec/glossary.md` | The exact meaning of every term |
| `spec/<topic>.md` | The rules, each a numbered bullet (below) |
| `scenarios/*.yaml` | Concrete test cases, one file per topic |
| `scenarios/proposed/*.yaml` | Scenarios proposed by Claude, waiting for the owner |
| `invariants.yaml` | What must be true after every action in random simulated use |
| `budgets.yaml` | Limits per use, from the platform's free plan and the owner's targets |
| `coverage.md` | Every rule against the scenarios that test it, with gaps flagged; generated |
| `scenario-format.yaml` | The formal version of the scenario format; every scenario file must match it |
| `coverage-exceptions.yaml` | Rules the owner approved as checked another way instead of, or as well as, by scenarios |
| `required.yaml` | What must pass: scenarios, invariants and budgets |
| `report.html` | The result of the last harness run (generated) |

## Rules in the spec

Every rule is a bullet that starts with its id in bold: `- **R3.2** A search finds ...`. The id
is a capital letter or letters for the spec file, the section number and the rule number. Ids
never change meaning; a removed rule's id is not reused. `kit.json` (`harness.ruleSpecs`) lists
the spec files that hold rules.

## The scenario format

Every scenario file is a list of scenarios. Every scenario has these parts:

| Part | Meaning |
|---|---|
| `name` | What the scenario shows, as a plain English sentence. Unique in its file. |
| `covers` | The rules it tests, by id: `[R6.1]`, `[M2.3, R6.1]`. |
| `given` | The starting situation. Only what matters is written; everything else is the default. |
| `when` | The steps, in order. |
| `then` | What must be true afterwards. |

A scenario plays either a match (the game rules) or the site around it (accounts, rooms, saved
games, chat, limits). Game scenarios run against the engine, each step sent as a message
through the room's message handling, in memory (Q33.6); site scenarios run against the server,
with its clock, storage and emails replaced by test doubles. A scenario that uses
`accounts`, `rooms` or another site field of `given`, or a site step, is a site scenario.

### Places and names

- **Hexes** are named by their axial position `"q,r"`, the centre of the island being `"0,0"`.
  The 6 neighbours of `"q,r"` are `"q+1,r"`, `"q+1,r-1"`, `"q,r-1"`, `"q-1,r"`, `"q-1,r+1"` and
  `"q,r+1"`. A straight line keeps adding the same one of these 6 steps.
- **Players** in a match are seats `1` to `4`, in turn order. In site scenarios, people are named
  by the account names of `accounts`.
- **Units and settlements** are named by the hex they stand on.
- **Cards** are named by their number in `data/cards.yaml`, **discoveries** by their name,
  **hexes of the data** by their number in `data/hexes.yaml`, and resources, types, traditions and
  parts of the game by their names in the spec.

### `given`

The match is in the actions part of the turn of seat `turn`, after its morning (T3.2). Values that
the rules compute from others, such as counts, limits, the upkeep level and the age, are not
given: they follow from what the tribe holds.

| Field | Meaning | If left out |
|---|---|---|
| `players` | The number of players, 2 to 4. | 2 |
| `seed` | The random seed of the match. | 1 |
| `round` | The round number; odd rounds are summer, even ones winter (T1.2). | 1 |
| `turn` | The seat whose turn it is. | 1 |
| `hexes` | The whole map: a list of hexes, each with `at`, `hex` and optionally `face_down`, `exhausted_by` and `recovered`. | The island made from `seed` (S2), with the start hexes, the start units and the hexes opened next to them (S2.6), where only an Inhospitable card of `events` counts |
| `tribes` | Per seat (`"1"` to `"4"`), what that tribe holds: the fields of "A tribe in `given`". | The starting values of S3.1; no units when `hexes` is given |
| `card_row` | The card numbers in the card row, first place first. | The top 3 of the age 0 deck |
| `decks` | Per age (`"0"` to `"6"`), the card numbers of that deck, top first. | The cards of that age not used elsewhere, shuffled by `seed` |
| `deck_in_play` | The age of the deck in play. | 0 |
| `cards_taken` | How many cards have been taken from the row in the game so far (D2.2). | 0 |
| `discards` | The discarded discovery card numbers. | none |
| `events` | The 3 event cards in spots 1 to 3, by type name or `Empty`. | 3 `Empty` cards, so no event has an effect |
| `event_deck` | The event deck, top first; the event cards in neither the spots nor the deck are the event discards. | The other event cards, shuffled by `seed` |
| `clock` | Seconds already used in the current turn (TL1). | 0 |
| `away` | The seats whose players are not connected. | none |
| `accounts` | The site's accounts: a list of "An account in `given`". | none |
| `rooms` | The site's rooms: a list of "A room in `given`". | none |
| `today` | Today's site-wide counts: `matches_started`, `chat_messages`, `emails`. | 0 each |
| `maintenance` | Whether maintenance is on (RM9). | `false` |
| `now` | The current UTC time, as `"2026-12-10T12:00:00Z"`. | `"2026-12-10T12:00:00Z"` |

**A hex in `given` and `then`:**

| Field | Meaning | If left out |
|---|---|---|
| `at` | Its position. | required |
| `hex` | Its number in `data/hexes.yaml`. | required in `given` |
| `face_down` | Whether it is face down (M3). | `false` |
| `exhausted_by` | The seat whose exhaustion counter is on it (W4). | none |
| `recovered` | Whether it was recovered this turn (W4.4). | `false` |
| `land`, `forage` | In `then` and `view` only: its land type and forage type, or `hidden`. | |
| `event` | In `view` only: the one event that happens on it (E1.7), as `Inhospitable`, `Easy going` or `Plenty`, or `none`. | |

**A tribe in `given`** (and in `then`, where the computed values below can be checked too):

| Field | Meaning | If left out |
|---|---|---|
| `units` | A list of units, each with `kind` (`Human`, `Warrior`, `Leader`), `at`, `tapped` and `moves_used`. | none, or the start units |
| `settlements` | A list, each with `level` (`settlement`, `village`, `city`) and `at`. | none |
| `lost_settlements` | The levels of settlements the tribe lost and has not rebuilt (ST5). | none |
| `food` | Food. | 3 |
| `health` | Health. | 8 |
| `resources` | The resource pool, as resource name to amount. | 1 Production |
| `action` | Action left this turn. | the Action count |
| `influence` | Influence left this turn. | the Influence count |
| `strength` | Strength (TB4.4). | 0 |
| `experience` | Experience. | 0 |
| `marked_boxes` | The marked experience boxes: `1`, `3`, `5`, `10`. | none |
| `craft` | Craft. | 0 |
| `cards` | Cards held, not yet complete: each with `card`, `discovered` (names of the discoveries learned), `mastered` (names of discoveries, and `card` for the card's own mastering) and `chosen` (a discovery's name to the option chosen). | none |
| `complete` | Complete card numbers, with all their discoveries in effect. | none |
| `unlocked` | Parts of the game unlocked (AG1.3 names). | none |
| `mastered_ages` | The ages whose parts the tribe has mastered. | none |
| `traditions` | Tradition name to the times adopted. | none |
| `home_terrain` | Its home terrain. | none |
| `spirit_guidance` | The numbers of the spirit guidances received. | none |
| `domesticated` | A list, each with `kind` (`animals`, `grains`) and `at`, the hex it was made on (ST6.1). | none |
| `upgrades` | `Influence`, `Strength`, `Action` to the number of upgrades (W3.2). | 0 each |
| `victory_points` | Victory points scored as they happened (SC1.1). | 0 |
| `unspent_influence` | Influence left at the end of its last turn (T5.9). | 0 |
| `traded_with` | The seats it has traded with this turn. | none |
| `time_bank` | Seconds left in its time bank. | 900 |
| `left` | Whether the player has left the match (SV4). | `false` |

Computed values, checked in `then` only: `action_count`, `influence_count`, `food_limit`,
`health_limit`, `resource_limit`, `upkeep_level`, `age`, `holding_places` and `end_points` (the
points of SC1.2 as they stand, SC1.4). Also in `then` only: `order`, the tribe's units and settlements
in the player's order, written as in a step; in another player's `view` it is `hidden` (V2.4).

**An account in `given`:**

| Field | Meaning | If left out |
|---|---|---|
| `name` | Its username, also the name steps use for it. | required |
| `registered` | Whether it is a registered user (AC1.1). | `false` |
| `email` | Its email address. | none |
| `email_confirmed` | Whether the address is confirmed. | `false` |
| `password` | Its password. | none |
| `logged_in` | Whether it is logged in in its browser. | `true` |
| `icon` | Its player icon: `picture`, `color`, `background`. | a random icon |
| `days_unused` | Days since it last used the site. | 0 |
| `failed_logins` | Failed logins in the last 15 minutes. | 0 |
| `actions_today`, `starts_today`, `emails_today` | Its counts for the daily limits (RM7, AC1.9). | 0 each |
| `username_changes`, `icon_changes` | Changes in the last 7 days and 24 hours (AC2.4, AC2.6). | 0 each |
| `saved_games` | The codes of rooms whose saved games are its own. | none |

**A room in `given`:**

| Field | Meaning | If left out |
|---|---|---|
| `code` | Its room code. | required |
| `public` | Whether it is public. | `false` |
| `size` | 2, 3 or 4. | 2 |
| `players` | The account names in it, the owner first. | none |
| `state` | `waiting`, `running`, `ended` or `saved`. | `waiting` |
| `match` | For a match in it: any fields of `given` that describe a match. | a new match |
| `chat` | Messages sent: each with `from` and `text`. | none |

The players in a waiting, running or ended room are connected to it, in tab 1. So is a player who
creates or joins a room in `when`, until a `disconnect` (RM1.11). An `ended` room with fewer
`players` than its `size` has had a match of that size, whose other players have left the room.

### `when`

A list of steps, in order. Each step is one message from a player, one wait, or one thing the
people who run the site do. A step's `action` names the action ("Actions"); its other fields:

| Field | Meaning |
|---|---|
| `action` | The action. |
| `by` | The seat that takes it; if left out, the seat whose turn it is. |
| `as` | In a site scenario, the account that takes it. |
| `from`, `to` | Where a unit moves or attacks from, and to. |
| `at` | The hex the action is about. |
| `unit` | The unit that acts, by its hex. |
| `reveal` | The face-down hexes a `scout` turns up, in order. |
| `move_to` | Where a scouting unit moves after scouting; left out, it stays. |
| `parents` | The two [Human] that create a unit. |
| `helper` | The second [Human] of a build, upgrade or rebuild. |
| `card` | A card number. |
| `discoveries` | The names of the discoveries to learn. |
| `choices` | A discovery's name to the option chosen, for "Choose one:" discoveries learned in the step. |
| `discovery` | A discovery's name: what is mastered, used as an ability or paid for. |
| `age` | An age whose parts are mastered. |
| `with` | The seat traded with. |
| `gain` | The trade's `Food` or `Action` (TR1.5). |
| `resources` | The resources a trade takes. |
| `level` | A settlement level. |
| `kind` | A domestication (`animals`, `grains`) or a unit kind. |
| `settlement` | After a winning attack on a settlement: `take` or `destroy` (ST4.1). |
| `tradition` | A tradition's name. |
| `number` | A spirit guidance's number. |
| `box` | An experience box: `1`, `3`, `5` or `10`. |
| `choice` | A choice the step makes: a forage choice (E1.6), an ability's option, or a discovery chosen with Gathering (D7.26). |
| `path` | The hexes an escaping unit moves through, in order (C3). |
| `make_room` | The resource given up when a gain meets a full pool (TB1.2). |
| `order` | The tribe's units and settlements in the order the player wants, each as its kind or level and its hex: `"Human at 0,0"`, `"village at 2,0"` (UI2.7). |
| `seconds` | How long a `wait` lasts. |
| `code` | A room code. |
| `size`, `public` | A room's size, and whether it is public. |
| `text` | A chat message. |
| `target` | Another account the step is about: muted, voted on, looked up. |
| `answer` | `yes` or `no`, to a start, a rematch or a close vote. |
| `email`, `password`, `username` | What the player types. |
| `icon` | A player icon: `picture`, `color`, `background`. |
| `link` | An emailed link: `confirm` or `reset`, from the latest email of that kind unless `stale`. |
| `stale` | Whether the link used is an older or used one. |
| `human_check` | Whether the human check passes (AC1.12). Default `true`. |
| `secret` | Whether the site's secret is given (RM9, RM10). Default `false`. |
| `tab` | Which browser tab sends it, `1` or `2` (RM3.1). Default `1`. |
| `protocol_version` | `current`, `old` or `unknown` (RM8.1). Default `current`. |
| `token` | `own`, `forged` or `other` (RM8.2). Default `own`. |
| `action_id` | The action id; a step that repeats an earlier id resends it (RM8.3). Default a new one. |
| `state_version` | `current` or `old` (RM8.4). Default `current`. |
| `raw` | A message sent exactly as written, for malformed messages (RM8.5). A site message that is a JSON object also gets the protocol version and the player's session token, when it does not name them: a scenario cannot know a token. |

### `then`

Every field is checked as written; fields left out are not checked. Lists of hexes, units and
settlements are compared by position, so only the ones written are checked.

| Field | Meaning |
|---|---|
| `rejected` | The last step was refused with this reason code, and nothing changed but the count of failed logins (AC1.13). |
| `tribes` | Per seat, fields of a tribe, the computed values included. |
| `hexes` | Hexes, with the fields of "A hex in `given` and `then`". |
| `card_row`, `decks`, `deck_in_play`, `cards_taken`, `discards` | As in `given`; `decks` may give only the number of cards left per age as `left`. |
| `events`, `event_deck` | As in `given`. |
| `round`, `turn` | The round and the seat whose turn it is. |
| `face_up_hexes` | How many hexes of the map are face up. |
| `pending` | The choice waiting, or `none`. |
| `game_over` | Whether the match has ended. |
| `winners` | The seats that won. |
| `view` | Per seat, what that player's view holds, with the fields of `then`; a value hidden from them is `hidden` (V, MP-02). |
| `view` fields of their own | `shown` on a hex: whether the view holds it at all (M3.3). `scouting`: the scouting under way, with `unit`, `opened`, `can_uncover` and `can_enter`, or `none` (U6.2, U6.3). `steal_prices`: per card number, the Influence that stealing it costs this player (D4.1). `tile_bonuses`: the lines of "Your tile bonuses", each with `hexes`, `near`, `gain`, `at` and `from` (UI2.6). `prices`: what the actions that cost Food would cost this player now (A1.6), each with `action`, `at`, `number` or `discovery`, `food` and `health`, both as amounts paid; only the ones written are checked (UI2.11). `taken_back`: how many actions the player whose turn it is has taken back in this turn (UN3.1). |
| `log` | Entries the match's action log must hold, such as `time_out` (TL3.3); on the site, the log of the last replay record exported (RM6.1). |
| `accounts` | Accounts, with the fields of "An account in `given`", and `exists`. |
| `rooms` | Rooms, with the fields of "A room in `given`", and `exists`. |
| `public_rooms` | The public rooms the lobby lists, in its order: each with `code`, `size` and `players` (RM1.7). |
| `emails` | The emails sent: each with `to` and `kind` (`confirm`, `reset`, `in_use`). |
| `records` | Match records (HI1): each with `room`, `places` (account names in order), `results` and `points`. |
| `history` | Per account, the rooms of its match history, newest first (HI2). |
| `online` | The players online, with `status` (AC3). |
| `delivered` | Per account, the chat messages of others that reached it, apart from the earlier ones it gets on connecting. |
| `why_no_close_vote` | Per account, why it cannot call a close vote now: `vote_open`, `vote_limit` or `none` (UI2.12, SV1.4). |
| `screen` | Per account, the screen it shows, by name (UI3.1), or `please_use_a_larger_screen`, `maintenance`, `link_expired`. |

**What a view says about the player's buttons and turn** (fields of `view`; the last two are fields
of a tribe in `view`):

| Field | Meaning |
|---|---|
| `why_not` | Why each action cannot be taken now (UI2.12): a list, of which only the entries written are checked. Each has `action`, what it is about (`unit`, `card`, `discovery`, `tradition`, `number`, `box`, `with`, and for a trade that takes resources `taking`, how many), `reason` and, when the price is the reason, `needs`. |
| `can_act` | The player's untapped units that can still do something this turn, by their hex, in the player's order (UI2.7). Empty in another player's turn. |
| `can_scout` | Per unit of the player, by its hex, every hex it can start a scouting on now (UI2.2). |
| `forage_overflows` | The hexes where a unit of the player can forage now and could get more resources than fit, whatever is chosen on a Plenty hex, so that "Forage" on the map asks first (UI2.2, TB1.2). |
| `free_moves` | Every move that Easy going makes free now, each with `from` and `to` (UI2.2, E1.5). |
| `plenty_adds` | For each unit of the player on a Plenty hex, `at` and how much more that unit gets there by `forage` and by `hunt` because of the event; 0 for what it cannot do there or gets no more from (UI2.2, E1.6). |
| `on_inhospitable` | The hexes of the player's units that stand on an Inhospitable hex (UI2.2, E1.4). Like `plenty_adds`, also in another player's turn, and empty after the match. |
| `would_lose` | What the tribe would lose if its turn ended now (UI2.6): `food`, `health`, and whether it would lose a `unit`. `none` after the match and for a tribe that has left. |
| `upkeep` | The Upkeep button and window (UI2.6): `level`; `for_units`, `for_level` and `total`, each as Food, Culture and Opportunity; `parts`, one for each line of TB7.1 with how much the tribe `has` and what it `adds`; and `parts_add_up_to`, their sum before the bounds of TB7.2. |

- **`reason`** is a reason code, or one of these: `none`, the action can be taken now; `no_target`,
  there is no hex, unit, card or level to take it on; `not_offered`, a unit of this kind has no
  button for it (UI2.5). An action on the hex the unit stands on gives the code of that hex, such as
  `cannot_forage`. A `scout` is the start of a scouting. `exhaust` and `recover` belong to the tribe
  and have no `unit`.
- **Beside an enemy** that cannot be attacked, `attack` gives `strength_too_low`, `cannot_enter`, or
  `invalid_choice` when the enemy stands in a settlement. `attack_settlement` is the two buttons for
  attacking a settlement, to conquer or to destroy it (UI2.5).
- When an action has several possible hexes or targets, the reason is that of the one that comes
  nearest to being possible, in the order of UI2.12. `choice_waiting` also holds for the player whose
  turn it is while another player's choice waits.
- **`needs`** holds each part of the price the player has too little of, with the amount to have:
  `{ Influence: 4 }` for a steal of 4 Influence with 3 left, `{ Experience: 5 }` for that
  experience box. Health is 1 more than the price (A1.7). Food is named when Health cannot pay for
  what is missing (A1.6).

## Actions

Every `action` a step can name. Game actions follow A1.4 and are taken by a seat.

| Action | Fields | Rules |
|---|---|---|
| `move` | `from`, `to` | U4 |
| `start_scouting` | `unit`, `at` | U6.1, U6.2 |
| `uncover` | `at` | U6.2, U6.4 |
| `finish_scouting` | `move_to` | U6.3 |
| `scout` | `unit`, `reveal`, `move_to` | U6; a whole scouting in one step |
| `create` | `parents`, `at` | U5 |
| `train` | `at` | U7 |
| `forage` | `at`, `choice` | W1 |
| `hunt` | `at` | C5 |
| `attack` | `from`, `to`, `settlement`, `choice` | C2, C4, ST4 |
| `take_card` | `card` | D2 |
| `steal_card` | `card` | D4 |
| `discover` | `discoveries`, `choices`, `choice` | D5 |
| `master` | `discovery`, `card` or `age` | A2 |
| `influence_to_craft` | | TB6.2 |
| `exhaust` | `at` | W4 |
| `recover` | `at` | W4 |
| `trade` | `with`, `gain`, `resources` | TR1 |
| `build` | `at`, `helper` | ST1 |
| `upgrade` | `at`, `helper` | ST2 |
| `rebuild` | `at`, `helper`, `level` | ST5 |
| `domesticate` | `kind`, `unit`, `at` | ST6 |
| `adopt_tradition` | `tradition`, `at` | TD1 |
| `receive_spirit_guidance` | `number` | TD2 |
| `spend_experience` | `box` | TB5 |
| `clear_marks` | | TB5.4 |
| `use_ability` | `discovery`, `unit`, `at`, `choice` | D7.2 |
| `pay` | `discovery` | D7.4 |
| `choose_later` | `discovery`, `choice` | D7.26 |
| `end_turn` | | T3.4 |
| `undo` | | UN1; takes back the player's last action |
| `lose_unit` | `at` | TB3.3, TL2 |
| `escape` | `path` | C3, TL2 |
| `make_room` | `make_room`, left out to let the gain go | TB1.2 |
| `change_order` | `order` | UI2.7; at any time in a running match, also in another player's turn, after their own time ran out, while a choice waits or during a scouting |
| `resync` | | MP-05 |

`start_scouting` opens the first hex and pays, `uncover` opens each further one, and
`finish_scouting` moves the unit or lets it stay. `scout` stands for all of them in order: a
`start_scouting` for the first hex of `reveal`, an `uncover` for each other one, and a
`finish_scouting` with `move_to`. When one is refused, the rest are not sent.

Every game step may also carry `make_room`, `protocol_version`, `token`, `action_id`,
`state_version` and `raw`.

Site and match-management steps, taken `as` an account:

| Action | Fields | Rules |
|---|---|---|
| `open_site` | `tab` | AC3, UI1 |
| `make_guest` | `username`, `human_check` | AC1.2 |
| `sign_up` | `email`, `password`, `username`, `human_check` | AC1.3 |
| `confirm_email` | `link`, `stale` | AC1.4, AC1.17 |
| `resend_confirmation` | | AC1.4 |
| `log_in` | `username` or `email`, `password`, `human_check` | AC1.5, AC1.13 |
| `log_out` | | AC1.14 |
| `request_reset` | `email`, `human_check` | AC1.7 |
| `reset_password` | `link`, `stale`, `password` | AC1.7 |
| `change_email` | `email`, `human_check` | AC1.10 |
| `change_username` | `username` | AC2.4 |
| `change_icon` | `icon` | AC2.6 |
| `delete_account` | `password`, `human_check` | AC1.13, AC1.15 |
| `create_room` | `public`, `size`, `human_check`, `secret` | RM1.2, RM9.3 |
| `join_room` | `code` | RM1.6 |
| `set_room_size` | `code`, `size` | RM1.4 |
| `leave_room` | `code` | RM1.8 |
| `answer_start` | `answer` | RM1.9, SV3.3 |
| `connect`, `disconnect` | `tab` | RM1.11, RM3, TL4 |
| `send_chat` | `text` | RM5 |
| `mute`, `unmute` | `target` | RM5.6 |
| `call_close_vote` | | SV1 |
| `answer_close_vote` | `answer` | SV1 |
| `leave_match` | `code` | SV4 |
| `continue_game` | `code` | SV3 |
| `ask_rematch` | | RM4.3 |
| `answer_rematch` | `answer` | RM4.3 |
| `open_history` | `target` | HI2 |
| `wait` | `seconds` | time limits, timeouts, daily resets |

What the people who run the site do, with `secret`:

| Action | Fields | Rules |
|---|---|---|
| `switch_maintenance` | `secret` | RM9 |
| `count_running` | `secret` | RM9.3 |
| `export_replay` | `code`, `secret` | RM6.1 |
| `create_test_room` | `size`, `secret` | RM10 |
| `run_daily_cleanup` | | SV2.3, AC1.16 |

## Reason codes

Every reason code a rejection can carry, with when it is given. A rejected step changes nothing.

**Messages and the site**

| Code | When |
|---|---|
| `wrong_protocol_version` | The message's protocol version is older or unknown (RM8.1). |
| `invalid_token` | The session token is unknown or forged (RM8.2). |
| `stale_state` | The action was based on an older state version (RM8.4). |
| `malformed_message` | The message cannot be read or lacks a field (RM8.5). |
| `unknown_action` | The action is not one of these (RM8.5). |
| `maintenance` | Maintenance is on (RM9.2). |
| `out_of_time` | It arrived at or after the player's deadline (TL3.3). |
| `daily_limit_reached` | The player has reached their actions for the day (RM7.2). |
| `match_start_limit` | The player has started 10 matches today (RM7.3). |
| `site_game_limit` | 50 matches have started or continued on the site today (RM7.4). |
| `site_daily_cap` | The site's chat messages or emails for the day are used up (RM7.5, AC1.9). |
| `human_check_failed` | The human check is missing or failed (AC1.12, AC1.13). |
| `not_logged_in` | The step needs a logged-in account. |

**Accounts**

| Code | When |
|---|---|
| `username_invalid` | The username breaks AC2.1 or is reserved (AC2.2). |
| `username_taken` | Another account has it, capital letters ignored (AC2.2). |
| `username_change_too_soon` | 4 changes in 7 days (AC2.4). |
| `email_invalid` | The address breaks AC1.3. |
| `password_invalid` | The password is not 8 to 64 characters (AC1.6). |
| `already_registered` | A registered user signs up again (AC1.3). |
| `login_failed` | The username, address or password is wrong (AC1.5). |
| `email_limit_reached` | The account or address has had 3 emails today (AC1.9). |
| `email_not_sent` | The email service did not take the email (AC1.9); signup succeeds all the same (AC1.4). |
| `link_expired` | The link expired, was replaced or used, or its address was taken (AC1.17). |
| `password_wrong` | Deleting an account with the wrong password (AC1.15). |
| `not_registered` | A guest user tries what needs registration (AC1.15). |
| `unknown_icon` | The picture is not in the folder (AC2.6). |
| `icon_colors_too_alike` | The colours' contrast is under 3:1 (AC2.6). |
| `icon_change_too_soon` | 10 changes in 24 hours (AC2.6). |

**Rooms, chat and saved games**

| Code | When |
|---|---|
| `room_not_found` | No room has that code, or the player may not join it (SV3.1). |
| `room_full` | The room has no free place (RM1.6). |
| `room_not_waiting` | The room is not waiting for players. |
| `rejoin_wait` | The player declined or did not answer less than 2 minutes ago (RM1.10, SV3.3). |
| `already_busy` | The player is already waiting in a room or playing a running match (RM2.1). |
| `too_many_unfinished_matches` | The player has 3 unfinished matches (SV2.2). |
| `not_room_owner` | Only the room's owner may do it (RM1.4). |
| `room_too_small` | The new size is below the number of players in the room (RM1.4). |
| `not_in_room` | The player is not in that room. |
| `message_empty` | The chat message is empty after cleaning (RM5.4). |
| `message_too_long` | Over 200 characters or 800 bytes (RM5.4). |
| `chat_too_fast` | Less than 2 seconds since the player's last message (RM5.5). |
| `chat_limit_reached` | The player has sent 100 messages in the room (RM5.5). |
| `cannot_mute` | The player to mute is not another player in the room (RM5.6). |
| `too_fast` | Less than 2 seconds since the last mute, unmute or rematch question of this connection (RM8.7). |
| `vote_open` | A close vote is already open (SV1.4). |
| `vote_limit` | The player already called a vote this round (SV1.4). |
| `no_question_open` | There is no start, rematch or vote to answer. |
| `rematch_not_possible` | The match has not ended, fewer than 2 players are in the room, or a rematch is already asked (RM4.3). |
| `not_saved` | The database could not be reached, so an asked or answered rematch was not saved; the player can try again (RM4.3). |
| `not_a_player` | The player is not in the match, or has left it (SV4). |
| `player_not_found` | No account has that id, so it has no match history to open; also after the account was deleted (HI2.3). |
| `record_not_found` | No match record has that id (HI2.2). |

**The game**

| Code | When |
|---|---|
| `game_over` | The match has ended. |
| `not_your_turn` | It is another player's turn, or another player's choice is waiting. |
| `choice_waiting` | A choice outside the actions must be made first (TL2), or a scouting is not finished (U6.2). |
| `nothing_to_choose` | No such choice is waiting. |
| `nothing_to_undo` | The player has no action of this turn left to take back (UN2.5). |
| `undo_revealed` | The last action revealed something new or had a random result (UN2.1). |
| `undo_other_player` | The last action affected another player, or a player has left since (UN2.2, UN2.3). |
| `cannot_pay` | The cost cannot be paid in full (A1.5), or paying it would leave less than 1 Health (A1.7). |
| `no_such_unit` | No unit of the player stands there, or not of the kind the action needs. |
| `unit_tapped` | The unit is tapped (U3.2). |
| `unit_just_created` | The unit was created this turn (U5.2). |
| `no_move_left` | The unit has used its moves (U4.2, C2.2). |
| `not_neighbouring` | The hexes are not neighbours, or not within the needed distance. |
| `cannot_enter` | The unit may not enter that hex (M3.1, M4, U4.3, U4.4, E1.4). |
| `hex_occupied` | A unit stands there (U2.1). |
| `hex_face_down` | The hex is face down (M3.1), or the place is out of the player's sight, whether land or open sea lies there (RM8.8). |
| `not_face_down` | A hex to turn up is already face up (U6.2). |
| `cannot_forage` | The hex cannot be foraged (W1.6, W4.2, ST3.3). |
| `cannot_exhaust` | The hex has a settlement (W4.3), or already has an exhaustion counter (W4.1). |
| `not_a_food_hex` | The action needs a food hex (C5.1, ST1.1). |
| `cannot_hunt` | A [Human] after its tribe entered age 2 (C5.3), or an Inhospitable hex (E1.4). |
| `not_unlocked` | The part of the game is still locked (AG1.2). |
| `unit_limit` | It would break the unit limits (U2.2, U2.3). |
| `strength_too_low` | The attacked unit's Strength is not lower (C2.3). |
| `no_enemy_there` | No unit or settlement of another tribe is there. |
| `holding_places_full` | All holding places are full (D3.2). |
| `card_not_available` | The card is not in the row, or cannot be stolen (D4.1). |
| `discovery_not_held` | The discovery is not on a card the player holds, or is already learned. |
| `nothing_to_master` | The discovery, card or age needs no mastering, or is already mastered (A2.3). |
| `limit_reached` | An ability, tradition, spirit guidance, domestication or trade is used up for the turn or the game, or the tribe has no exhaustion counter left (W4.1). |
| `out_of_trade_range` | No [Human] of the two tribes is within trade range (TR1.2, TR1.3). |
| `cannot_build_here` | The hex breaks ST1.1, W4.2 or ST3.2, or has no settlement to upgrade. |
| `piece_in_use` | The tribe already has a settlement of that level (ST2.3). |
| `box_marked` | The experience box is marked (TB5.4), or no box is marked to clear. |
| `invalid_choice` | The choice, path or option is not one of those allowed, or an order does not name each of the tribe's units and settlements once (UI2.7). |
| `pool_full` | `make_room` names a resource the tribe does not hold. |

## Checking the harness itself

`npm run harness:check` checks the harness files before any code exists, and regenerates
`coverage.md`. It reports every problem with its file and scenario name, and fails when:

- a YAML file cannot be read
- a scenario does not match `scenario-format.yaml`
- a field of the format is not explained in this file
- two scenarios in one file have the same name
- a scenario covers a rule that does not exist
- a scenario, invariant or budget is not on `required.yaml`, or `required.yaml` names one that
  does not exist, or names a phase that is not in the phase table
- a rule has no scenario and no approved exception
- a project check in `tools/harness-check/PROJECT_HARNESS_CHECKS.ts` finds a problem

## What must pass: `required.yaml`

`required.yaml` lists what must pass, in three lists:

- `scenarios`: per scenario file (named without `.yaml`), the exact names of its scenarios
- `invariants`: ids from `invariants.yaml`
- `budgets`: ids from `budgets.yaml`

Every scenario, invariant and budget is on the list from the moment it is written. An entry may
name the plan phase that makes it pass, as a quoted phase number from the phase table in
`docs/plan/README.md`; an entry without one must always pass:

```yaml
scenarios:
  combat:
    phase: "05"
    names:
      - "A warrior attacks a unit on a neighbouring hex"
      - { name: "A hunt fails", phase: "06" }
invariants:
  - { id: unit-limits, phase: "05" }
budgets: []
```

What must pass now follows from each entry's phase and that phase's status
(`kit/process/plan.md`, "How scenarios, invariants and budgets are tracked"). Names leave the
list, and entries move to a later phase, only with the owner's approval.

## What passing means

Dawn of Man passes the harness when all of these are true:

0. `npm run harness:check` reports no problems.
1. Every scenario in `scenarios/` that is required now passes; when every phase is done, that
   is every scenario. Scenarios in `scenarios/proposed/` do not count until the owner accepts
   them.
2. Every invariant that is required now holds.
3. Every budget that is required now is met.
4. Every rule in the spec is covered by at least one scenario, or is marked by the owner as
   checked another way.

## The harness runner

`npm run harness` runs everything and writes `report.html`; `npm run harness:phase-end` does
the same as a phase-end run (`KIT_HARNESS_RUN=phase-end`), which also requires the phase in
progress. Both run the command in `kit.json` `harness.command`, usually a test file that calls
the kit's runner (`kit/tools/harness-runner/runHarness.ts`) and expects no problems.

The kit's runner reads the scenarios, takes what must pass now from `required.yaml` and the
phase table, runs each scenario through the first driver that handles all of its fields and
steps, and judges and reports the result. The project gives it, in one `HarnessSetup`:

- **Drivers:** each names the `given` and `then` fields and the steps it handles, and starts a
  session that runs the steps and reads the results. A scenario no driver can run yet is "not
  yet", with what is missing.
- **Budget limits:** the number each measured budget must not exceed, and the budgets checked
  by another tool (with where).
- **Steady budgets:** wall-clock budgets measured over repeated rounds, keeping each sample's
  fastest value (TE-09).
- **Project checks:** a function that runs the simulator and any other checks, and returns the
  invariants it checked, its budget measurements, its problems and extra report sections.

A required invariant or budget without a check, a required scenario that cannot run yet, and
anything that fails is a problem.
