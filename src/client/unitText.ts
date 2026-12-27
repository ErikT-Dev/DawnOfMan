import type { PlayerView } from "../shared/PlayerView";
import type { UnitView } from "../shared/UnitView";
import { pieceText } from "./pieceText";

export function unitText(view: PlayerView, unit: UnitView): string {
  const tapped = unit.isTapped ? ", tapped" : "";
  const isNew = unit.isNew ? ", new" : "";
  return `${pieceText(view, unit.kind, unit.at)}${tapped}${isNew}`;
}
