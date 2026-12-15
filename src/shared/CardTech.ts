import type { LockedPart } from "./LockedPart";

export type CardTech = {
  readonly name: string;
  readonly effect: string;
  readonly unlocks: ReadonlyArray<LockedPart>;
};
