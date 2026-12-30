import type { ActionChecks } from "../shared/ActionChecks";
import { SPIRIT_GUIDANCES } from "../shared/SPIRIT_GUIDANCES";
import { TRADITIONS } from "../shared/TRADITIONS";
import type { Tradition } from "../shared/Tradition";
import type { ActionAttempt } from "./ActionAttempt";
import { adoptTradition } from "./adoptTradition";
import { checkOfAttempt } from "./checkOfAttempt";
import { checkOfAttempts } from "./checkOfAttempts";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { receiveSpiritGuidance } from "./receiveSpiritGuidance";
import { spiritGuidanceCostOf } from "./spiritGuidanceCostOf";
import { traditionCostOf } from "./traditionCostOf";
import type { Tribe } from "./Tribe";

function traditionAttemptsOf(
  state: GameState,
  tribe: Tribe,
  tradition: Tradition,
): ReadonlyArray<ActionAttempt> {
  const adopting = { type: "adopt_tradition", by: tribe.seat, receivedAt: 0, tradition } as const;
  const units = tradition === "Choose home terrain" ? tribe.units : [];
  const price = traditionCostOf(tradition);
  return [adopting, ...units.map(({ at }) => ({ ...adopting, at }))].map((action) => ({
    result: adoptTradition(state, action),
    price,
  }));
}

export function traditionChecksOf(
  state: GameState,
  tribe: Tribe,
): Pick<ActionChecks, "traditions" | "spiritGuidances"> {
  const by = tribe.seat;
  const turnRefusal = firstRefusalOf([findTurnRejection(state, by)]);
  return {
    traditions: TRADITIONS.map((tradition) => ({
      tradition,
      check:
        turnRefusal ??
        checkOfAttempts(tribe, traditionAttemptsOf(state, tribe, tradition), ["limit_reached"]),
    })),
    spiritGuidances: SPIRIT_GUIDANCES.map((number) => ({
      number,
      check:
        turnRefusal ??
        checkOfAttempt(tribe, {
          result: receiveSpiritGuidance(state, {
            type: "receive_spirit_guidance",
            by,
            receivedAt: 0,
            number,
          }),
          price: spiritGuidanceCostOf(number),
        }),
    })),
  };
}
