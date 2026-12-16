import type { EventCard } from "../shared/EventCard";
import { isEventSpotHex } from "./isEventSpotHex";
import type { MapHex } from "./MapHex";
import { PLENTY_CHOICE_FORAGE_TYPES } from "./PLENTY_CHOICE_FORAGE_TYPES";

export function isPlentyChoiceHex(events: ReadonlyArray<EventCard>, hex: MapHex): boolean {
  return isEventSpotHex(events, "Plenty", hex) && PLENTY_CHOICE_FORAGE_TYPES.includes(hex.forage);
}
