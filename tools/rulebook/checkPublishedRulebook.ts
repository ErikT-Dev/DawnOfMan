import type { HarnessProblem } from "../../kit/tools/harness-check/HarnessProblem.ts";
import type { PublishedRulebook } from "./PublishedRulebook.ts";
import { PAGE_PICTURES } from "./PAGE_PICTURES.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";

const REPUBLISH = `run \`npm run rulebook\`, publish ${RULEBOOK_PATHS.output} with the tech pictures of ${RULEBOOK_PATHS.techPictureFolder} (as tech-pictures/small/), the design pictures of ${RULEBOOK_PATHS.designFolder} (as design/) and from ${RULEBOOK_PATHS.pagePictureFolder}, as named here, ${PAGE_PICTURES.join(", ")}, and record the new version and hashes here`;

function problemFor(
  path: string,
  expected: string | undefined,
  published: string | undefined,
): string {
  if (expected === undefined) {
    return `published, but no longer part of the page: ${REPUBLISH}`;
  }
  if (published === undefined) {
    return `part of the page, but not published: ${REPUBLISH}`;
  }
  const subject =
    path === "index.html"
      ? "the published page does not match the spec"
      : "the published picture differs from the repository";
  return `${subject}: ${REPUBLISH}`;
}

export function checkPublishedRulebook(
  expected: Readonly<Record<string, string>>,
  published: PublishedRulebook | undefined,
): ReadonlyArray<HarnessProblem> {
  if (published === undefined) {
    return [
      {
        file: RULEBOOK_PATHS.published,
        where: "whole file",
        message: `the rulebook page has never been published: ${REPUBLISH}`,
      },
    ];
  }
  const paths = [...new Set([...Object.keys(expected), ...Object.keys(published.files)])].sort();
  return paths
    .filter((path) => expected[path] !== published.files[path])
    .map((path) => ({
      file: RULEBOOK_PATHS.published,
      where: path,
      message: problemFor(path, expected[path], published.files[path]),
    }));
}
