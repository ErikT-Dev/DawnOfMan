import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import type { PayAction } from "./PayAction";
import { payHexCost } from "./payHexCost";
import type { Tribe } from "./Tribe";

function purchasingTribe(tribe: Tribe, tech: string): Result<Tribe, ReasonCode> {
  const [purchase] = namedTechEffectsOf(tribe).flatMap(({ tech: name, effect }) =>
    name === tech && effect.kind === "purchase" ? [effect] : [],
  );
  if (purchase === undefined) {
    return { ok: false, error: "invalid_choice" };
  }
  if (tribe.purchases.includes(tech)) {
    return { ok: false, error: "limit_reached" };
  }
  const paid = payHexCost(tribe, purchase.cost);
  return paid.ok ? { ok: true, value: { ...paid.value, purchases: [...tribe.purchases, tech] } } : paid;
}

export function payForTech(state: GameState, action: PayAction): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => purchasingTribe(tribe, action.tech));
}
