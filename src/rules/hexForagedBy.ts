import { HEXES } from "./HEXES";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

function printedBirthHex(): number {
  const birthHex = HEXES.find((hex) => hex.forage === "Birth");
  if (birthHex === undefined) {
    throw new Error("data/hexes.yaml has no Birth hex");
  }
  return birthHex.hex;
}

export function hexForagedBy(tribe: Pick<Tribe, "settlementBirthHex">, hex: MapHex): MapHex {
  return hex.at === tribe.settlementBirthHex
    ? { ...hex, forage: "Birth", hex: printedBirthHex() }
    : hex;
}
