import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { APPROVAL_FILE } from "./APPROVAL_FILE.ts";
import { CHECK_SCRIPTS_ENTRY } from "./CHECK_SCRIPTS_ENTRY.ts";
import { checkScriptsOf } from "./checkScriptsOf.ts";
import { fingerprintOf } from "./fingerprintOf.ts";
import { isProtectedPath } from "./isProtectedPath.ts";
import { readKitSettings } from "./readKitSettings.ts";

function projectFiles(): ReadonlyArray<string> {
  return execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  })
    .split("\n")
    .filter((path) => path !== "" && existsSync(path));
}

function checkScriptsFingerprint(): string {
  const packageJson: unknown = existsSync("package.json")
    ? JSON.parse(readFileSync("package.json", "utf8"))
    : {};
  const scripts = Object.entries(checkScriptsOf(packageJson)).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  return fingerprintOf(JSON.stringify(scripts));
}

export function currentFingerprints(): Readonly<Record<string, string>> {
  const settings = readKitSettings();
  const files = [...new Set(projectFiles())]
    .filter((path) => path !== APPROVAL_FILE && isProtectedPath(path, settings))
    .sort((a, b) => a.localeCompare(b));
  return {
    [CHECK_SCRIPTS_ENTRY]: checkScriptsFingerprint(),
    ...Object.fromEntries(files.map((path) => [path, fingerprintOf(readFileSync(path, "utf8"))])),
  };
}
