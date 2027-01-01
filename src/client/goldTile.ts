import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { TileToChoose } from "./TileToChoose";

type TileWords = Pick<TileToChoose, "label" | "action">;

export function goldTile(at: HexKey, words: TileWords, intent: GameIntent): TileToChoose {
  return { at, ...words, tone: "gold", hint: null, step: { kind: "send", intent } };
}
