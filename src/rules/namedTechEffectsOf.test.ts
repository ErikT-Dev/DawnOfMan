import { describe, expect, it } from "vitest";
import { cardTechsOf } from "../shared/cardTechsOf";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import type { HeldCard } from "../shared/HeldCard";
import { effectTextsOfTech } from "./effectTextsOfTech";
import type { NamedTechEffect } from "./NamedTechEffect";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import { readTechEffect } from "./readTechEffect";
import { resolveBrackets } from "./resolveBrackets";

const MASTERINGS = [0, 1, 2];

function readOneByOne(cards: ReadonlyArray<HeldCard>): ReadonlyArray<NamedTechEffect> {
  const texts = cards.flatMap((held) =>
    cardTechsOf(held.card).flatMap((tech) =>
      effectTextsOfTech(tech, held).map((text) => ({ tech: tech.name, text })),
    ),
  );
  const resolved = resolveBrackets(texts.map(({ text }) => text));
  return texts.flatMap(({ tech }, index) => {
    const text = resolved[index] ?? "";
    return (readTechEffect(text) ?? []).map((effect) => ({ tech, text, effect }));
  });
}

function heldCards(optionIndex: number, masterings: number): ReadonlyArray<HeldCard> {
  return DISCOVERY_CARDS.map(({ card, techs }) => ({
    card,
    discovered: techs.map(({ name }) => name),
    mastered: techs.flatMap(({ name }) => Array.from({ length: masterings }, () => name)),
    chosen: Object.fromEntries(
      techs.flatMap(({ name, effect }) => {
        const option = choiceOptionsOf(effect)[optionIndex];
        return option === undefined ? [] : [[name, option]];
      }),
    ),
  }));
}

describe("namedTechEffectsOf", () => {
  it.each(MASTERINGS)("reads all cards together as it reads their texts, mastered %i times", (masterings) => {
    [0, 1, 2].forEach((optionIndex) => {
      const cards = heldCards(optionIndex, masterings);
      expect(namedTechEffectsOf({ cards, complete: [] })).toEqual(readOneByOne(cards));
    });
  });

  it.each([0, 1, 2])("reads all cards with only discovery %i of each mastered", (masteredIndex) => {
    [0, 1].forEach((optionIndex) => {
      const cards = heldCards(optionIndex, 0).map((held) => ({
        ...held,
        mastered: held.discovered.slice(masteredIndex, masteredIndex + 1),
      }));
      expect(namedTechEffectsOf({ cards, complete: [] })).toEqual(readOneByOne(cards));
    });
  });

  it("reads only the discoveries made on a card", () => {
    const cards = heldCards(0, 0).map((held) => ({
      ...held,
      discovered: held.discovered.slice(1, 2),
    }));
    expect(namedTechEffectsOf({ cards: [], complete: cards })).toEqual(readOneByOne(cards));
  });
});
