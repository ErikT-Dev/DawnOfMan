import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

function deckForThen(cards: ReadonlyArray<number> | number | undefined, expected: unknown): unknown {
  if (cards === undefined) {
    return undefined;
  }
  if (typeof cards === "number") {
    return { left: cards };
  }
  return Array.isArray(expected) ? cards : { left: cards.length };
}

export function decksForThen(
  decks: ReadonlyArray<ReadonlyArray<number> | number>,
  expected: unknown,
): Readonly<Record<string, unknown>> {
  const expectedDecks = isRecord(expected) ? expected : {};
  return Object.fromEntries(
    Object.entries(expectedDecks).map(([age, expectedDeck]) => [
      age,
      deckForThen(decks[Number(age)], expectedDeck),
    ]),
  );
}
