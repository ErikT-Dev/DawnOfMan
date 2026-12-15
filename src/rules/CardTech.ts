import type { LockedPart } from "../shared/LockedPart";

export type CardTech = {
  readonly name: string;
  readonly effect: string;
  readonly unlocks: ReadonlyArray<LockedPart>;
};
