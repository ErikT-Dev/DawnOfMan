import { eventSpotColourToken } from "./eventSpotColourToken";
import type { GlowingEventSpot } from "./map/events/GlowingEventSpot";

export function eventGlowColourToken(spot: GlowingEventSpot): string {
  return `${eventSpotColourToken(spot)}-glow`;
}
