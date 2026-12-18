import type { GameIntent } from "../shared/GameIntent";
import { SPIRIT_GUIDANCE_COST } from "../shared/SPIRIT_GUIDANCE_COST";
import { SPIRIT_GUIDANCE_PRICES } from "../shared/SPIRIT_GUIDANCE_PRICES";
import { SPIRIT_GUIDANCES } from "../shared/SPIRIT_GUIDANCES";
import { TRADITION_COST } from "../shared/TRADITION_COST";
import { TRADITION_EXTRA_COSTS } from "../shared/TRADITION_EXTRA_COSTS";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";

const HIGHEST_UPKEEP_LEVEL_TO_ADOPT = 1;
const INFLUENCE_KEPT_FOR_A_CARD = 1;

function adoptIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.upkeepLevel >= HIGHEST_UPKEEP_LEVEL_TO_ADOPT) {
    return [];
  }
  const home = tribe.units.find((unit) => unit.kind === "Human")?.at;
  return TRADITIONS.filter(
    (tradition) =>
      tribe.traditions[tradition] < TRADITION_TIMES[tradition] &&
      canPayKeepingHealth(tribe, [TRADITION_COST, TRADITION_EXTRA_COSTS[tradition] ?? {}]),
  ).flatMap((tradition): ReadonlyArray<GameIntent> => {
    if (tradition !== "Choose home terrain") {
      return [{ type: "adopt_tradition", tradition }];
    }
    return home === undefined ? [] : [{ type: "adopt_tradition", tradition, at: home }];
  });
}

function spiritGuidanceIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  return SPIRIT_GUIDANCES.filter(
    (number) =>
      !tribe.spiritGuidance.includes(number) &&
      canPayKeepingHealth(tribe, [SPIRIT_GUIDANCE_COST, SPIRIT_GUIDANCE_PRICES[number]]),
  ).map((number): GameIntent => ({ type: "receive_spirit_guidance", number }));
}

export function traditionIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.influence <= INFLUENCE_KEPT_FOR_A_CARD) {
    return [];
  }
  return [...adoptIntents(tribe), ...spiritGuidanceIntents(tribe)];
}
