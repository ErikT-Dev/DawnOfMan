import type { EventSpot } from "../shared/EventSpot";

const EVENT_SPOT_TOKENS: Readonly<Record<EventSpot, string>> = {
  Inhospitable: "--colour-event-inhospitable",
  "Easy going": "--colour-event-easy-going",
  Plenty: "--colour-event-plenty",
};

export function eventSpotColourToken(spot: EventSpot): string {
  return EVENT_SPOT_TOKENS[spot];
}
