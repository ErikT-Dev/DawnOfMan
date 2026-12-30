import { PLAYER_COLOURS } from "../../shared/PLAYER_COLOURS";
import type { Domestication } from "../../shared/Domestication";
import type { PlayerView } from "../../shared/PlayerView";
import { signedAmount } from "../signedAmount";
import { tileName } from "../tileName";
import type { BoardAmount } from "./BoardAmount";
import type { HexBoard } from "./HexBoard";

const DOMESTICATION_NAMES: Readonly<Record<Domestication, string>> = {
  animals: "pen of animals",
  grains: "field of grain",
};

function domesticationText(view: PlayerView, board: HexBoard): ReadonlyArray<string> {
  return view.tribes.flatMap((tribe) =>
    tribe.domesticated
      .filter((domesticated) => domesticated.at === board.at)
      .map(({ kind }) => `${PLAYER_COLOURS[tribe.seat]} ${DOMESTICATION_NAMES[kind]}`),
  );
}

function amountText({ name, amount, isImproved }: BoardAmount): string {
  return `${signedAmount(amount)} ${name}${isImproved ? " (improved)" : ""}`;
}

export function hexBoardText(view: PlayerView, board: HexBoard): string {
  const colour = board.occupant === null ? "" : `${PLAYER_COLOURS[board.occupant]} `;
  const gives = board.amounts.length === 0 ? "nothing" : board.amounts.map(amountText).join(", ");
  return [
    `${tileName(view, board.at)}: ${board.extra}, forage ${board.working ?? "nothing"}`,
    `foraging gives ${gives}`,
    ...(board.hasFoodTypeTech ? ["you have a discovery for its food type"] : []),
    ...board.badges.map(({ piece, isTapped }) => `${colour}${piece}${isTapped ? ", tapped" : ""}`),
    ...domesticationText(view, board),
    ...(board.isHighlighted ? ["selected"] : []),
  ].join("; ");
}
