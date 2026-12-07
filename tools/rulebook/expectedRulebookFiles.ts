import { readdirSync, readFileSync } from "node:fs";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { sha256Of } from "./sha256Of.ts";

export function expectedRulebookFiles(page: string): Readonly<Record<string, string>> {
  const art = readdirSync(RULEBOOK_PATHS.artFolder)
    .filter((file) => file.endsWith(".jpg"))
    .sort()
    .map((file): readonly [string, string] => [
      `art/${file}`,
      sha256Of(readFileSync(`${RULEBOOK_PATHS.artFolder}/${file}`)),
    ]);
  return Object.fromEntries([["index.html", sha256Of(page)], ...art]);
}
