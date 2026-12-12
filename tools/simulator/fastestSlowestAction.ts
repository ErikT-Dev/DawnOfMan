export function fastestSlowestAction(repeats: ReadonlyArray<ReadonlyArray<number>>): number {
  const [first = []] = repeats;
  const fastest = [...first.keys()].map((index) =>
    Math.min(...repeats.map((times) => times[index] ?? Number.POSITIVE_INFINITY)),
  );
  return fastest.length === 0 ? 0 : Math.max(...fastest);
}
