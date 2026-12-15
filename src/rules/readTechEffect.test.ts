import { describe, expect, it } from "vitest";
import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";
import { effectTextsOfTech } from "./effectTextsOfTech";
import { readTechEffect } from "./readTechEffect";
import { resolveBrackets } from "./resolveBrackets";

const ALL_TECHS = DISCOVERY_DECKS.flat().flatMap(({ card, techs }) =>
  techs.map((tech) => ({ card, tech })),
);

function textsInEffectOf({
  card,
  tech,
}: {
  readonly card: number;
  readonly tech: CardTech;
}): ReadonlyArray<string> {
  const options = choiceOptionsOf(tech.effect);
  const choices = options.length === 0 ? [{}] : options.map((option) => ({ [tech.name]: option }));
  return choices.flatMap((chosen) => {
    const texts = effectTextsOfTech(tech, {
      card,
      discovered: [tech.name],
      mastered: [tech.name, tech.name],
      chosen,
    });
    return resolveBrackets([...texts, ...texts]);
  });
}

describe("readTechEffect", () => {
  it("reads every one of the 212 different tech texts of the cards into known effects", () => {
    const different = new Set(ALL_TECHS.map(({ tech }) => tech.effect));
    const unread = [...new Set(ALL_TECHS.flatMap(textsInEffectOf))].filter(
      (text) => readTechEffect(text) === undefined,
    );
    expect(different.size).toBe(212);
    expect(unread).toEqual([]);
  });

  it("reads a forage type bonus and a connected bonus", () => {
    expect(readTechEffect("Health +1 Health")).toEqual([
      {
        kind: "forage_bonus",
        hexes: { kind: "forage", forage: "Health" },
        connectedTo: null,
        gain: { Health: 1 },
      },
    ]);
    expect(readTechEffect("Skill connected to food +1 Skill")).toEqual([
      {
        kind: "forage_bonus",
        hexes: { kind: "forage", forage: "Skill" },
        connectedTo: { kind: "forage", forage: "Food" },
        gain: { Skill: 1 },
      },
    ]);
  });

  it("reads Opportunity plus 1 alone as a bonus to Opportunity hexes", () => {
    expect(readTechEffect("Opportunity +1")).toEqual(readTechEffect("Opportunity +1 Opportunity"));
  });

  it("reads both parts of a text joined by and", () => {
    expect(readTechEffect("Herds +1 Food and Hunting connected to Herds +1 Food")).toEqual([
      {
        kind: "forage_bonus",
        hexes: { kind: "type", type: "Herds" },
        connectedTo: null,
        gain: { Food: 1 },
      },
      {
        kind: "action_bonus",
        action: "Hunting",
        connectedTo: { kind: "type", type: "Herds" },
        gain: { Food: 1 },
      },
    ]);
  });

  it("reads an ability with a choice of gains and its limit", () => {
    expect(readTechEffect("Ability: -1 Action +1 Morale or +1 Opportunity (limit 1)")).toEqual([
      {
        kind: "ability",
        cost: { Action: -1 },
        gains: [{ Morale: 1 }, { Opportunity: 1 }],
        limit: 1,
        needsSettlement: false,
      },
    ]);
  });

  it.each([
    "Pay: +1 Food per turn",
    "Ability: tap [Human] +2 Gold",
    "Ability: -1 Action +1 Food or +1 Gold (limit 1)",
    "Increase Action count by 1 once you have a dragon",
    "When [Human] moved from or to nowhere +1 Food",
    "Hunting connected to nowhere +1 Food",
    "Scouting +1 hex and +1 Gold",
    "When starved +1 Gold",
  ])("reads a known kind of text with an unknown resource, place or unit as nothing: %s", (text) => {
    expect(readTechEffect(text)).toBeUndefined();
  });

  it("reads a text it does not know as nothing", () => {
    expect(readTechEffect("Fly to the moon")).toBeUndefined();
  });
});

describe("resolveBrackets", () => {
  it("gives the first text its effect and every further one the effect in the brackets", () => {
    expect(
      resolveBrackets([
        "Production +1 Skill (+1 Food)",
        "Production +1 Skill (+1 Food)",
        "Waterbody is no longer impassable (Waterbody +1 Food)",
        "Waterbody is no longer impassable (Waterbody +1 Food)",
      ]),
    ).toEqual([
      "Production +1 Skill",
      "Production +1 Food",
      "Waterbody is no longer impassable",
      "Waterbody +1 Food",
    ]);
  });
});
