import { describe, expect, it } from "vitest";
import { checkRulebookIsPublished } from "../rulebook/checkRulebookIsPublished.ts";
import { PROJECT_HARNESS_CHECKS } from "./PROJECT_HARNESS_CHECKS.ts";

describe("the project's own harness checks", () => {
  it("include the check that the published rulebook matches the spec", () => {
    expect(PROJECT_HARNESS_CHECKS).toContain(checkRulebookIsPublished);
  });
});
