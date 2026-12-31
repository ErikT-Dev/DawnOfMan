import type { Domestication } from "../shared/Domestication";
import type { UpkeepPartName } from "../shared/UpkeepPartName";

type UpkeepRowText = {
  readonly part: UpkeepPartName;
  readonly domestication?: Domestication;
  readonly text: string;
};

export const UPKEEP_ROW_TEXTS: ReadonlyArray<UpkeepRowText> = [
  { part: "units beyond the first 2", text: "Each unit after the first 2" },
  { part: "Warrior", text: "Each Warrior" },
  { part: "Leader", text: "A Leader" },
  { part: "first settlement", text: "The first settlement" },
  { part: "further settlements", text: "Each further settlement" },
  { part: "village", text: "Each village" },
  { part: "city", text: "Each city" },
  { part: "Strength", text: "Every 4 Strength" },
  { part: "traditions", text: "Each tradition" },
  { part: "the tradition Trade range", text: "The tradition Trade range, on top" },
  { part: "domestications", domestication: "animals", text: "Domesticated animals" },
  { part: "domestications", domestication: "grains", text: "Domesticated grains" },
  { part: "ages", text: "Each age moved forward" },
  { part: "spirit guidances", text: "Each spirit guidance" },
  { part: "the experience box 10", text: "Each time 10 experience is spent" },
  { part: "discoveries", text: "Each discovery that lowers upkeep" },
];
