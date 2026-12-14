import type { HexEffectName } from "./HexEffectName";

export type HexEffect = Readonly<Partial<Record<HexEffectName, number>>>;
