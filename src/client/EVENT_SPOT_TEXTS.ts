import type { EventSpot } from "../shared/EventSpot";

export const EVENT_SPOT_TEXTS: Readonly<Record<EventSpot, ReadonlyArray<string>>> = {
  Inhospitable: [
    "No unit can move onto these tiles.",
    "Nobody can forage or hunt on them, not even a unit already there or a city.",
    "At the end of your turn you lose 2 Health for each of your units there.",
  ],
  "Easy going": [
    "Once each turn, the first time a Human of yours moves onto or off one of these tiles, that move is free: it costs no Action and does not use up its move.",
    "If at least one of your units is there at the end of your turn, you gain 1 Food.",
    "Your Humans there have trade range +1.",
  ],
  Plenty: [
    "Foraging one of these tiles gives 1 more of what it gives.",
    "On tiles that give Birth, Experimenting, Production, Influence, Strength or Action, the extra is 1 Food, Health, Opportunity or Culture, as you choose.",
    "Hunting there gives 1 Food more.",
  ],
};
