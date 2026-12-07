import type { HarnessProblem } from "../../kit/tools/harness-check/HarnessProblem.ts";
import { buildRulebookPage } from "./buildRulebookPage.ts";
import { checkPublishedRulebook } from "./checkPublishedRulebook.ts";
import { expectedRulebookFiles } from "./expectedRulebookFiles.ts";
import { readPublishedRulebook } from "./readPublishedRulebook.ts";

export function checkRulebookIsPublished(): ReadonlyArray<HarnessProblem> {
  return checkPublishedRulebook(
    expectedRulebookFiles(buildRulebookPage()),
    readPublishedRulebook(),
  );
}
