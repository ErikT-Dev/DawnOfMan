import type { AttackAwaitingEscape } from "./AttackAwaitingEscape";
import { conquerSettlement } from "./conquerSettlement";
import { forageHexForTribe } from "./forageHexForTribe";
import { gainAttackBonuses } from "./gainAttackBonuses";
import type { GameState } from "./GameState";
import { moveAttacker } from "./moveAttacker";
import { tapUnit } from "./tapUnit";
import { updateTribe } from "./updateTribe";
import { unitLossOf } from "./unitLossOf";

export function finishAttack(state: GameState, awaiting: AttackAwaitingEscape): GameState {
  const { attack } = awaiting;
  const moved = moveAttacker(
    { ...state, waitingChoice: null, attackAwaitingEscape: null },
    attack,
  );
  const foraged = forageHexForTribe(moved, attack.by, attack.to, attack);
  const attacked = conquerSettlement(
    updateTribe(foraged.ok ? foraged.value : moved, attack.by, (tribe) =>
      gainAttackBonuses(tapUnit(tribe, attack.to), state.hexes, attack.from),
    ),
    attack,
  );
  const choicesDue = [
    unitLossOf(attacked, awaiting.attackedSeat, awaiting.isUnitLossDue),
    unitLossOf(attacked, attack.by, awaiting.isAttackerUnitLossDue),
    attacked.waitingChoice,
  ].filter((choice) => choice !== null);
  const [firstChoice = null, ...laterChoices] = choicesDue;
  return {
    ...attacked,
    waitingChoice: firstChoice,
    queuedChoices: [...attacked.queuedChoices, ...laterChoices],
  };
}
