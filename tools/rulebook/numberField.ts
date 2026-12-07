export function numberField(entry: Readonly<Record<string, unknown>>, key: string): number {
  const value = entry[key];
  if (typeof value !== "number") {
    throw new Error(`Expected a number in the field ${key}`);
  }
  return value;
}
