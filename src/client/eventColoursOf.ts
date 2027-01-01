import type { EventSpot } from "../shared/EventSpot";
import type { EventColours } from "./EventColours";

const EVENT_SPOT_TOKENS: Readonly<Record<EventSpot, string>> = {
  Inhospitable: "--colour-event-inhospitable",
  "Easy going": "--colour-event-easy-going",
  Plenty: "--colour-event-plenty",
};

export function eventColoursOf(spot: EventSpot): EventColours {
  const token = EVENT_SPOT_TOKENS[spot];
  return { "--event-colour": `var(${token})`, "--event-text-colour": `var(${token}-text)` };
}
