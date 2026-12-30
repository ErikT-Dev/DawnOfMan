import type { ActionCheck } from "./ActionCheck";
import type { SpiritGuidance } from "./SpiritGuidance";

export type SpiritGuidanceCheck = {
  readonly number: SpiritGuidance;
  readonly check: ActionCheck;
};
