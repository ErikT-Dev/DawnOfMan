import type { EventCard } from "../shared/EventCard";
import { EVENT_EFFECTS } from "./EVENT_EFFECTS";
import { isEventSpotHex } from "./isEventSpotHex";
import type { MapHex } from "./MapHex";

export function plentyHuntingFoodOf(events: ReadonlyArray<EventCard>, hex: MapHex): number {
  return isEventSpotHex(events, "Plenty", hex) ? EVENT_EFFECTS.plentyHuntingFood : 0;
}
