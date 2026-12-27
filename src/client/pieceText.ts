import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export function pieceText(view: PlayerView, piece: string, at: HexKey): string {
  const hex = view.hexes.find((candidate) => candidate.at === at);
  const name = `${piece.charAt(0).toUpperCase()}${piece.slice(1)}`;
  return hex?.kind === "face_up" ? `${name} in ${hex.land}` : name;
}
