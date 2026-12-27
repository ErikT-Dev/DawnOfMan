import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { buildRulebookPage } from "./buildRulebookPage.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { withLargerScreenMessage } from "./withLargerScreenMessage.ts";
import { withMaintenanceMessage } from "./withMaintenanceMessage.ts";
import { withRuleReferenceTargets } from "./withRuleReferenceTargets.ts";
import { withSiteTechPictures } from "./withSiteTechPictures.ts";

export function writeRulesPageToSite(): void {
  const folder = RULEBOOK_PATHS.siteFolder;
  mkdirSync(folder, { recursive: true });
  writeFileSync(
    `${folder}/index.html`,
    withSiteTechPictures(
      withRuleReferenceTargets(
        withMaintenanceMessage(withLargerScreenMessage(buildRulebookPage())),
      ),
    ),
  );
  cpSync(RULEBOOK_PATHS.designFolder, `${folder}/design`, { recursive: true });
}
