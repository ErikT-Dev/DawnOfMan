import { cardInRowMoment } from "./cardInRowMoment";

const ABILITIES_USABLE_AT_ONCE: ReadonlyArray<string> = ["Wide Diet", "Insect Eating"];
const TAPS_A_HUMAN = "Ability: tap [Human]";

export const ABILITY_CARD_IN_ROW = cardInRowMoment({
  isWanted: ({ name }) => ABILITIES_USABLE_AT_ONCE.includes(name),
  intentFor: ({ name, effect }, { units }) => {
    const human = units.find(({ kind, isTapped }) => kind === "Human" && !isTapped);
    return effect.startsWith(TAPS_A_HUMAN) && human !== undefined
      ? { type: "use_ability", tech: name, unit: human.at }
      : { type: "use_ability", tech: name };
  },
  gainOf: ({ food }) => food,
});
