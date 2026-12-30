import type { HexEffectName } from "./HexEffectName";

export type PriceNeeded = Readonly<Partial<Record<HexEffectName | "Experience", number>>>;
