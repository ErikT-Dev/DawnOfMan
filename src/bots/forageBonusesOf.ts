import { cardTechsOf } from "../shared/cardTechsOf";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexEffect } from "../shared/HexEffect";
import type { TribeView } from "../shared/TribeView";
import { amountsIn } from "./amountsIn";

const MASTER_PREFIX = "Master: ";

function effectsInPlay(tribe: TribeView): ReadonlyArray<string> {
  return [...tribe.cards, ...tribe.complete].flatMap(({ card, discovered, mastered, chosen }) =>
    cardTechsOf(card)
      .filter(({ name }) => discovered.includes(name))
      .flatMap(({ name, effect }) => {
        const text = chosen[name] ?? effect;
        if (!text.startsWith(MASTER_PREFIX)) {
          return [text];
        }
        return mastered.includes(name) ? [text.slice(MASTER_PREFIX.length)] : [];
      }),
  );
}

export function forageBonusesOf(tribe: TribeView, hex: FaceUpHexView): ReadonlyArray<HexEffect> {
  const names = [hex.forage, hex.land, hex.extra].map((name) => `${name} `);
  return effectsInPlay(tribe)
    .filter((text) => names.some((name) => text.startsWith(name)))
    .map((text) => amountsIn(text, "+"));
}
