import type { EventSpot } from "../../shared/EventSpot";
import type { ExtraType } from "../../shared/ExtraType";
import type { Resource } from "../../shared/Resource";
import type { UnitKind } from "../../shared/UnitKind";

export type GameIconName =
  | UnitKind
  | "Settlement"
  | "Food"
  | "Health"
  | "Action"
  | "Influence"
  | "Strength"
  | Resource
  | ExtraType
  | "Experimenting"
  | EventSpot;
