import type { SettlementLevel } from "../shared/SettlementLevel";
import type { AttackAction } from "./AttackAction";
import { findOtherSettlementOwner } from "./findOtherSettlementOwner";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";
import { updateTribe } from "./updateTribe";

function withSettlementLost(tribe: Tribe, attack: AttackAction, level: SettlementLevel): Tribe {
  return {
    ...tribe,
    settlements: tribe.settlements.filter((settlement) => settlement.at !== attack.to),
    lostSettlements: tribe.lostSettlements.includes(level)
      ? tribe.lostSettlements
      : [...tribe.lostSettlements, level],
  };
}

function withSettlementTaken(tribe: Tribe, attack: AttackAction, level: SettlementLevel): Tribe {
  const hasPieceOfLevel = tribe.settlements.some((settlement) => settlement.level === level);
  if (attack.settlement !== "take" || hasPieceOfLevel) {
    return tribe;
  }
  return {
    ...tribe,
    settlements: [...tribe.settlements, { level, at: attack.to }],
    lostSettlements: tribe.lostSettlements.filter((lost) => lost !== level),
  };
}

export function conquerSettlement(state: GameState, attack: AttackAction): GameState {
  const owner = findOtherSettlementOwner(state, attack.by, attack.to);
  const conquered = owner?.settlements.find((settlement) => settlement.at === attack.to);
  if (owner === undefined || conquered === undefined) {
    return state;
  }
  const lost = updateTribe(state, owner.seat, (tribe) => withSettlementLost(tribe, attack, conquered.level));
  return updateTribe(lost, attack.by, (tribe) => withSettlementTaken(tribe, attack, conquered.level));
}
