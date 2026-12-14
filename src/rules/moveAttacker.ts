import type { AttackAction } from "./AttackAction";
import type { GameState } from "./GameState";
import { updateTribe } from "./updateTribe";

export function moveAttacker(state: GameState, attack: AttackAction): GameState {
  return updateTribe(state, attack.by, (tribe) => ({
    ...tribe,
    units: tribe.units.map((unit) =>
      unit.at === attack.from ? { ...unit, at: attack.to, movesUsed: unit.movesUsed + 1 } : unit,
    ),
  }));
}
