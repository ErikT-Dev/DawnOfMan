import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { charactersOfFontFace } from "./charactersOfFontFace.ts";
import { headingAndButtonTexts } from "./headingAndButtonTexts.ts";
import { indexClientSources } from "./indexClientSources.ts";

const FONT_FACE = "src/client/styles/paintedFont.css";

function textsOfTheSite(): ReadonlyArray<string> {
  const paths = globSync("src/{client,shared}/**/*.{ts,tsx}").filter(
    (path) => !/\.test\.|[\\/]testing[\\/]/u.test(path),
  );
  return headingAndButtonTexts(
    indexClientSources(Object.fromEntries(paths.map((path) => [path, readFileSync(path, "utf8")]))),
  );
}

describe("the texts of headings and buttons", () => {
  it("are found in the element, behind a property, a constant and a function", () => {
    const sources = indexClientSources({
      "Panel.tsx": `
        export function Panel({ title, count }: Props) {
          return <section><h2 className="big">{title}</h2><p>Not painted</p>
            <button aria-label="Unseen">{count === 0 ? "None" : takeText(count)} {LABELS[count]}</button></section>;
        }`,
      "Screen.tsx": `export function Screen() { return <Panel title="Leave this match?" count={1} />; }`,
      "takeText.ts": "export function takeText(count: number) { return `Take · ${count}`; }",
      "LABELS.ts": `export const LABELS = { one: "One (1)", two: "used_up" };`,
    });
    expect([...headingAndButtonTexts(sources)].sort()).toEqual([
      "Leave this match?",
      "None",
      "One (1)",
      "Take ·",
    ]);
  });

  it("have only characters that the painted font draws", () => {
    const texts = textsOfTheSite();
    expect(texts).toEqual(
      expect.arrayContaining(["Dawn of Man", "Close the match?", "Leave this match?", "End turn"]),
    );
    const painted = charactersOfFontFace(readFileSync(FONT_FACE, "utf8"));
    const missing = texts.filter((text) =>
      Array.from(text).some((letter) => !painted.includes(letter)),
    );
    expect(missing).toEqual([]);
  });
});
