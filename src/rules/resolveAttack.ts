import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { ActingUnit } from "./ActingUnit";
import { ATTACK_COST } from "./ATTACK_COST";
import type { AttackAction } from "./AttackAction";
import { escapeAttackedUnit } from "./escapeAttackedUnit";
import { forageHexForTribe } from "./forageHexForTribe";
import type { GameState } from "./GameState";
import { HEALTH_AFTER_UNIT_LOSS } from "./HEALTH_AFTER_UNIT_LOSS";
import { loseHealth } from "./loseHealth";
import { moveAttacker } from "./moveAttacker";
import type { Tribe } from "./Tribe";
import { updateTribe } from "./updateTribe";

const FORAGE_SKIPPED_BY: ReadonlyArray<ReasonCode> = ["cannot_forage", "cannot_pay"];

function paidAttack(tribe: Tribe): Tribe {
  const { Opportunity, Skill, Morale } = ATTACK_COST.resources;
  return {
    ...tribe,
    action: tribe.action - ATTACK_COST.action,
    resources: {
      ...tribe.resources,
      Opportunity: tribe.resources.Opportunity - Opportunity,
      Skill: tribe.resources.Skill - Skill,
      Morale: tribe.resources.Morale - Morale,
    },
  };
}

function woundedTribe(tribe: Tribe, strengthGap: number): Tribe {
  const wounded = loseHealth(tribe, strengthGap);
  return wounded.health > 0 ? wounded : { ...wounded, health: HEALTH_AFTER_UNIT_LOSS };
}

function findForageRefusal(state: GameState, attack: AttackAction): ReasonCode | undefined {
  const foraged = forageHexForTribe(moveAttacker(state, attack), attack.by, attack.to, attack.makeRoom);
  return foraged.ok || FORAGE_SKIPPED_BY.includes(foraged.error) ? undefined : foraged.error;
}

export function resolveAttack(
  state: GameState,
  attack: AttackAction,
  defender: ActingUnit,
  strengthGap: number,
): Result<GameState, ReasonCode> {
  const attackedSeat = defender.tribe.seat;
  const paid = updateTribe(state, attack.by, paidAttack);
  const wounded = updateTribe(paid, attackedSeat, (tribe) => woundedTribe(tribe, strengthGap));
  const forageRefusal = findForageRefusal(wounded, attack);
  if (forageRefusal !== undefined) {
    return { ok: false, error: forageRefusal };
  }
  return {
    ok: true,
    value: escapeAttackedUnit(wounded, {
      attack,
      attackedSeat,
      isUnitLossDue: defender.tribe.health <= strengthGap,
    }),
  };
}
