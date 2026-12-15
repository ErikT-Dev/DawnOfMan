import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { ActingUnit } from "./ActingUnit";
import { ATTACK_COST } from "./ATTACK_COST";
import type { AttackAction } from "./AttackAction";
import { escapeAttackedUnit } from "./escapeAttackedUnit";
import { forageHexForTribe } from "./forageHexForTribe";
import type { GameState } from "./GameState";
import { moveAttacker } from "./moveAttacker";
import type { Tribe } from "./Tribe";
import { updateTribe } from "./updateTribe";
import { woundTribesOfAttack } from "./woundTribesOfAttack";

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
  const paid = updateTribe(state, attack.by, paidAttack);
  const wounds = woundTribesOfAttack(paid, attack, defender, strengthGap);
  const forageRefusal = findForageRefusal(wounds.state, attack);
  if (forageRefusal !== undefined) {
    return { ok: false, error: forageRefusal };
  }
  return {
    ok: true,
    value: escapeAttackedUnit(wounds.state, {
      attack,
      attackedSeat: defender.tribe.seat,
      isUnitLossDue: wounds.isUnitLossDue,
      isAttackerUnitLossDue: wounds.isAttackerUnitLossDue,
    }),
  };
}
