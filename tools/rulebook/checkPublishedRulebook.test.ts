import { describe, expect, it } from "vitest";
import { checkPublishedRulebook } from "./checkPublishedRulebook.ts";

const EXPECTED = { "index.html": "aaa", "tech-pictures/small/fire.webp": "bbb" };

function publishedWith(files: Readonly<Record<string, string>>) {
  return { slug: "slug", url: "url", version: "1", files };
}

describe("the published rulebook check", () => {
  it("reports nothing when every published file matches", () => {
    expect(checkPublishedRulebook(EXPECTED, publishedWith(EXPECTED))).toEqual([]);
  });

  it("reports a page that was never published", () => {
    const problems = checkPublishedRulebook(EXPECTED, undefined);
    expect(problems.map((problem) => problem.where)).toEqual(["whole file"]);
  });

  it("reports a page that no longer matches the spec", () => {
    const problems = checkPublishedRulebook(
      EXPECTED,
      publishedWith({ ...EXPECTED, "index.html": "old" }),
    );
    expect(problems.map((problem) => problem.where)).toEqual(["index.html"]);
    expect(problems[0]?.message).toContain("does not match the spec");
  });

  it("reports pictures missing from or left over on the published page", () => {
    const problems = checkPublishedRulebook(
      EXPECTED,
      publishedWith({ "index.html": "aaa", "tech-pictures/small/grief.webp": "ccc" }),
    );
    expect(problems.map((problem) => problem.where)).toEqual([
      "tech-pictures/small/fire.webp",
      "tech-pictures/small/grief.webp",
    ]);
  });
});
