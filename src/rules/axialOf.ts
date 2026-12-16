import type { HexKey } from "../shared/HexKey";

export function axialOf(at: HexKey): readonly [number, number] {
  const comma = at.indexOf(",");
  if (comma < 0) {
    return [Number(at), 0];
  }
  const secondComma = at.indexOf(",", comma + 1);
  return [
    Number(at.slice(0, comma)),
    Number(at.slice(comma + 1, secondComma < 0 ? undefined : secondComma)),
  ];
}
