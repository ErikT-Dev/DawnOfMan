import { describe, expect, it } from "vitest";
import { withRuleReferenceTargets } from "./withRuleReferenceTargets.ts";

const PAGE =
  '<html>\n<head>\n</head>\n<body>\n<p>See <a href="#T2.1">T2.1</a>.</p>\n</body>\n</html>';

describe("the rules page on the site", () => {
  it("makes every rule reference a click target of at least 24 by 24 pixels", () => {
    const page = withRuleReferenceTargets(PAGE);
    expect(page).toContain(
      'a[href^="#"]:not(nav a){display:inline-block;min-width:24px;min-height:24px;text-align:center}',
    );
    expect(page).toContain('<p>See <a href="#T2.1">T2.1</a>.</p>');
  });
});
