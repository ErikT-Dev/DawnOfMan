export function pickOne<T>(choices: ReadonlyArray<T>, random: () => number): T | undefined {
  return choices[Math.floor(random() * choices.length)];
}
