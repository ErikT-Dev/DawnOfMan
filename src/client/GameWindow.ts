import type { EventSpot } from "../shared/EventSpot";

export type GameWindow =
  | "discoveries"
  | "traditions"
  | "menu"
  | "leave_match"
  | "match_record"
  | "upkeep"
  | "strength"
  | "experience"
  | EventSpot;
