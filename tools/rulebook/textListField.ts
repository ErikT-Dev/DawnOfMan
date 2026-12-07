export function textListField(
  entry: Readonly<Record<string, unknown>>,
  key: string,
): ReadonlyArray<string> {
  const value = entry[key];
  const texts = Array.isArray(value)
    ? value.filter((item: unknown): item is string => typeof item === "string")
    : undefined;
  if (texts === undefined || !Array.isArray(value) || texts.length !== value.length) {
    throw new Error(`Expected a list of texts in the field ${key}`);
  }
  return texts;
}
