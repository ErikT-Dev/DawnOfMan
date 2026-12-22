import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

type DomesticationBonus = { readonly range: number; readonly productionLess: number };

export function domesticationBonusOf(tribe: Pick<Tribe, "cards" | "complete">): DomesticationBonus {
  return techEffectsOf(tribe).reduce(
    (bonus, effect) =>
      effect.kind === "domestication"
        ? {
            range: bonus.range + effect.range,
            productionLess: bonus.productionLess + effect.productionLess,
          }
        : bonus,
    { range: 0, productionLess: 0 },
  );
}
