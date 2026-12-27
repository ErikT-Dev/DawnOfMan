import { expect, it } from "vitest";
import { buildRulebookPage } from "./buildRulebookPage.ts";
import { withSiteTechPictures } from "./withSiteTechPictures.ts";

it("shows on the site the same tech pictures the game serves", () => {
  const page = withSiteTechPictures(buildRulebookPage());
  expect(page).toContain('src="/tech-pictures/small/');
  expect(page).not.toContain('src="tech-pictures/');
});
