import type { UpkeepPartName } from "./UpkeepPartName";

export const UPKEEP_PER_PART: Readonly<Record<UpkeepPartName, number>> = {
  "units beyond the first 2": 2,
  Warrior: 1,
  Leader: 3,
  "first settlement": 3,
  "further settlements": 1,
  village: 3,
  city: 5,
  Strength: 1,
  traditions: 1,
  "the tradition Trade range": 1,
  ages: -1,
  domestications: -3,
  "spirit guidances": -1,
  "the experience box 10": -1,
  discoveries: -1,
};
