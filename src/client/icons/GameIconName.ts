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
  | "Victory points"
  | "End points"
  | "Age"
  | "Upkeep"
  | "Experience"
  | "Craft";
