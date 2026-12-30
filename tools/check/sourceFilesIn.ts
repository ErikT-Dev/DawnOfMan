import { globSync } from "node:fs";
import { resolve } from "node:path";

const TEST_FILE = /\.test\.ts$|\/testing\//;

export function sourceFilesIn(folders: ReadonlyArray<string>): ReadonlyArray<string> {
  return folders
    .flatMap((folder) => globSync(`${folder}/**/*.ts`))
    .map((file) => resolve(file).replaceAll("\\", "/"))
    .filter((file) => !TEST_FILE.test(file));
}
