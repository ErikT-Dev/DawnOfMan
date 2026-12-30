import { readdirSync, readFileSync } from "node:fs";
import { PAGE_PICTURES } from "./PAGE_PICTURES.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { sha256Of } from "./sha256Of.ts";

function picturesIn(folder: string, servedAs: string): ReadonlyArray<readonly [string, string]> {
  return readdirSync(folder)
    .sort()
    .map((file): readonly [string, string] => [
      `${servedAs}/${file}`,
      sha256Of(readFileSync(`${folder}/${file}`)),
    ]);
}

export function expectedRulebookFiles(page: string): Readonly<Record<string, string>> {
  return Object.fromEntries([
    ["index.html", sha256Of(page)],
    ...PAGE_PICTURES.map((picture): readonly [string, string] => [
      picture,
      sha256Of(readFileSync(`${RULEBOOK_PATHS.pagePictureFolder}/${picture}`)),
    ]),
    ...picturesIn(RULEBOOK_PATHS.techPictureFolder, "tech-pictures/small"),
    ...picturesIn(RULEBOOK_PATHS.designFolder, "design"),
  ]);
}
