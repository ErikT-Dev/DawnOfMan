import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { TribeView } from "../shared/TribeView";
import { UPKEEP_LEVEL_BOUNDS } from "../shared/UPKEEP_LEVEL_BOUNDS";
import type { UpkeepTexts } from "./UpkeepTexts";

const EATEN = `${String(FOOD_PER_UNIT)} Food each`;

function boundsText({ upkeep, upkeepLevel }: TribeView): string {
  const { lowest, highest } = UPKEEP_LEVEL_BOUNDS;
  return upkeep.partsAddUpTo === upkeepLevel
    ? ""
    : ` Everything below adds up to ${String(upkeep.partsAddUpTo)}, but the level stays between ${String(lowest)} and ${String(highest)}.`;
}

export function upkeepTextsFor(tribe: TribeView, otherTribe: string | null): UpkeepTexts {
  const bounds = boundsText(tribe);
  return otherTribe === null
    ? {
        explanation: `At the end of every turn your units eat ${EATEN}, and your tribe pays for its upkeep level. For each Food, Culture or Opportunity you cannot pay, you lose 1 Health.`,
        sumHeading: "You pay now:",
        tribeName: "Your tribe",
        trailNote: `Every large point your tribe has reached adds its cost to each turn.${bounds}`,
        tribeHeading: "You",
      }
    : {
        explanation: `At the end of every turn ${otherTribe}'s units eat ${EATEN}, and the tribe pays for its upkeep level. For each Food, Culture or Opportunity it cannot pay, it loses 1 Health.`,
        sumHeading: "It pays now:",
        tribeName: `${otherTribe}'s tribe`,
        trailNote: `Every large point the tribe has reached adds its cost to each turn.${bounds}`,
        tribeHeading: "Tribe",
      };
}
