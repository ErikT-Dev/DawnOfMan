import { DISCOVERY_DECKS } from "../../shared/DISCOVERY_DECKS";
import type { GameIconName } from "./GameIconName";
import { STAT_WORDS } from "./STAT_WORDS";
import type { StatTextPart } from "./StatTextPart";

const AMOUNT = "[+−-]?\\d+ ";
const ANY_STAT = STAT_WORDS.map(({ pattern }) => pattern).join("|");
const NAMES_WITH_A_STAT = DISCOVERY_DECKS.flat()
  .flatMap(({ techs }) => techs.map(({ name }) => name))
  .filter((name) => new RegExp(`\\b(?:${ANY_STAT})\\b`, "i").test(name))
  .join("|");
const NAME_OR_STAT = new RegExp(
  `(\\b(?:${NAMES_WITH_A_STAT})\\b|(?:${AMOUNT})?\\b(?:${ANY_STAT})\\b)`,
  "gi",
);

function iconOf(statWithAmount: string): GameIconName | null {
  const word = STAT_WORDS.find(({ pattern }) =>
    new RegExp(`^(?:${AMOUNT})?(?:${pattern})$`, "i").test(statWithAmount),
  );
  return word?.icon ?? null;
}

export function statTextParts(text: string): ReadonlyArray<StatTextPart> {
  return text
    .split(NAME_OR_STAT)
    .map((part, index) => ({ text: part, icon: index % 2 === 1 ? iconOf(part) : null }))
    .filter((part) => part.text !== "");
}
