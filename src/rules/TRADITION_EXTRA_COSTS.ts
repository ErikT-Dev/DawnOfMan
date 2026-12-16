import type { HexEffect } from "../shared/HexEffect";
import type { Tradition } from "../shared/Tradition";

export const TRADITION_EXTRA_COSTS: Readonly<Partial<Record<Tradition, HexEffect>>> = {
  "Free exhaustion": { Opportunity: -6 },
  "Free recovery": { Culture: -6 },
};
