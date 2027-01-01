import type { NamedTechEffect } from "./NamedTechEffect";
import type { TechEffect } from "./TechEffect";

export type CardEffects = {
  readonly named: ReadonlyArray<NamedTechEffect>;
  readonly effects: ReadonlyArray<TechEffect>;
};
