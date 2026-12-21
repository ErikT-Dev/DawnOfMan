import type { HexEffectName } from "../../shared/HexEffectName";

export type BoardAmount = {
  readonly name: HexEffectName;
  readonly amount: number;
  readonly isImproved: boolean;
};
