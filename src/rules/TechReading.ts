import type { NamedTechEffect } from "./NamedTechEffect";
import type { TechText } from "./TechText";

export type TechReading = TechText & {
  readonly beforeBrackets: string | undefined;
  readonly firstEffects: ReadonlyArray<NamedTechEffect>;
  readonly laterEffects: ReadonlyArray<NamedTechEffect>;
};
