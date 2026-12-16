import type { Tradition } from "../shared/Tradition";
import { TRADITION_COST } from "../shared/TRADITION_COST";
import { TRADITION_EXTRA_COSTS } from "../shared/TRADITION_EXTRA_COSTS";
import { hexEffectText } from "./hexEffectText";

export function traditionCostText(tradition: Tradition): string {
  const extra = TRADITION_EXTRA_COSTS[tradition];
  const cost = hexEffectText(TRADITION_COST);
  return extra === undefined ? cost : `${cost}, ${hexEffectText(extra)}`;
}
