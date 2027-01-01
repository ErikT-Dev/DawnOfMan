import type { HexEffect } from "../shared/HexEffect";
import type { Tradition } from "../shared/Tradition";
import { TRADITION_COST } from "../shared/TRADITION_COST";
import { TRADITION_EXTRA_COSTS } from "../shared/TRADITION_EXTRA_COSTS";

export function traditionCostOf(tradition: Tradition): HexEffect {
  return { ...TRADITION_COST, ...TRADITION_EXTRA_COSTS[tradition] };
}
