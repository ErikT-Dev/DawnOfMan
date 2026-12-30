import { expect, it } from "vitest";
import { PAGE_PICTURES } from "./PAGE_PICTURES.ts";
import { buildRulebookPage } from "./buildRulebookPage.ts";
import { withSitePictures } from "./withSitePictures.ts";

const page = withSitePictures(buildRulebookPage());

it("shows on the site the same tech pictures the game serves", () => {
  expect(page).toContain('src="/tech-pictures/small/');
  expect(page).not.toContain('src="tech-pictures/');
});

it("shows on the site the same cave wall, hide and stone the game serves", () => {
  for (const picture of PAGE_PICTURES) {
    expect(page).toContain(`"/${picture}"`);
    expect(page).not.toContain(`"${picture}"`);
  }
});
