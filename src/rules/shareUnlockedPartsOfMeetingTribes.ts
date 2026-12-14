import { LOCKED_PARTS } from "../shared/LOCKED_PARTS";
import type { GameState } from "./GameState";
import { isConnectedToUnit } from "./isConnectedToUnit";
import type { Tribe } from "./Tribe";

function haveMet(tribe: Tribe, other: Tribe): boolean {
  return tribe.units.some((unit) => isConnectedToUnit(other, unit.at));
}

function withPartsOfMetTribes(tribe: Tribe, tribes: ReadonlyArray<Tribe>): Tribe {
  const met = tribes.filter((other) => other === tribe || haveMet(tribe, other));
  const unlocked = LOCKED_PARTS.filter((part) =>
    met.some((other) => other.unlocked.includes(part)),
  );
  return unlocked.length === tribe.unlocked.length ? tribe : { ...tribe, unlocked };
}

function sharedUntilNothingChanges(tribes: ReadonlyArray<Tribe>): ReadonlyArray<Tribe> {
  const shared = tribes.map((tribe) => withPartsOfMetTribes(tribe, tribes));
  return shared.every((tribe, index) => tribe === tribes[index])
    ? tribes
    : sharedUntilNothingChanges(shared);
}

export function shareUnlockedPartsOfMeetingTribes(state: GameState): GameState {
  const tribes = sharedUntilNothingChanges(state.tribes);
  return tribes === state.tribes ? state : { ...state, tribes };
}
