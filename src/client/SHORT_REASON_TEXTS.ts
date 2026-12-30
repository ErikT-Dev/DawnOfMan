import type { RefusalReason } from "../shared/RefusalReason";
import { REASON_TEXTS } from "./REASON_TEXTS";

export const SHORT_REASON_TEXTS: Readonly<Record<RefusalReason, string>> = {
  ...REASON_TEXTS,
  not_your_turn: "It is not your turn.",
  choice_waiting: "A scouting or a choice must be finished first.",
  unit_tapped: "This unit is tapped.",
  unit_just_created: "This unit was created this turn.",
  no_move_left: "This unit has used its moves this turn.",
  not_unlocked: "Your tribe has not unlocked this yet.",
  limit_reached: "The limit for this is reached.",
  piece_in_use: "Your tribe already has a settlement of that level.",
  not_a_food_hex: "Only possible on a Food tile.",
  no_target: "There is nothing to use this on.",
};
