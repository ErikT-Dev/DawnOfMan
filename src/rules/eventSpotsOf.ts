import type { EventCard } from "../shared/EventCard";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import type { EventSpot } from "../shared/EventSpot";
import { isEventSpotHex } from "./isEventSpotHex";
import type { MapHex } from "./MapHex";

export function eventSpotsOf(
  events: ReadonlyArray<EventCard>,
  hex: Pick<MapHex, "land" | "extra">,
): ReadonlyArray<EventSpot> {
  return EVENT_SPOT_NAMES.filter((spot) => isEventSpotHex(events, spot, hex));
}
