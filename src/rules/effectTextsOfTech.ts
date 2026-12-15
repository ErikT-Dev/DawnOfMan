import type { HeldCard } from "../shared/HeldCard";
import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import { techNamed } from "./techNamed";

const CHOOSE_ONE = /^choose one: /iu;
const MASTER_CHOOSE_ONE = /^master: choose one: /iu;
const MASTER = /^master: (.+)$/iu;
const MASTER_AGAIN = ". Master again: ";
const MASTERED_TWICE = " (can be mastered twice)";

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
  const [, body] = MASTER.exec(effect) ?? [];
  return body === undefined ? [effect] : masteredTexts(body, masterings);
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
  const isChoice = CHOOSE_ONE.test(tech.effect) || MASTER_CHOOSE_ONE.test(tech.effect);
  if (!isChoice) {
    return textsOf(tech.effect, masterings);
  }
  const chosen = held.chosen[tech.name];
  if (chosen === undefined || !choiceOptionsOf(tech.effect).includes(chosen)) {
    return [];
  }
  return MASTER_CHOOSE_ONE.test(tech.effect)
    ? masteredTexts(chosen, masterings)
    : textsOf(chosen, masterings);
}
