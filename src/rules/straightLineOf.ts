import type { HexKey } from "../shared/HexKey";
import { axialOf } from "./axialOf";
import type { EscapePath } from "./EscapePath";

export function straightLineOf(from: HexKey, first: HexKey): EscapePath {
  const [fromQ, fromR] = axialOf(from);
  const [firstQ, firstR] = axialOf(first);
  return [first, `${2 * firstQ - fromQ},${2 * firstR - fromR}`];
}
