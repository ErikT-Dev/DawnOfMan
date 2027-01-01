export function isSameOrder(one: ReadonlyArray<number>, other: ReadonlyArray<number>): boolean {
  return one.length === other.length && one.every((id, index) => id === other[index]);
}
