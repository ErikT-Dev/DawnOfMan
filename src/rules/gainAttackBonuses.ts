import type { HexKey } from "../shared/HexKey";
import { ATTACK_EXPERIENCE } from "./ATTACK_EXPERIENCE";
import { gainAbilityGain } from "./gainAbilityGain";
import { gainExperience } from "./gainExperience";
import { isHexConnectedTo } from "./isHexConnectedTo";
import type { MapHex } from "./MapHex";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function isConnectedToHomeTerrain(tribe: Tribe, hexes: ReadonlyArray<MapHex>, at: HexKey): boolean {
  const hex = hexes.find((candidate) => candidate.at === at);
  return hex !== undefined && isHexConnectedTo(tribe, hex, hexes, { kind: "home_terrain" });
}

export function gainAttackBonuses(tribe: Tribe, hexes: ReadonlyArray<MapHex>, attackedFrom: HexKey): Tribe {
  const effects = techEffectsOf(tribe);
  const isNearHomeTerrain = isConnectedToHomeTerrain(tribe, hexes, attackedFrom);
  const extraExperience = effects.reduce(
    (total, effect) =>
      effect.kind === "attack_experience" && (!effect.isNearHomeTerrain || isNearHomeTerrain)
        ? total + effect.amount
        : total,
    0,
  );
  return effects.reduce((gained, effect) => {
    if (effect.kind !== "action_bonus" || effect.action !== "Attack") {
      return gained;
    }
    const withGain = gainAbilityGain(gained, effect.gain, undefined);
    return withGain.ok ? withGain.value : gained;
  }, gainExperience(tribe, ATTACK_EXPERIENCE + extraExperience));
}
