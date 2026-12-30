import { describe, expect, it } from "vitest";
import { withLargerScreenMessage } from "./withLargerScreenMessage.ts";

const PAGE = "<html>\n<head>\n</head>\n<body>\n<main>Rules</main>\n</body>\n</html>";

describe("the rules page on the site", () => {
  it("shows only the larger screen message in a window under 1280 pixels wide", () => {
    const page = withLargerScreenMessage(PAGE);
    expect(page).toContain("@media (max-width:1279.98px)");
    expect(page).toContain("body>:not(.larger-screen-message){display:none!important}");
    expect(page).toContain('<body>\n<section class="larger-screen-message"><div>');
    expect(page).toContain("<h1>Dawn of Man needs a larger screen.</h1>");
    expect(page).toContain("<p>Please use a browser window at least 1280 pixels wide.</p>");
    expect(page).toContain("<main>Rules</main>");
  });
});
