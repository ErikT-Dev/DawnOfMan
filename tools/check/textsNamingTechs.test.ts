import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { textsNamingTechs } from "./textsNamingTechs.ts";

const NOT_ON_THE_SITE = /\.test\.|[\\/]testing[\\/]/u;

describe("the word tech in the texts of the site", () => {
  it("is found in elements, attributes, templates and constants, not in names only code reads", () => {
    const source = `
      import { cardTechsOf } from "./cardTechsOf";
      const TEXTS = { tech_not_held: "That tech is not held.", kind: "tech" };
      const WORD = isOne ? "tech" : "techs";
      export function Card({ card }: Props) {
        return <ul className={styles["tech"]} aria-label={\`Card \${card} techs\`} title="Tech">
          <img src={\`/tech-pictures/\${card}.webp\`} />Learned techs</ul>;
      }`;
    expect(textsNamingTechs("Card.tsx", source)).toEqual([
      "That tech is not held.",
      "tech",
      "techs",
      "techs",
      "Tech",
      "Learned techs",
    ]);
  });

  it("stands in no text a player can see", () => {
    const paths = globSync("src/{client,shared}/**/*.{ts,tsx}").filter(
      (path) => !NOT_ON_THE_SITE.test(path),
    );
    expect(paths.length).toBeGreaterThan(0);
    const found = paths.flatMap((path) =>
      textsNamingTechs(path, readFileSync(path, "utf8")).map((text) => `${path}: ${text}`),
    );
    expect(found).toEqual([]);
  });
});
