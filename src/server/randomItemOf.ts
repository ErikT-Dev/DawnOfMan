export function randomItemOf<T>(items: readonly [T, ...ReadonlyArray<T>]): T {
  const random = crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
  return items[random % items.length] ?? items[0];
}
