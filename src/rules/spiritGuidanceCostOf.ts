import type { HexEffect } from "../shared/HexEffect";
import { SPIRIT_GUIDANCE_COST } from "../shared/SPIRIT_GUIDANCE_COST";
import { SPIRIT_GUIDANCE_PRICES } from "../shared/SPIRIT_GUIDANCE_PRICES";
import type { SpiritGuidance } from "../shared/SpiritGuidance";

export function spiritGuidanceCostOf(number: SpiritGuidance): HexEffect {
  return { ...SPIRIT_GUIDANCE_COST, ...SPIRIT_GUIDANCE_PRICES[number] };
}
