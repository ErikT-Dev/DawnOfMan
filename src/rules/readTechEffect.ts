import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import { readByRules } from "./readByRules";
import type { TechEffect } from "./TechEffect";

const JOINED = " and ";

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

const CARD_TEXTS = DISCOVERY_CARDS.flatMap(({ techs }) =>
  techs.flatMap(({ effect }) => [effect, ...choiceOptionsOf(effect)]),
);

const READ_CARD_TEXTS: ReadonlyMap<string, ReadonlyArray<TechEffect> | undefined> = new Map(
  CARD_TEXTS.map((text) => [text, readText(text)]),
);

export function readTechEffect(text: string): ReadonlyArray<TechEffect> | undefined {
  return READ_CARD_TEXTS.has(text) ? READ_CARD_TEXTS.get(text) : readText(text);
}
