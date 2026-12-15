import type { TechEffect } from "./TechEffect";

export type EffectRule = {
  readonly pattern: string;
  readonly read: (groups: ReadonlyArray<string>) => ReadonlyArray<TechEffect> | undefined;
};
