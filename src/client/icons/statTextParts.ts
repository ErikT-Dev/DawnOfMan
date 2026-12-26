import type { GameIconName } from "./GameIconName";
import { STAT_WORDS } from "./STAT_WORDS";
import type { StatTextPart } from "./StatTextPart";

const AMOUNT = "[+−-]?\\d+ ";
const ANY_STAT = STAT_WORDS.map(({ pattern }) => pattern).join("|");
const STAT_WITH_AMOUNT = new RegExp(`((?:${AMOUNT})?\\b(?:${ANY_STAT})\\b)`, "gi");

function iconOf(statWithAmount: string): GameIconName | null {
  const word = STAT_WORDS.find(({ pattern }) =>
    new RegExp(`^(?:${AMOUNT})?(?:${pattern})$`, "i").test(statWithAmount),
  );
  return word?.icon ?? null;
}

export function statTextParts(text: string): ReadonlyArray<StatTextPart> {
  return text
    .split(STAT_WITH_AMOUNT)
    .map((part, index) => ({ text: part, icon: index % 2 === 1 ? iconOf(part) : null }))
    .filter((part) => part.text !== "");
}
