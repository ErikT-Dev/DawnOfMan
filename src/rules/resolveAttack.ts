import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import type { ActingUnit } from "./ActingUnit";
import { ATTACK_COST } from "./ATTACK_COST";
import { ATTACK_EXPERIENCE } from "./ATTACK_EXPERIENCE";
import type { AttackAction } from "./AttackAction";
import { escapeAttackedUnit } from "./escapeAttackedUnit";
import { forageHexForTribe } from "./forageHexForTribe";
import { gainExperience } from "./gainExperience";
import type { GameState } from "./GameState";
import { HEALTH_AFTER_UNIT_LOSS } from "./HEALTH_AFTER_UNIT_LOSS";
import { loseHealth } from "./loseHealth";
import { tapUnit } from "./tapUnit";
import type { Tribe } from "./Tribe";

const FORAGE_SKIPPED_BY: ReadonlyArray<ReasonCode> = ["cannot_forage", "cannot_pay"];

function withTribe(state: GameState, seat: Seat, change: (tribe: Tribe) => Tribe): GameState {
  return {
    ...state,
    tribes: state.tribes.map((tribe) => (tribe.seat === seat ? change(tribe) : tribe)),
  };
}

function paidAndMoved(tribe: Tribe, attack: AttackAction): Tribe {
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
    units: tribe.units.map((unit) =>
      unit.at === attack.from ? { ...unit, at: attack.to, movesUsed: unit.movesUsed + 1 } : unit,
    ),
  };
}

function woundedTribe(tribe: Tribe, strengthGap: number): Tribe {
  const wounded = loseHealth(tribe, strengthGap);
  return wounded.health > 0 ? wounded : { ...wounded, health: HEALTH_AFTER_UNIT_LOSS };
}

function withUnitLossDue(state: GameState, seat: Seat): GameState {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  const hasUnitToLose = tribe !== undefined && tribe.units.length > 1;
  return hasUnitToLose && state.waitingChoice === null
    ? { ...state, waitingChoice: { kind: "lose_unit", by: seat } }
    : state;
}

export function resolveAttack(
  state: GameState,
  attack: AttackAction,
  defender: ActingUnit,
  strengthGap: number,
): Result<GameState, ReasonCode> {
  const defenderSeat = defender.tribe.seat;
  const isUnitLossDue = defender.tribe.health <= strengthGap;
  const wounded = withTribe(state, defenderSeat, (tribe) => woundedTribe(tribe, strengthGap));
  const escaped = escapeAttackedUnit(wounded, defenderSeat, attack.to, attack.from);
  const moved = withTribe(escaped, attack.by, (tribe) => paidAndMoved(tribe, attack));
  const foraged = forageHexForTribe(moved, attack.by, attack.to, attack.makeRoom);
  if (!foraged.ok && !FORAGE_SKIPPED_BY.includes(foraged.error)) {
    return foraged;
  }
  const attacked = withTribe(foraged.ok ? foraged.value : moved, attack.by, (tribe) =>
    gainExperience(tapUnit(tribe, attack.to), ATTACK_EXPERIENCE),
  );
  return { ok: true, value: isUnitLossDue ? withUnitLossDue(attacked, defenderSeat) : attacked };
}
