import type { AbilityView } from "../shared/AbilityView";
import type { ReasonTexts } from "./ReasonTexts";

const USED_THIS_TURN = "Your tribe has used this up for this turn.";
const NO_SETTLEMENT = "Your tribe has no settlement.";

export const ABILITY_REASON_TEXTS: Readonly<Record<AbilityView["kind"], ReasonTexts>> = {
  ability: { limit_reached: USED_THIS_TURN, no_target: NO_SETTLEMENT },
  settlement_hex: { limit_reached: USED_THIS_TURN, no_target: NO_SETTLEMENT },
  tap: {
    unit_tapped: "All of your units that can do this are tapped.",
    no_target: "Your tribe has no unit that can do this.",
  },
  draw: {
    limit_reached: "Your tribe has already drawn this card or traded this turn.",
    card_not_available: "There is no card left to draw.",
  },
  purchase: { limit_reached: "Your tribe has already paid for this." },
  later_choice: { no_target: "No other player has a food type bonus to copy." },
};
