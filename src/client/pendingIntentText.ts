import type { GameIntent } from "../shared/GameIntent";

const PENDING_INTENT_TEXTS: Readonly<Record<GameIntent["type"], string>> = {
  move: "Moving the unit.",
  start_scouting: "Scouting.",
  uncover: "Uncovering the hex.",
  finish_scouting: "Finishing the scouting.",
  create: "Creating a Human.",
  train: "Training the unit.",
  forage: "Foraging the hex.",
  exhaust: "Exhausting the hex.",
  recover: "Recovering the hex.",
  hunt: "Hunting on the hex.",
  attack: "Attacking the unit.",
  trade: "Trading.",
  build: "Building the settlement.",
  upgrade: "Upgrading the settlement.",
  rebuild: "Rebuilding the settlement.",
  domesticate: "Domesticating.",
  adopt_tradition: "Adopting the tradition.",
  receive_spirit_guidance: "Receiving the spirit guidance.",
  take_card: "Taking the card.",
  steal_card: "Stealing the card.",
  discover: "Learning the discovery.",
  master: "Mastering.",
  use_ability: "Using the ability.",
  pay: "Paying for the discovery.",
  choose_later: "Making the choice.",
  influence_to_craft: "Turning Influence into craft.",
  spend_experience: "Spending experience.",
  clear_marks: "Making the experience boxes usable again.",
  make_room: "Making room.",
  lose_unit: "Choosing the unit to lose.",
  escape: "Escaping.",
  change_order: "Changing the order.",
  undo: "Taking back your last action.",
  end_turn: "Ending the turn.",
};

export function pendingIntentText(intent: GameIntent): string {
  return PENDING_INTENT_TEXTS[intent.type];
}
