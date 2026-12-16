import type { HexKey } from "../shared/HexKey";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { techEffectsOf } from "./techEffectsOf";
import { TRADE_DISTANCE_WITHOUT_RANGE } from "./TRADE_DISTANCE_WITHOUT_RANGE";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";

function humanPlacesOf(tribe: Tribe): ReadonlyArray<HexKey> {
  return tribe.units.filter((unit) => unit.kind === "Human").map((unit) => unit.at);
}

function isConnectedToWaterbody(state: GameState, at: HexKey): boolean {
  return state.hexes.some((hex) => hex.extra === "Waterbody" && hexDistance(hex.at, at) <= 1);
}

export function isInTradeRange(state: GameState, trader: Tribe, partner: Tribe): boolean {
  const effects = techEffectsOf(trader);
  const tradeDistance = effects.reduce(
    (distance, effect) => (effect.kind === "trade_range" ? distance + effect.amount : distance),
    TRADE_DISTANCE_WITHOUT_RANGE + trader.traditions["Trade range"] * TRADITION_EFFECTS.tradeRange,
  );
  const isWaterbodyRange = effects.some((effect) => effect.kind === "waterbody_trade_range");
  const partnerPlaces = humanPlacesOf(partner);
  return humanPlacesOf(trader).some((traderPlace) =>
    partnerPlaces.some(
      (partnerPlace) =>
        hexDistance(traderPlace, partnerPlace) <= tradeDistance ||
        (isWaterbodyRange &&
          isConnectedToWaterbody(state, traderPlace) &&
          isConnectedToWaterbody(state, partnerPlace)),
    ),
  );
}
