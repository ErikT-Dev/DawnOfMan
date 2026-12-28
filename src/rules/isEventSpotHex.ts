import type { EventCard } from "../shared/EventCard";
import type { EventSpot } from "../shared/EventSpot";
import { eventSpotOf } from "./eventSpotOf";
import type { MapHex } from "./MapHex";

export function isEventSpotHex(
  events: ReadonlyArray<EventCard>,
  spot: EventSpot,
  hex: Pick<MapHex, "land" | "extra">,
): boolean {
  return eventSpotOf(events, hex) === spot;
}
