import type { EventSpot } from "../../../shared/EventSpot";

export type GlowingEventSpot = Exclude<EventSpot, "Inhospitable">;
