export function distinctValues<Value extends string>(
  values: ReadonlyArray<Value>,
): ReadonlyArray<Value> {
  return values.filter((value, index) => values.indexOf(value) === index);
}
