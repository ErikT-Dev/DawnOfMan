import type { ForageBonusLine } from "./ForageBonusLine";
import type { HexMatch } from "./HexMatch";
import { hexMatchText } from "./hexMatchText";
import type { NamedTechEffect } from "./NamedTechEffect";
import { sumOfHexEffects } from "./sumOfHexEffects";

function isSameMatch(first: HexMatch | null, second: HexMatch | null): boolean {
  return first === null || second === null
    ? first === second
    : hexMatchText(first) === hexMatchText(second);
}

function withForageBonus(
  lines: ReadonlyArray<ForageBonusLine>,
  { tech, effect }: NamedTechEffect,
): ReadonlyArray<ForageBonusLine> {
  if (effect.kind !== "forage_bonus") {
    return lines;
  }
  const { hexes, connectedTo, gain } = effect;
  const found = lines.find(
    (line) => isSameMatch(line.hexes, hexes) && isSameMatch(line.connectedTo, connectedTo),
  );
  return found === undefined
    ? [...lines, { hexes, connectedTo, gain, from: [tech] }]
    : lines.map((line) =>
        line === found
          ? { ...found, gain: sumOfHexEffects([found.gain, gain]), from: [...found.from, tech] }
          : line,
      );
}

export function forageBonusLinesOf(
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<ForageBonusLine> {
  return named.reduce<ReadonlyArray<ForageBonusLine>>(withForageBonus, []);
}
