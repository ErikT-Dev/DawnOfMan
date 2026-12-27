import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { canTurnInfluenceIntoCraft } from "./canTurnInfluenceIntoCraft";
import { changeTribe } from "./changeTribe";
import { gainCraft } from "./gainCraft";
import type { GameState } from "./GameState";
import type { InfluenceToCraftAction } from "./InfluenceToCraftAction";
import { INFLUENCE_TO_CRAFT_COST } from "./INFLUENCE_TO_CRAFT_COST";

export function turnInfluenceIntoCraft(
  state: GameState,
  action: InfluenceToCraftAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) =>
    canTurnInfluenceIntoCraft(tribe)
      ? {
          ok: true,
          value: gainCraft({ ...tribe, influence: tribe.influence - INFLUENCE_TO_CRAFT_COST }, 1),
        }
      : { ok: false, error: "cannot_pay" },
  );
}
