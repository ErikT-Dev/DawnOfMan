import type { PlentyChoice } from "../shared/PlentyChoice";
import { forageEffectOf } from "./forageEffectOf";
import { gainWhatFits } from "./gainWhatFits";
import { hexForagedBy } from "./hexForagedBy";
import type { GameState } from "./GameState";
import { isHexForageable } from "./isHexForageable";
import { isPlentyChoiceHex } from "./isPlentyChoiceHex";
import { payHexCost } from "./payHexCost";
import { plentyGainOf } from "./plentyGainOf";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

const CITY_PLENTY_CHOICE: PlentyChoice = "Food";

export function forageCityHex(tribe: Tribe, state: Pick<GameState, "hexes" | "events">): Tribe {
  const city = tribe.settlements.find((settlement) => settlement.level === "city");
  const mapHex = state.hexes.find((candidate) => candidate.at === city?.at);
  const hex = mapHex === undefined ? undefined : hexForagedBy(tribe, mapHex);
  if (hex === undefined || !isHexForageable(hex, state.events)) {
    return tribe;
  }
  const effect = forageEffectOf(tribe, hex);
  const plentyGain = plentyGainOf(
    state.events,
    hex,
    isPlentyChoiceHex(state.events, hex) ? CITY_PLENTY_CHOICE : undefined,
  );
  const paid = payHexCost(tribe, effect, "cannot_pay");
  return paid.ok && plentyGain.ok
    ? gainWhatFits(paid.value, [
        effect,
        ...techForageGainsOf(tribe, hex, state.hexes),
        plentyGain.value,
      ])
    : tribe;
}
