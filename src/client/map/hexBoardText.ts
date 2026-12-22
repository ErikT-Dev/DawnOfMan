import { PLAYER_COLOURS } from "../../shared/PLAYER_COLOURS";
import type { Domestication } from "../../shared/Domestication";
import type { PlayerView } from "../../shared/PlayerView";
import { domesticationOnHex } from "../domesticationOnHex";
import { hexNameAt } from "../hexNameAt";
import { signedAmount } from "../signedAmount";
import type { BoardAmount } from "./BoardAmount";
import type { HexBoard } from "./HexBoard";

const DOMESTICATION_NAMES: Readonly<Record<Domestication, string>> = {
  animals: "pen of animals",
  grains: "field of grain",
};

function domesticationText(view: PlayerView, board: HexBoard): ReadonlyArray<string> {
  const domestication = domesticationOnHex(view, board.at);
  return domestication === null
    ? []
    : [
        `${PLAYER_COLOURS[domestication.seat]} ${DOMESTICATION_NAMES[domestication.domesticated.kind]}`,
      ];
}

function amountText({ name, amount, isImproved }: BoardAmount): string {
  return `${signedAmount(amount)} ${name}${isImproved ? " (improved)" : ""}`;
}

export function hexBoardText(view: PlayerView, board: HexBoard): string {
  const colour = board.occupant === null ? "" : `${PLAYER_COLOURS[board.occupant]} `;
  const gives = board.amounts.length === 0 ? "nothing" : board.amounts.map(amountText).join(", ");
  return [
    `${hexNameAt(view, board.at)}: ${board.extra}, forage ${board.working ?? "nothing"}`,
    `foraging gives ${gives}`,
    ...(board.hasFoodTypeTech ? ["you have a tech for its food type"] : []),
    ...board.badges.map(({ piece, isTapped }) => `${colour}${piece}${isTapped ? ", tapped" : ""}`),
    ...domesticationText(view, board),
    ...(board.isHighlighted ? ["selected"] : []),
  ].join("; ");
}
