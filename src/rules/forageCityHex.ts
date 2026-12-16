import { forageEffectOf } from "./forageEffectOf";
import { gainWhatFits } from "./gainWhatFits";
import type { MapHex } from "./MapHex";
import { payHexCost } from "./payHexCost";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

export function forageCityHex(tribe: Tribe, hexes: ReadonlyArray<MapHex>): Tribe {
  const city = tribe.settlements.find((settlement) => settlement.level === "city");
  const hex = hexes.find((candidate) => candidate.at === city?.at);
  if (hex === undefined || hex.forage === "None" || hex.exhaustedBy !== null || hex.isRecovered) {
    return tribe;
  }
  const effect = forageEffectOf(tribe, hex);
  const paid = payHexCost(tribe, effect);
  return paid.ok ? gainWhatFits(paid.value, [effect, ...techForageGainsOf(tribe, hex, hexes)]) : tribe;
}
