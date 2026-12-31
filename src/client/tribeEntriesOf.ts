import type { OwnPiece } from "../shared/OwnPiece";
import type { PlayerView } from "../shared/PlayerView";
import { myUnits } from "./myUnits";
import { pieceText } from "./pieceText";
import type { TribeEntry } from "./TribeEntry";
import { unitText } from "./unitText";

function tribeEntryOf(view: PlayerView, piece: OwnPiece, index: number): TribeEntry {
  const { id, at } = piece;
  const text = pieceText(view, piece.kind === "unit" ? piece.unitKind : piece.level, at);
  const [name = text] = text.split(" ");
  const unit =
    piece.kind === "unit" ? myUnits(view).find((candidate) => candidate.at === at) : undefined;
  return {
    id,
    number: index + 1,
    at,
    icon: piece.kind === "unit" ? piece.unitKind : "Settlement",
    name,
    tile: text.slice(name.length),
    isTapped: unit?.isTapped ?? false,
    isNew: unit?.isNew ?? false,
    fullText: unit === undefined ? text : unitText(view, unit),
  };
}

function piecesIn(
  order: ReadonlyArray<number>,
  pieces: ReadonlyArray<OwnPiece>,
): ReadonlyArray<OwnPiece> {
  return [
    ...order.flatMap((id) => pieces.filter((piece) => piece.id === id)),
    ...pieces.filter(({ id }) => !order.includes(id)),
  ];
}

export function tribeEntriesOf(
  view: PlayerView,
  order: ReadonlyArray<number>,
): ReadonlyArray<TribeEntry> {
  return piecesIn(order, view.own.pieces).map((piece, index) => tribeEntryOf(view, piece, index));
}
