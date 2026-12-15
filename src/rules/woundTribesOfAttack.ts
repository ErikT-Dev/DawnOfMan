import type { ActingUnit } from "./ActingUnit";
import type { AttackAction } from "./AttackAction";
import { eventGainsOf } from "./eventGainsOf";
import { gainWhatFits } from "./gainWhatFits";
import type { GameState } from "./GameState";
import { HEALTH_AFTER_UNIT_LOSS } from "./HEALTH_AFTER_UNIT_LOSS";
import { loseHealth } from "./loseHealth";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";
import { updateTribe } from "./updateTribe";

type AttackWounds = {
  readonly state: GameState;
  readonly isUnitLossDue: boolean;
  readonly isAttackerUnitLossDue: boolean;
};

function woundedTribe(tribe: Tribe, amount: number): Tribe {
  const wounded = loseHealth(tribe, amount);
  return wounded.health > 0 ? wounded : { ...wounded, health: HEALTH_AFTER_UNIT_LOSS };
}

function extraHealthLossOf(attacker: Tribe): number {
  return techEffectsOf(attacker).reduce(
    (total, effect) => (effect.kind === "attacked_health_loss" ? total + effect.amount : total),
    0,
  );
}

function attackerHealthLossOf(attacked: Tribe): number {
  return techEffectsOf(attacked).reduce(
    (total, effect) => (effect.kind === "attacker_loses_health" ? total + effect.amount : total),
    0,
  );
}

function tribeOf(state: GameState, attack: AttackAction): Tribe {
  const tribe = state.tribes.find((candidate) => candidate.seat === attack.by);
  if (tribe === undefined) {
    throw new Error(`seat ${String(attack.by)} has no tribe`);
  }
  return tribe;
}

export function woundTribesOfAttack(
  state: GameState,
  attack: AttackAction,
  defender: ActingUnit,
  strengthGap: number,
): AttackWounds {
  const attacker = tribeOf(state, attack);
  const healthLoss = strengthGap + extraHealthLossOf(attacker);
  const attackerLoss = attackerHealthLossOf(defender.tribe);
  const wounded = updateTribe(state, defender.tribe.seat, (tribe) =>
    gainWhatFits(woundedTribe(tribe, healthLoss), eventGainsOf(tribe, "attacked")),
  );
  return {
    state: attackerLoss > 0 ? updateTribe(wounded, attack.by, (tribe) => woundedTribe(tribe, attackerLoss)) : wounded,
    isUnitLossDue: defender.tribe.health <= healthLoss,
    isAttackerUnitLossDue: attackerLoss > 0 && attacker.health <= attackerLoss,
  };
}
