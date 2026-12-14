import type { HexKey } from "../shared/HexKey";
import type { EscapePath } from "./EscapePath";
import { straightLineOf } from "./straightLineOf";

export function escapeLineAway(attackerAt: HexKey, at: HexKey): EscapePath {
  const [, firstAway] = straightLineOf(attackerAt, at);
  return straightLineOf(at, firstAway);
}
