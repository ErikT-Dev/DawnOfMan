import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PLAYER_ICON_PICTURES } from "../../src/shared/PLAYER_ICON_PICTURES.ts";

const FOLDER = "public/player-icons";
const LICENCE_FILE = "LICENCE.txt";
const ONE_DRAWN_SHAPE =
  /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 512 512"><path d="[MmLlHhVvCcSsQqTtAaZz\d.,\s-]+"\/><\/svg>\n$/u;

describe("the player icon pictures", () => {
  it("are the files of the folder", () => {
    const pictures = readdirSync(FOLDER)
      .filter((file) => file !== LICENCE_FILE)
      .sort();
    expect(pictures).toEqual(PLAYER_ICON_PICTURES.map((picture) => `${picture}.svg`));
  });

  it("hold one drawn shape and nothing else", () => {
    const others = PLAYER_ICON_PICTURES.filter(
      (picture) => !ONE_DRAWN_SHAPE.test(readFileSync(`${FOLDER}/${picture}.svg`, "utf8")),
    );
    expect(others).toEqual([]);
  });

  it("are each named once in the licence file, under their artist", () => {
    const [, ...credits] = readFileSync(`${FOLDER}/${LICENCE_FILE}`, "utf8").split("Icons made by");
    const named = credits.flatMap((credit) =>
      credit
        .slice(credit.indexOf("\n"))
        .split(",")
        .map((picture) => picture.trim()),
    );
    expect(named.sort()).toEqual([...PLAYER_ICON_PICTURES]);
  });
});
