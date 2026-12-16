import type { HexEffect } from "../shared/HexEffect";
import type { SpiritGuidance } from "../shared/SpiritGuidance";

export const SPIRIT_GUIDANCE_PRICES: Readonly<Record<SpiritGuidance, HexEffect>> = {
  1: { Health: -4 },
  2: { Health: -6 },
  3: { Health: -8 },
  4: { Food: -9 },
  5: { Opportunity: -4 },
  6: { Culture: -4 },
  7: { Skill: -3 },
  8: { Morale: -3 },
  9: { Birth: -1 },
  10: { Birth: -2 },
  11: { Production: -1 },
};
