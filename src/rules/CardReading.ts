import type { CardEffects } from "./CardEffects";
import type { TechReading } from "./TechReading";

export type CardReading = {
  readonly readings: ReadonlyArray<TechReading>;
  readonly bracketTexts: ReadonlyArray<string>;
  readonly firstEffects: CardEffects;
  readonly laterEffects: CardEffects;
};
