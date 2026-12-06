const RULE_ID_IN_BOLD = /^- \*\*([A-Z]+\d+(?:\.\d+)*)\*\*/gm;

export function collectDefinedRules(specText: string): ReadonlyArray<string> {
  return [...specText.matchAll(RULE_ID_IN_BOLD)].map((match) => match[1] ?? "");
}
