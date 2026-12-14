import { pickOne } from "./pickOne";

type WeightedChoices<T> = {
  readonly weight: number;
  readonly choices: ReadonlyArray<T>;
};

export function pickWeighted<T>(
  groups: ReadonlyArray<WeightedChoices<T>>,
  random: () => number,
): T | undefined {
  const open = groups.filter(({ choices }) => choices.length > 0);
  const total = open.reduce((sum, { weight }) => sum + weight, 0);
  let left = random() * total;
  for (const group of open) {
    left -= group.weight;
    if (left < 0) {
      return pickOne(group.choices, random);
    }
  }
  return pickOne(open.at(-1)?.choices ?? [], random);
}
