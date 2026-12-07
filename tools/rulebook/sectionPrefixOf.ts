const FIRST_RULE = /^- \*\*([A-Z]+)\d/m;

export function sectionPrefixOf(specText: string): string {
  return FIRST_RULE.exec(specText)?.[1] ?? "";
}
