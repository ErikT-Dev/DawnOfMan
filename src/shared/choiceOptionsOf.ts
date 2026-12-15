const CHOOSE_ONE = /^(?:Master: )?choose one: (.+) or (.+)$/iu;

export function choiceOptionsOf(effect: string): ReadonlyArray<string> {
  const [, first, second] = CHOOSE_ONE.exec(effect) ?? [];
  return first === undefined || second === undefined ? [] : [first, second];
}
