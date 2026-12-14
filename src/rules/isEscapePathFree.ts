import type { HexKey } from "../shared/HexKey";
import type { EscapePath } from "./EscapePath";
import { findEntryRejection } from "./findEntryRejection";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";

export function isEscapePathFree(
  state: GameState,
  tribe: Tribe,
  from: HexKey,
  path: EscapePath,
): boolean {
  const [first, second] = path;
  return (
    findEntryRejection(state, { tribe, from, to: first }) === undefined &&
    findEntryRejection(state, { tribe, from: first, to: second }) === undefined
  );
}
