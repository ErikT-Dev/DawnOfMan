import type { OwnPiece } from "../shared/OwnPiece";
import type { PlayerView } from "../shared/PlayerView";
import { canUnitActOn } from "./canUnitActOn";
import type { TileSelection } from "./TileSelection";

type SelectedUnit = Extract<TileSelection, { readonly kind: "unit" }>;

export function nextUnitInLine(view: PlayerView, { id, line }: SelectedUnit): OwnPiece | null {
  const { pieces } = view.own;
  const followers = line.slice(line.indexOf(id) + 1);
  const next = followers.find((follower) => pieces.some((piece) => piece.id === follower));
  const start = pieces.findIndex((piece) => piece.id === next);
  const inLine = start === -1 ? pieces : [...pieces.slice(start), ...pieces.slice(0, start)];
  return inLine.find(({ kind, at }) => kind === "unit" && canUnitActOn(view, at)) ?? null;
}
