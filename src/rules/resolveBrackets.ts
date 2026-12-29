const BRACKETED = /^(.+) \((?!limit \d+\))(.+)\)$/u;
const GAINS_AT_END = / [+-]\d+ .+$/u;

function bracketText(before: string, inBrackets: string): string {
  return /^[+-]/u.test(inBrackets) ? `${before.replace(GAINS_AT_END, "")} ${inBrackets}` : inBrackets;
}

function bracketsIn(text: string): ReadonlyArray<string> {
  return text.endsWith(")") ? (BRACKETED.exec(text) ?? []) : [];
}

export function resolveBrackets(texts: ReadonlyArray<string>): ReadonlyArray<string> {
  const splits = texts.map(bracketsIn);
  return texts.map((text, index) => {
    const [, before, inBrackets] = splits[index] ?? [];
    if (before === undefined || inBrackets === undefined) {
      return text;
    }
    const isSeen = splits.slice(0, index).some(([, earlier]) => earlier === before);
    return isSeen ? bracketText(before, inBrackets) : before;
  });
}
