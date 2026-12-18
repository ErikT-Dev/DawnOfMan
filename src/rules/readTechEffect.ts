import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import { effectTextsOfTech } from "./effectTextsOfTech";
import { readByRules } from "./readByRules";
import { resolveBrackets } from "./resolveBrackets";
import type { TechEffect } from "./TechEffect";

const JOINED = " and ";
const MOST_MASTERINGS_READ = 3;

function readText(text: string): ReadonlyArray<TechEffect> | undefined {
  const read = readByRules(text);
  if (read !== undefined || !text.includes(JOINED)) {
    return read;
  }
  const parts = text.split(JOINED).map(readText);
  return parts.some((part) => part === undefined)
    ? undefined
    : parts.flatMap((part) => part ?? []);
}

function heldTextsOf(tech: CardTech): ReadonlyArray<string> {
  const choices = [undefined, ...choiceOptionsOf(tech.effect)];
  return choices.flatMap((choice) =>
    [...Array(MOST_MASTERINGS_READ + 1).keys()].flatMap((masterings) =>
      effectTextsOfTech(tech, {
        card: 0,
        discovered: [tech.name],
        mastered: Array.from({ length: masterings }, () => tech.name),
        chosen: choice === undefined ? {} : { [tech.name]: choice },
      }),
    ),
  );
}

const CARD_TEXTS = DISCOVERY_CARDS.flatMap(({ techs }) =>
  techs.flatMap((tech) => [tech.effect, ...choiceOptionsOf(tech.effect), ...heldTextsOf(tech)]),
).flatMap((text) => [text, ...resolveBrackets([text, text])]);

const READ_CARD_TEXTS: ReadonlyMap<string, ReadonlyArray<TechEffect> | undefined> = new Map(
  CARD_TEXTS.map((text) => [text, readText(text)]),
);

export function readTechEffect(text: string): ReadonlyArray<TechEffect> | undefined {
  return READ_CARD_TEXTS.has(text) ? READ_CARD_TEXTS.get(text) : readText(text);
}
