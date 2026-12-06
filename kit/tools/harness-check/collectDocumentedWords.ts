const WORD_IN_BACKTICKS = /`([a-z_][a-z0-9_]*)`/g;

export function collectDocumentedWords(harnessText: string): ReadonlySet<string> {
  return new Set([...harnessText.matchAll(WORD_IN_BACKTICKS)].map((match) => match[1] ?? ""));
}
