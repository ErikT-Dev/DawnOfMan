export function textField(entry: Readonly<Record<string, unknown>>, key: string): string {
  const value = entry[key];
  if (typeof value !== "string") {
    throw new Error(`Expected text in the field ${key}`);
  }
  return value;
}
