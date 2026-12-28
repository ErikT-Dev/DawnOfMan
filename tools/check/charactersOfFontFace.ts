const UNICODE_RANGE = /unicode-range:([^;]+);/u;
const RANGE = /U\+([\da-f]+)(?:-([\da-f]+))?/giu;

export function charactersOfFontFace(css: string): ReadonlyArray<string> {
  const listed = UNICODE_RANGE.exec(css)?.[1] ?? "";
  return [...listed.matchAll(RANGE)].flatMap(([, from = "", to = from]) => {
    const first = Number.parseInt(from, 16);
    const last = Number.parseInt(to, 16);
    return Array.from({ length: last - first + 1 }, (unused, step) =>
      String.fromCodePoint(first + step),
    );
  });
}
