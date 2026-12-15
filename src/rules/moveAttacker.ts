import type { AttackAction } from "./AttackAction";
import type { GameState } from "./GameState";
import { updateTribe } from "./updateTribe";
import { withTurnMove } from "./withTurnMove";

export function moveAttacker(state: GameState, attack: AttackAction): GameState {
  return updateTribe(state, attack.by, (tribe) => {
    const kind = tribe.units.find((unit) => unit.at === attack.from)?.kind ?? "Warrior";
    return withTurnMove(
      {
        ...tribe,
        units: tribe.units.map((unit) =>
          unit.at === attack.from ? { ...unit, at: attack.to, movesUsed: unit.movesUsed + 1 } : unit,
        ),
      },
      { kind, from: attack.from, to: attack.to },
    );
  });
}
