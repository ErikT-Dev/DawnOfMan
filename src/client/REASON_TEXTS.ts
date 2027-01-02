import type { ReasonCode } from "../shared/ReasonCode";

export const REASON_TEXTS: Readonly<Record<ReasonCode, string>> = {
  wrong_protocol_version: "Dawn of Man has been updated. Reload the page.",
  maintenance: "Dawn of Man is closed for maintenance. Try again later.",
  invalid_token: "You are no longer logged in. Log in, or choose a username to play.",
  not_logged_in: "You are not logged in. Choose a username to play.",
  stale_state: "The game had moved on. It now shows the latest state.",
  malformed_message: "The server could not read that request.",
  unknown_action: "The server does not know that request.",
  human_check_failed: "The check that you are a person did not pass. Try again.",
  username_invalid:
    "A username is 3 to 20 letters, digits, spaces, hyphens or underscores, with no space at either end and no two spaces in a row.",
  username_taken: "That username is taken. Choose another one.",
  username_change_too_soon:
    "You can change your username at most 4 times in 7 days. Try again later.",
  unknown_icon: "That picture is not one of the player icons.",
  icon_colors_too_alike: "Those two colours are too alike. Choose colours that differ more.",
  icon_change_too_soon: "You can change your icon at most 10 times in 24 hours. Try again later.",
  email_invalid: "That is not a valid email address.",
  password_invalid: "A password is 8 to 64 characters.",
  login_failed: "The login failed. Check your username or email address and your password.",
  already_registered: "You have already signed up.",
  not_registered: "Only a registered user can do that. Sign up first.",
  email_limit_reached:
    "At most 3 emails a day are sent for an account and to an address. Try again after 00:00 UTC.",
  email_not_sent: "The email could not be sent. Try again later.",
  site_daily_cap: "Daily limit reached, try again after 00:00 UTC.",
  daily_limit_reached: "You have taken 2,000 actions today. Try again after 00:00 UTC.",
  match_start_limit: "You have started 10 matches today. Try again after 00:00 UTC.",
  site_game_limit: "Daily game limit reached, try again after 00:00 UTC.",
  link_expired: "That link has expired or was already used.",
  password_wrong: "That is not the password of this account.",
  room_not_found: "No room has that code.",
  player_not_found: "That player does not exist any more.",
  record_not_found: "There is no match record at that address.",
  room_full: "That room is full.",
  room_not_waiting: "That room is not waiting for players.",
  rejoin_wait:
    "You did not accept the start of a match there. You can join that room again 2 minutes after that.",
  already_busy: "You are already in a room or a match.",
  too_many_unfinished_matches:
    "You already have 3 unfinished matches. Finish or leave one of them first.",
  not_room_owner: "Only the owner of the room can do that.",
  room_too_small: "More players than that are in the room.",
  no_question_open: "There is no question to answer.",
  rematch_not_possible:
    "A rematch needs an ended match, at least 2 players in the room and no rematch already asked.",
  vote_open: "A vote to close the match is already open.",
  vote_limit: "You have already called a vote in this round. You can call one again next round.",
  not_a_player: "You are not a player in that match.",
  not_saved: "The server could not save that. Try again.",
  not_in_room: "You are not in that room.",
  message_empty: "Write a message first.",
  message_too_long:
    "That message is too long. A message is at most 200 characters, fewer when many are emoji.",
  chat_too_fast: "You can send 1 message every 2 seconds.",
  too_fast: "That was too fast. Wait 2 seconds and try again.",
  chat_limit_reached: "You have sent 100 messages in this room and can send no more here.",
  cannot_mute: "You can mute only another player in this room.",
  not_your_turn: "It is not your turn.",
  choice_waiting: "Finish the scouting you have begun first.",
  nothing_to_choose: "There is no scouting under way.",
  cannot_pay: "Your tribe does not hold enough to pay that cost.",
  no_such_unit: "None of your units of the kind that action needs stands there.",
  unit_tapped: "That unit is tapped until your next turn.",
  unit_just_created: "That unit was created this turn: it can move and act from your next turn.",
  unit_limit:
    "A tribe has at most 3 Human, 2 Warrior and 1 Leader, never more Warrior than Human, nor more Leader than Warrior.",
  not_unlocked: "Your tribe has not unlocked that yet.",
  no_move_left: "That unit has used its moves this turn.",
  not_neighbouring:
    "That hex is too far: a unit moves, scouts and attacks only next to itself, a new Human needs two neighbouring parents and a hex next to one of them, and exhausting or recovering needs a hex connected to one of your units.",
  cannot_enter:
    "A unit cannot enter that hex: Mountain Belt never, Sea only once crossing the sea is unlocked, and not from one Waterbody or Mountain hex straight to another.",
  hex_occupied: "Another unit stands on that hex.",
  hex_face_down: "That hex is face down.",
  not_face_down: "Scouting turns up only face-down hexes on the island.",
  cannot_forage: "That hex cannot be foraged.",
  cannot_exhaust: "That hex cannot be exhausted.",
  limit_reached:
    "That is used up: an ability is used only as often each turn as its discovery says; a purchase is paid for once; Gathering's later choice is made once; each draw discovery draws one card a turn, and not once the tribe has traded this turn; the tribe trades with each tribe once a turn, and not once it has drawn a card this turn; or all of the tribe's exhaustion counters are on the map.",
  out_of_trade_range: "No Human of your tribe is within trade range of a Human of that tribe.",
  not_a_food_hex: "That needs a food hex.",
  cannot_hunt: "A Human cannot hunt once its tribe is in age 2.",
  no_enemy_there: "No unit of another tribe stands on that hex.",
  strength_too_low: "A unit can attack only a unit whose Strength is lower than its own.",
  invalid_choice:
    "That is not one of the choices open: answer a choice of yours that waits first; scouting ends only when it has turned up every hex it can, and the unit moves only onto a hex it has just turned up; an escape takes one of the offered paths; recovering needs a hex with an exhaustion counter; a trade is with another tribe in the match, for resources your tribe's discoveries give in trade, each once; Discover learns 1 discovery at a time, with one printed option when it says Choose one; an ability, purchase or later choice is for a discovery of your tribe whose ability, purchase or Gathering is in effect, with one of its printed gains when it offers a choice; a tap ability taps a unit of the kind its discovery names; and Gathering copies one of the discoveries it offers.",
  box_marked: "That experience box is used until you use all again, and that needs a used box.",
  pool_full: "Your pool is full. Choose a resource your tribe holds to give up and make room.",
  card_not_available:
    "That card cannot be taken: a card is taken from the card row, and stolen only from another tribe while none of its discoveries is learned.",
  holding_places_full: "All of your tribe's holding places hold cards that are not complete.",
  discovery_not_held: "That discovery is not one still to learn on a card your tribe holds.",
  cannot_build_here:
    "A settlement is built on a food hex that is not exhausted, with no settlement on it and no village or city on it or next to it; an upgrade needs your tribe's settlement or village on the hex.",
  game_over: "The match is over.",
  out_of_time: "Your time ran out before this arrived.",
  nothing_to_undo: "You have done nothing this turn that can be taken back.",
  undo_revealed: "Your last action revealed something new, so it stays.",
  undo_other_player:
    "Your last action involved another player, or a player has left since, so it stays.",
  piece_in_use:
    "Your tribe already has a settlement of that level: it has one piece of each level.",
  nothing_to_master:
    "That needs no mastering now: a Master discovery is mastered once it is learned, twice only when it says so; a card with no Master discovery once all 3 of its discoveries are learned; and an age once your tribe has reached it, once each.",
};
