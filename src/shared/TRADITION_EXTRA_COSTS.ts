import type { HexEffect } from "./HexEffect";
import type { Tradition } from "./Tradition";

export const TRADITION_EXTRA_COSTS: Readonly<Partial<Record<Tradition, HexEffect>>> = {
  "Free exhaustion": { Opportunity: -6 },
  "Free recovery": { Culture: -6 },
};
