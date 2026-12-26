import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

type PlacedHex = { readonly at: string };

export function hexesForThen<Hex extends PlacedHex>(
  hexes: ReadonlyArray<Hex>,
  expected: unknown,
  hexForThen: (hex: Hex) => Readonly<Record<string, unknown>>,
  absentHexForThen: (at: unknown) => unknown = () => undefined,
): ReadonlyArray<unknown> {
  const expectedHexes: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return expectedHexes.map((expectedHex) => {
    const at = isRecord(expectedHex) ? expectedHex["at"] : undefined;
    const hex = hexes.find((candidate) => candidate.at === at);
    return hex === undefined ? absentHexForThen(at) : hexForThen(hex);
  });
}
