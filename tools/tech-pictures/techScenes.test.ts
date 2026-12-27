import { describe, expect, it } from "vitest";
import { DISCOVERY_CARDS } from "../../src/shared/DISCOVERY_CARDS.ts";
import { readTechScenes } from "./readTechScenes.ts";

const ROCKS = ["warm sandstone", "dark rock", "pale limestone", "red clay", "yellow sandstone"];
const LAYOUTS = [
  "centre",
  "close",
  "diagonal",
  "high",
  "left",
  "low",
  "pair",
  "right",
  "ring",
  "row",
  "scatter",
  "tall",
  "wide",
];
const SMALL_WORDS = ["a", "an", "the", "of", "on", "in", "with", "and", "its", "his", "her"];
const SCENES = readTechScenes();

function wordsOf(mainShape: string): string {
  const words = mainShape.toLowerCase().split(/[^a-z]+/u);
  return [...new Set(words)]
    .filter((word) => !SMALL_WORDS.includes(word))
    .sort()
    .join(" ");
}

function repeatedIn(names: ReadonlyArray<string>): ReadonlyArray<string> {
  return names.filter((name, at) => names.indexOf(name) !== at);
}

describe("the scenes of the tech pictures", () => {
  it("are one for each tech in the order of the cards", () => {
    const cards = DISCOVERY_CARDS.toSorted((one, other) => one.card - other.card);
    const techs = cards.flatMap(({ card, techs: ofCard }) =>
      ofCard.map(({ name }) => `${String(card)} ${name}`),
    );
    expect(SCENES.map(({ card, tech }) => `${String(card)} ${tech}`)).toEqual(techs);
  });

  it("use only the known kinds of rock and layouts", () => {
    const others = SCENES.filter(
      ({ rock, layout }) => !ROCKS.includes(rock) || !LAYOUTS.includes(layout),
    );
    expect(others).toEqual([]);
  });

  it("put the 3 techs of a card on 3 kinds of rock", () => {
    expect(repeatedIn(SCENES.map(({ card, rock }) => `${String(card)} ${rock}`))).toEqual([]);
  });

  it("have no main shape twice", () => {
    expect(repeatedIn(SCENES.map(({ mainShape }) => wordsOf(mainShape)))).toEqual([]);
  });
});
