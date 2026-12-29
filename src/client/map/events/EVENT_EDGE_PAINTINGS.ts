import type { EventSpot } from "../../../shared/EventSpot";

export const EVENT_EDGE_PAINTINGS: Readonly<Record<Exclude<EventSpot, "Inhospitable">, string>> = {
  "Easy going": "event-edge-easy-going",
  Plenty: "event-edge-plenty",
};
