import { cardInRowMoment } from "./cardInRowMoment";

export const MASTER_CARD_IN_ROW = cardInRowMoment({
  isWanted: ({ effect }) => effect.startsWith("Master: "),
  intentFor: ({ name }) => ({ type: "master", target: { kind: "tech", tech: name } }),
  gainOf: ({ craft }) => craft,
});
