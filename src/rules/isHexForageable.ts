import type { EventCard } from "../shared/EventCard";
import { isEventSpotHex } from "./isEventSpotHex";
import type { MapHex } from "./MapHex";

export function isHexForageable(hex: MapHex, events: ReadonlyArray<EventCard>): boolean {
  return (
    hex.forage !== "None" &&
    hex.exhaustedBy === null &&
    !hex.isRecovered &&
    !isEventSpotHex(events, "Inhospitable", hex)
  );
}
