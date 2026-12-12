import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { HexView } from "../../src/shared/HexView.ts";

function hexForThen(hex: HexView): Readonly<Record<string, unknown>> {
  return hex.kind === "face_up"
    ? { at: hex.at, face_down: false, hex: hex.hex, land: hex.land }
    : { at: hex.at, face_down: true, hex: "hidden", land: "hidden", forage: "hidden" };
}

export function hexesForThen(
  hexes: ReadonlyArray<HexView>,
  expected: unknown,
): ReadonlyArray<unknown> {
  const expectedHexes: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return expectedHexes.map((expectedHex) => {
    const at = isRecord(expectedHex) ? expectedHex["at"] : undefined;
    const hex = hexes.find((candidate) => candidate.at === at);
    return hex === undefined ? undefined : hexForThen(hex);
  });
}
