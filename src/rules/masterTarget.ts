import type { MasterTarget } from "../shared/MasterTarget";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import { CRAFT_PER_MASTERING } from "./CRAFT_PER_MASTERING";
import { eventGainsOf } from "./eventGainsOf";
import { gainCraft } from "./gainCraft";
import { gainHexEffects } from "./gainHexEffects";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import { MASTER_COST } from "./MASTER_COST";
import { masteredBy } from "./masteredBy";
import type { Tribe } from "./Tribe";

type MasterAction = Extract<GameAction, { readonly type: "master" }>;

function masteringTribe(tribe: Tribe, target: MasterTarget): Result<Tribe, ReasonCode> {
  const mastered = masteredBy(tribe, target);
  if (mastered === undefined) {
    return { ok: false, error: "nothing_to_master" };
  }
  if (tribe.action < MASTER_COST.action || tribe.resources.Production < MASTER_COST.production) {
    return { ok: false, error: "cannot_pay" };
  }
  const paid = {
    ...mastered,
    action: mastered.action - MASTER_COST.action,
    resources: {
      ...mastered.resources,
      Production: mastered.resources.Production - MASTER_COST.production,
    },
  };
  return gainHexEffects(gainCraft(paid, CRAFT_PER_MASTERING), eventGainsOf(tribe, "mastering"), undefined);
}

export function masterTarget(state: GameState, action: MasterAction): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => masteringTribe(tribe, action.target));
}
