import { readdirSync, readFileSync } from "node:fs";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { sha256Of } from "./sha256Of.ts";

function picturesIn(folder: string, servedAs: string): ReadonlyArray<readonly [string, string]> {
  return readdirSync(folder)
    .filter((file) => file.endsWith(".jpg"))
    .sort()
    .map((file): readonly [string, string] => [
      `${servedAs}/${file}`,
      sha256Of(readFileSync(`${folder}/${file}`)),
    ]);
}

export function expectedRulebookFiles(page: string): Readonly<Record<string, string>> {
  return Object.fromEntries([
    ["index.html", sha256Of(page)],
    ...picturesIn(RULEBOOK_PATHS.artFolder, "art"),
    ...picturesIn(RULEBOOK_PATHS.designFolder, "design"),
  ]);
}
