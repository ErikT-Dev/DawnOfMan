import { existsSync, readFileSync } from "node:fs";
import type { Result } from "../../src/shared/Result.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

const { secretFile, secretVariable } = RELEASE_SETTINGS;
const ONE_LINE_OF_PLAIN_CHARACTERS = /^[\x21-\x7e]+$/;

export function readSiteSecret(): Result<string, string> {
  const fromVariable = (process.env[secretVariable] ?? "").trim();
  const fromFile = existsSync(secretFile) ? readFileSync(secretFile, "utf8").trim() : "";
  const secret = fromVariable === "" ? fromFile : fromVariable;
  if (secret === "") {
    return {
      ok: false,
      error: `the site's secret is missing: neither ${secretVariable} nor the file ${secretFile} holds it.`,
    };
  }
  return ONE_LINE_OF_PLAIN_CHARACTERS.test(secret)
    ? { ok: true, value: secret }
    : { ok: false, error: "the site's secret is not one line of plain characters." };
}
