import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";

const GAINS = /^[+-]\d+ \w+(?: [+-]\d+ \w+)*$/u;
const GAIN = /([+-]\d+) (\w+)/gu;

export function readGains(text: string): HexEffect | undefined {
  if (!GAINS.test(text)) {
    return undefined;
  }
  const words = [...text.matchAll(GAIN)];
  const entries = words.flatMap(([, amount, word]): ReadonlyArray<readonly [HexEffectName, number]> => {
    const name = HEX_EFFECT_NAMES.find((candidate) => candidate === word);
    return name === undefined ? [] : [[name, Number(amount)]];
  });
  return entries.length === words.length ? Object.fromEntries(entries) : undefined;
}
