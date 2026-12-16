import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { ActingUnit } from "./ActingUnit";
import type { AttackAction } from "./AttackAction";
import type { AttackTarget } from "./AttackTarget";
import { combatStrengthOf } from "./combatStrengthOf";
import { findActingUnit } from "./findActingUnit";
import { findOtherSettlementOwner } from "./findOtherSettlementOwner";
import { findLandEntryRejection } from "./findLandEntryRejection";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { payAttackCost } from "./payAttackCost";
import { resolveAttack } from "./resolveAttack";
import { settlementBonusesOf } from "./settlementBonusesOf";

function findTarget(state: GameState, attack: AttackAction): AttackTarget | undefined {
  const others = state.tribes.filter((tribe) => tribe.seat !== attack.by);
  const defender = others
    .flatMap((tribe) => tribe.units.map((unit) => ({ tribe, defendingUnit: unit })))
    .find(({ defendingUnit }) => defendingUnit.at === attack.to);
  const settlementOwner = findOtherSettlementOwner(state, attack.by, attack.to);
  return defender ?? (settlementOwner === undefined ? undefined : { tribe: settlementOwner, defendingUnit: null });
}

function findConquestRejection(state: GameState, attack: AttackAction): ReasonCode | undefined {
  const isSettlementHex = findOtherSettlementOwner(state, attack.by, attack.to) !== undefined;
  return isSettlementHex === (attack.settlement !== undefined) ? undefined : "invalid_choice";
}

function findMoveRejection(
  state: GameState,
  attack: AttackAction,
  attacker: ActingUnit,
): ReasonCode | undefined {
  const landRejection = findLandEntryRejection(state, {
    tribe: attacker.tribe,
    from: attack.from,
    to: attack.to,
  });
  if (landRejection !== undefined) {
    return landRejection;
  }
  return attacker.unit.movesUsed >= MOVES_PER_TURN[attacker.unit.kind] ? "no_move_left" : undefined;
}

function defenceStrengthOf(state: GameState, attack: AttackAction, target: AttackTarget): number {
  return target.defendingUnit === null
    ? settlementBonusesOf(target.tribe, attack.to)
    : combatStrengthOf(state, {
        tribe: target.tribe,
        kind: target.defendingUnit.kind,
        at: attack.to,
        isAttacked: true,
      });
}

function strengthGapOf(state: GameState, attack: AttackAction, attacker: ActingUnit, target: AttackTarget): number {
  const attackerStrength = combatStrengthOf(state, {
    tribe: attacker.tribe,
    kind: attacker.unit.kind,
    at: attack.from,
    isAttacked: false,
  });
  return attackerStrength - defenceStrengthOf(state, attack, target);
}

function findAttackerRejection(attacker: ActingUnit, attack: AttackAction): ReasonCode | undefined {
  if (attacker.unit.kind === "Human") {
    return "no_such_unit";
  }
  return hexDistance(attack.from, attack.to) === 1 ? undefined : "not_neighbouring";
}

export function attackUnit(state: GameState, attack: AttackAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, attack.by, attack.from);
  if (!acting.ok) {
    return acting;
  }
  const attacker = acting.value;
  const target = findTarget(state, attack);
  const rejection =
    findAttackerRejection(attacker, attack) ??
    (target === undefined ? "no_enemy_there" : undefined) ??
    findConquestRejection(state, attack) ??
    findMoveRejection(state, attack, attacker);
  if (rejection !== undefined || target === undefined) {
    return { ok: false, error: rejection ?? "no_enemy_there" };
  }
  const strengthGap = strengthGapOf(state, attack, attacker, target);
  if (strengthGap <= 0) {
    return { ok: false, error: "strength_too_low" };
  }
  return payAttackCost(attacker.tribe, attack).ok
    ? resolveAttack(state, attack, target, strengthGap)
    : { ok: false, error: "cannot_pay" };
}
