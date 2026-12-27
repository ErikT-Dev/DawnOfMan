import { EXTRA_TYPES } from "../../shared/EXTRA_TYPES";
import { RESOURCES } from "../../shared/RESOURCES";
import { UNIT_KINDS } from "../../shared/UNIT_KINDS";
import type { GameIconName } from "./GameIconName";

export const GAME_ICON_NAMES: ReadonlyArray<GameIconName> = [
  ...UNIT_KINDS,
  "Settlement",
  "Food",
  "Health",
  "Action",
  "Influence",
  "Strength",
  ...RESOURCES,
  ...EXTRA_TYPES,
  "Experimenting",
  "Victory points",
  "End points",
  "Age",
  "Upkeep",
  "Experience",
  "Craft",
];
