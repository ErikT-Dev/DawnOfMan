import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { movesTowardHexes } from "./movesTowardHexes";
import { neighboursOfKind } from "./neighboursOfKind";

export function movesTowardUnexplored(
  view: PlayerView,
  tribe: TribeView,
): ReadonlyArray<GameIntent> {
  return movesTowardHexes(view, tribe, (at) => neighboursOfKind(at, view, "face_down").length > 0);
}
