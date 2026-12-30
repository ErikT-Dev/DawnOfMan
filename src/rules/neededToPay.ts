import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import { costIn } from "./costIn";
import { HEALTH_LEFT_AFTER_PAYING } from "./HEALTH_LEFT_AFTER_PAYING";
import type { Tribe } from "./Tribe";

function isFoodPayable(tribe: Tribe, price: HexEffect): boolean {
  const missingFood = costIn(price, "Food") - tribe.food;
  return (
    missingFood <= 0 ||
    tribe.health - costIn(price, "Health") - missingFood >= HEALTH_LEFT_AFTER_PAYING
  );
}

export function neededToPay(tribe: Tribe, price: HexEffect): HexEffect {
  return Object.fromEntries(
    HEX_EFFECT_NAMES.flatMap((name): ReadonlyArray<readonly [HexEffectName, number]> => {
      const cost = costIn(price, name);
      const needed = name === "Health" ? cost + HEALTH_LEFT_AFTER_PAYING : cost;
      const isPayable =
        name === "Food" ? isFoodPayable(tribe, price) : heldAmountOf(tribe, name) >= needed;
      return cost === 0 || isPayable ? [] : [[name, needed]];
    }),
  );
}
