import type { HeldCard } from "../shared/HeldCard";
import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import { techNamed } from "./techNamed";

const CHOOSE_ONE = /^choose one: /iu;
const MASTER_CHOOSE_ONE = /^master: choose one: /iu;
const MASTER = /^master: (.+)$/iu;
const MASTER_AGAIN = ". Master again: ";
const MASTERED_TWICE = " (can be mastered twice)";

type EffectText = {
  readonly choice: "none" | "choose" | "master_choose";
  readonly options: ReadonlyArray<string>;
  readonly masterBody: string | undefined;
};

function choiceIn(effect: string): EffectText["choice"] {
  if (MASTER_CHOOSE_ONE.test(effect)) {
    return "master_choose";
  }
  return CHOOSE_ONE.test(effect) ? "choose" : "none";
}

function readEffectText(effect: string): EffectText {
  return {
    choice: choiceIn(effect),
    options: choiceOptionsOf(effect),
    masterBody: MASTER.exec(effect)?.[1],
  };
}

const CARD_EFFECT_TEXTS: ReadonlyMap<string, EffectText> = new Map(
  DISCOVERY_CARDS.flatMap(({ techs }) =>
    techs.flatMap(({ effect }) => [effect, ...choiceOptionsOf(effect)]),
  ).map((effect) => [effect, readEffectText(effect)]),
);

function effectTextOf(effect: string): EffectText {
  return CARD_EFFECT_TEXTS.get(effect) ?? readEffectText(effect);
}

function masteredTexts(body: string, masterings: number): ReadonlyArray<string> {
  if (body.includes(MASTER_AGAIN)) {
    return body.split(MASTER_AGAIN).slice(0, masterings);
  }
  if (body.endsWith(MASTERED_TWICE)) {
    return Array.from({ length: masterings }, () => body.slice(0, -MASTERED_TWICE.length));
  }
  return masterings > 0 ? [body] : [];
}

function textsOf(effect: string, masterings: number): ReadonlyArray<string> {
  const { masterBody } = effectTextOf(effect);
  return masterBody === undefined ? [effect] : masteredTexts(masterBody, masterings);
}

function gatheringCopyOf(tech: CardTech, held: HeldCard): ReadonlyArray<string> {
  const copied = held.chosen[tech.name];
  const copiedTech = copied === undefined ? undefined : techNamed(copied);
  return copiedTech === undefined ? [] : [copiedTech.effect];
}

export function effectTextsOfTech(tech: CardTech, held: HeldCard): ReadonlyArray<string> {
  if (!held.discovered.includes(tech.name)) {
    return [];
  }
  if (tech.effect === GATHERING_EFFECT) {
    return [tech.effect, ...gatheringCopyOf(tech, held)];
  }
  const masterings = held.mastered.filter((name) => name === tech.name).length;
  const { choice, options } = effectTextOf(tech.effect);
  if (choice === "none") {
    return textsOf(tech.effect, masterings);
  }
  const chosen = held.chosen[tech.name];
  if (chosen === undefined || !options.includes(chosen)) {
    return [];
  }
  return choice === "master_choose"
    ? masteredTexts(chosen, masterings)
    : textsOf(chosen, masterings);
}
