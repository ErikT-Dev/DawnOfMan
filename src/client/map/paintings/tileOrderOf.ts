import type { HexKey } from "../../../shared/HexKey";
import { readHexKey } from "../../readHexKey";

const ROW_STEP = 0.004;
const COLUMN_STEP = 0.0002;

export function tileOrderOf(at: HexKey): number {
  const [column, row] = readHexKey(at);
  return row * ROW_STEP + column * COLUMN_STEP;
}
