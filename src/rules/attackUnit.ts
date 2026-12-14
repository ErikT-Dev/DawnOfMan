import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { ActingUnit } from "./ActingUnit";
import { ATTACK_COST } from "./ATTACK_COST";
import type { AttackAction } from "./AttackAction";
import { combatStrengthOf } from "./combatStrengthOf";
import { findActingUnit } from "./findActingUnit";
import { findEntryRejection } from "./findEntryRejection";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { resolveAttack } from "./resolveAttack";
import type { Tribe } from "./Tribe";

function findDefender(state: GameState, attack: AttackAction): ActingUnit | undefined {
  return state.tribes
    .filter((tribe) => tribe.seat !== attack.by)
    .flatMap((tribe) => tribe.units.map((unit) => ({ tribe, unit })))
    .find(({ unit }) => unit.at === attack.to);
}

function canPay(tribe: Tribe): boolean {
  const { Opportunity, Skill, Morale } = ATTACK_COST.resources;
  return (
    tribe.action >= ATTACK_COST.action &&
    tribe.resources.Opportunity >= Opportunity &&
    tribe.resources.Skill >= Skill &&
    tribe.resources.Morale >= Morale
  );
}

function findMoveRejection(
  state: GameState,
  attack: AttackAction,
  attacker: ActingUnit,
): ReasonCode | undefined {
  const entryRejection = findEntryRejection(state, {
    tribe: attacker.tribe,
    from: attack.from,
    to: attack.to,
  });
  if (entryRejection !== undefined && entryRejection !== "hex_occupied") {
    return entryRejection;
  }
  return attacker.unit.movesUsed >= MOVES_PER_TURN[attacker.unit.kind] ? "no_move_left" : undefined;
}

function strengthGapOf(state: GameState, attack: AttackAction, attacker: ActingUnit, defender: ActingUnit): number {
  const attackerStrength = combatStrengthOf(state, {
    tribe: attacker.tribe,
    kind: attacker.unit.kind,
    at: attack.from,
    isAttacked: false,
  });
  const defenderStrength = combatStrengthOf(state, {
    tribe: defender.tribe,
    kind: defender.unit.kind,
    at: attack.to,
    isAttacked: true,
  });
  return attackerStrength - defenderStrength;
}

export function attackUnit(state: GameState, attack: AttackAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, attack.by, attack.from);
  if (!acting.ok) {
    return acting;
  }
  const attacker = acting.value;
  if (attacker.unit.kind === "Human") {
    return { ok: false, error: "no_such_unit" };
  }
  if (hexDistance(attack.from, attack.to) !== 1) {
    return { ok: false, error: "not_neighbouring" };
  }
  const defender = findDefender(state, attack);
  if (defender === undefined) {
    return { ok: false, error: "no_enemy_there" };
  }
  const moveRejection = findMoveRejection(state, attack, attacker);
  if (moveRejection !== undefined) {
    return { ok: false, error: moveRejection };
  }
  const strengthGap = strengthGapOf(state, attack, attacker, defender);
  if (strengthGap <= 0) {
    return { ok: false, error: "strength_too_low" };
  }
  if (!canPay(attacker.tribe)) {
    return { ok: false, error: "cannot_pay" };
  }
  return resolveAttack(state, attack, defender, strengthGap);
}
