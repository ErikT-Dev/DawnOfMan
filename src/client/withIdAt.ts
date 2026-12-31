export function withIdAt(
  order: ReadonlyArray<number>,
  moved: number,
  place: number,
): ReadonlyArray<number> {
  const others = order.filter((id) => id !== moved);
  return others.length === order.length
    ? order
    : [...others.slice(0, place), moved, ...others.slice(place)];
}
