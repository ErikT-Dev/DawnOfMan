import type { ActionChecks } from "../shared/ActionChecks";
import { TAKE_CARD_COST } from "../shared/TAKE_CARD_COST";
import { checkOfAttempt } from "./checkOfAttempt";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { stealCard } from "./stealCard";
import { stealPricesFor } from "./stealPricesFor";
import { takeCard } from "./takeCard";
import type { Tribe } from "./Tribe";

export function cardChecksOf(
  state: GameState,
  tribe: Tribe,
): Pick<ActionChecks, "takeCards" | "stealCards"> {
  const by = tribe.seat;
  const turnRefusal = firstRefusalOf([findTurnRejection(state, by)]);
  return {
    takeCards: state.cardRow.map((card) => ({
      card,
      check:
        turnRefusal ??
        checkOfAttempt(tribe, {
          result: takeCard(state, { type: "take_card", by, card }),
          price: { Influence: -TAKE_CARD_COST.influence },
        }),
    })),
    stealCards: stealPricesFor(by, state.tribes).map(({ card, influence }) => ({
      card,
      check:
        turnRefusal ??
        checkOfAttempt(tribe, {
          result: stealCard(state, { type: "steal_card", by, card }),
          price: { Influence: -influence },
        }),
    })),
  };
}
