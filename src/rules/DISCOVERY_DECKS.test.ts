import { describe, expect, it } from "vitest";
import { readYamlList } from "../../tools/rulebook/readYamlList.ts";
import { DISCOVERY_DECKS } from "./DISCOVERY_DECKS";

function techNamesOf(techs: unknown): ReadonlyArray<unknown> {
  return Array.isArray(techs)
    ? techs.map((tech: unknown) =>
        typeof tech === "object" && tech !== null && "name" in tech ? tech.name : undefined,
      )
    : [];
}

describe("DISCOVERY_DECKS", () => {
  it("holds the number, age and tech names of every card in the card data", () => {
    const fromData = readYamlList("harness/spec/data/cards.yaml", "cards").map((entry) => ({
      card: entry["card"],
      age: entry["age"],
      techs: techNamesOf(entry["techs"]),
    }));
    const inDecks: Array<{ card: number; age: number; techs: ReadonlyArray<string> }> = DISCOVERY_DECKS.flatMap((deck, age) =>
      deck.map(({ card, techs }) => ({ card, age, techs })),
    );
    inDecks.sort((first, second) => first.card - second.card);
    expect(inDecks).toEqual(fromData);
  });
});
