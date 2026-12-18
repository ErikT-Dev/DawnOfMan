import type { EventCard } from "../shared/EventCard";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import type { EventSpot } from "../shared/EventSpot";
import type { MapHex } from "./MapHex";

export function isEventSpotHex(
  events: ReadonlyArray<EventCard>,
  spot: EventSpot,
  hex: Pick<MapHex, "land" | "extra">,
): boolean {
  const card = events[EVENT_SPOT_NAMES.indexOf(spot)];
  return card !== undefined && card !== "Empty" && (hex.land === card || hex.extra === card);
}
