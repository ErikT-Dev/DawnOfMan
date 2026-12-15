const BRACKETED = /^(.+) \((?!limit \d+\))(.+)\)$/u;
const GAINS_AT_END = / [+-]\d+ .+$/u;

function bracketText(before: string, inBrackets: string): string {
  return /^[+-]/u.test(inBrackets) ? `${before.replace(GAINS_AT_END, "")} ${inBrackets}` : inBrackets;
}

export function resolveBrackets(texts: ReadonlyArray<string>): ReadonlyArray<string> {
  return texts.reduce<{ readonly seen: ReadonlyArray<string>; readonly resolved: ReadonlyArray<string> }>(
    ({ seen, resolved }, text) => {
      const [, before, inBrackets] = BRACKETED.exec(text) ?? [];
      if (before === undefined || inBrackets === undefined) {
        return { seen, resolved: [...resolved, text] };
      }
      return seen.includes(before)
        ? { seen, resolved: [...resolved, bracketText(before, inBrackets)] }
        : { seen: [...seen, before], resolved: [...resolved, before] };
    },
    { seen: [], resolved: [] },
  ).resolved;
}
