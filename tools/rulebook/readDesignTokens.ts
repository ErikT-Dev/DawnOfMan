import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readText } from "./readText.ts";

const TOKEN = /^\s*(--[\w-]+):\s*([^;]+);/gm;

export function readDesignTokens(): Readonly<Record<string, string>> {
  return Object.fromEntries(
    [...readText(RULEBOOK_PATHS.designTokens).matchAll(TOKEN)].map((match) => [
      match[1] ?? "",
      (match[2] ?? "").trim(),
    ]),
  );
}
