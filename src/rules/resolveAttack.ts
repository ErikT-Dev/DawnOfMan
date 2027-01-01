import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AttackAction } from "./AttackAction";
import type { AttackTarget } from "./AttackTarget";
import { changeTribe } from "./changeTribe";
import { escapeAttackedUnit } from "./escapeAttackedUnit";
import { finishAttack } from "./finishAttack";
import { forageHexForTribe } from "./forageHexForTribe";
import type { GameState } from "./GameState";
import { moveAttacker } from "./moveAttacker";
import { attackCostOf } from "./attackCostOf";
import { payHexCost } from "./payHexCost";
import { woundTribesOfAttack } from "./woundTribesOfAttack";

const FORAGE_SKIPPED_BY: ReadonlyArray<ReasonCode> = ["cannot_forage", "cannot_pay"];

function findForageRefusal(state: GameState, attack: AttackAction): ReasonCode | undefined {
  const foraged = forageHexForTribe(
    moveAttacker(state, attack),
    attack.by,
    attack.to,
    attack,
    "cannot_pay",
  );
  return foraged.ok || FORAGE_SKIPPED_BY.includes(foraged.error) ? undefined : foraged.error;
}

function attackPartOf(action: AttackAction): AttackAction {
  const { type, by, from, to, makeRoom, settlement, choice } = action;
  return {
    type,
    by,
    from,
    to,
    ...(makeRoom === undefined ? {} : { makeRoom }),
    ...(settlement === undefined ? {} : { settlement }),
    ...(choice === undefined ? {} : { choice }),
  };
}

export function resolveAttack(
  state: GameState,
  attack: AttackAction,
  target: AttackTarget,
  strengthGap: number,
): Result<GameState, ReasonCode> {
  const paid = changeTribe(state, attack.by, (tribe) => payHexCost(tribe, attackCostOf(attack)));
  if (!paid.ok) {
    return paid;
  }
  const wounds = woundTribesOfAttack(paid.value, attack, target.tribe, strengthGap);
  const forageRefusal = findForageRefusal(wounds.state, attack);
  if (forageRefusal !== undefined) {
    return { ok: false, error: forageRefusal };
  }
  const awaiting = {
    attack: attackPartOf(attack),
    attackedSeat: target.tribe.seat,
    isUnitLossDue: wounds.isUnitLossDue,
    isAttackerUnitLossDue: wounds.isAttackerUnitLossDue,
  };
  return {
    ok: true,
    value:
      target.defendingUnit === null
        ? finishAttack(wounds.state, awaiting)
        : escapeAttackedUnit(wounds.state, awaiting),
  };
}
