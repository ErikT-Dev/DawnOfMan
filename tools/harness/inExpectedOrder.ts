export function inExpectedOrder(
  actual: ReadonlyArray<string>,
  expected: ReadonlyArray<string>,
): ReadonlyArray<string> {
  const isSameGroup = JSON.stringify([...actual].sort()) === JSON.stringify([...expected].sort());
  return isSameGroup ? expected : actual;
}
