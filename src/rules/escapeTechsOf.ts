import type { HexEffect } from "../shared/HexEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

type EscapeTechs = {
  readonly canChooseDirection: boolean;
  readonly hasExtraHex: boolean;
  readonly gains: ReadonlyArray<HexEffect>;
};

export function escapeTechsOf(tribe: Tribe): EscapeTechs {
  const effects = techEffectsOf(tribe);
  const gains = effects.flatMap((effect) => (effect.kind === "escape_extra_hex" ? [effect.gain] : []));
  return {
    canChooseDirection: effects.some((effect) => effect.kind === "escape_direction"),
    hasExtraHex: gains.length > 0,
    gains,
  };
}
