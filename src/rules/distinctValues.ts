export function distinctValues(values: ReadonlyArray<string>): ReadonlyArray<string> {
  return values.filter((value, index) => values.indexOf(value) === index);
}
