import type { WaitingChoice } from "../shared/WaitingChoice";
import { ATTACK_EXPERIENCE } from "./ATTACK_EXPERIENCE";
import type { AttackAwaitingEscape } from "./AttackAwaitingEscape";
import { forageHexForTribe } from "./forageHexForTribe";
import { gainExperience } from "./gainExperience";
import type { GameState } from "./GameState";
import { moveAttacker } from "./moveAttacker";
import { tapUnit } from "./tapUnit";
import { updateTribe } from "./updateTribe";

function unitLossOfAttacked(state: GameState, awaiting: AttackAwaitingEscape): WaitingChoice | null {
  const attacked = state.tribes.find((tribe) => tribe.seat === awaiting.attackedSeat);
  const hasUnitToLose = attacked !== undefined && attacked.units.length > 1;
  return awaiting.isUnitLossDue && hasUnitToLose
    ? { kind: "lose_unit", by: awaiting.attackedSeat }
    : null;
}

export function finishAttack(state: GameState, awaiting: AttackAwaitingEscape): GameState {
  const { attack } = awaiting;
  const moved = moveAttacker(
    { ...state, waitingChoice: null, attackAwaitingEscape: null },
    attack,
  );
  const foraged = forageHexForTribe(moved, attack.by, attack.to, attack.makeRoom);
  const attacked = updateTribe(foraged.ok ? foraged.value : moved, attack.by, (tribe) =>
    gainExperience(tapUnit(tribe, attack.to), ATTACK_EXPERIENCE),
  );
  const choicesDue = [unitLossOfAttacked(attacked, awaiting), attacked.waitingChoice].filter(
    (choice) => choice !== null,
  );
  const [firstChoice = null, ...laterChoices] = choicesDue;
  return {
    ...attacked,
    waitingChoice: firstChoice,
    queuedChoices: [...attacked.queuedChoices, ...laterChoices],
  };
}
