import type { TechEffect } from "./TechEffect";

export type NamedTechEffect = {
  readonly tech: string;
  readonly effect: TechEffect;
};
