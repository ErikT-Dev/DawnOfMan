import { DOMESTICATION_COST } from "../shared/DOMESTICATION_COST";
import type { HexEffect } from "../shared/HexEffect";
import { domesticationBonusOf } from "./domesticationBonusOf";
import type { Tribe } from "./Tribe";

export function domesticationCostOf(tribe: Tribe): HexEffect {
  const { productionLess } = domesticationBonusOf(tribe);
  const production = Math.min(0, (DOMESTICATION_COST.Production ?? 0) + productionLess);
  return { ...DOMESTICATION_COST, Production: production };
}
