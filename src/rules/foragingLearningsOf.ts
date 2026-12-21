import type { ForagingLearning } from "../shared/ForagingLearning";
import { hexMatchText } from "./hexMatchText";
import type { NamedTechEffect } from "./NamedTechEffect";
import { sumOfHexEffects } from "./sumOfHexEffects";

function withForageBonus(
  learnings: ReadonlyArray<ForagingLearning>,
  { tech, effect }: NamedTechEffect,
): ReadonlyArray<ForagingLearning> {
  if (effect.kind !== "forage_bonus") {
    return learnings;
  }
  const hexes = hexMatchText(effect.hexes);
  const connectedTo = effect.connectedTo === null ? null : hexMatchText(effect.connectedTo);
  const found = learnings.find(
    (learning) => learning.hexes === hexes && learning.connectedTo === connectedTo,
  );
  return found === undefined
    ? [...learnings, { hexes, connectedTo, gain: effect.gain, from: [tech] }]
    : learnings.map((learning) =>
        learning === found
          ? {
              ...found,
              gain: sumOfHexEffects([found.gain, effect.gain]),
              from: [...found.from, tech],
            }
          : learning,
      );
}

export function foragingLearningsOf(
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<ForagingLearning> {
  return named.reduce<ReadonlyArray<ForagingLearning>>(withForageBonus, []);
}
