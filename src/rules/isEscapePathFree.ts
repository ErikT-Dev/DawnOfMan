import type { HexKey } from "../shared/HexKey";
import { findEntryRejection } from "./findEntryRejection";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function isEscapePathFree(
  state: GameState,
  tribe: Tribe,
  from: HexKey,
  path: ReadonlyArray<HexKey>,
): boolean {
  return path.every(
    (to, index) =>
      !path.slice(0, index).includes(to) &&
      to !== from &&
      findEntryRejection(state, { tribe, from: path[index - 1] ?? from, to }) === undefined,
  );
}
