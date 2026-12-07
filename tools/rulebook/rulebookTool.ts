import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { buildRulebookPage } from "./buildRulebookPage.ts";
import { checkPublishedRulebook } from "./checkPublishedRulebook.ts";
import { expectedRulebookFiles } from "./expectedRulebookFiles.ts";
import { readPublishedRulebook } from "./readPublishedRulebook.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";

const page = buildRulebookPage();
const expected = expectedRulebookFiles(page);
mkdirSync(dirname(RULEBOOK_PATHS.output), { recursive: true });
writeFileSync(RULEBOOK_PATHS.output, page);
console.log(`Wrote ${RULEBOOK_PATHS.output}, sha256 ${expected["index.html"] ?? ""}.`);
const problems = checkPublishedRulebook(expected, readPublishedRulebook());
console.log(
  problems.length === 0
    ? "The published rulebook matches."
    : problems.map((problem) => `${problem.where}: ${problem.message}`).join("\n"),
);
