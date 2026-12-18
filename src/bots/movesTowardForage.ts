import type { ForageType } from "../shared/ForageType";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { movesTowardHexes } from "./movesTowardHexes";

function isForageTarget(view: PlayerView, at: HexKey, forage: ForageType): boolean {
  const hex = faceUpHexAt(view, at);
  return (
    hex !== undefined &&
    hex.forage === forage &&
    hex.exhaustedBy === null &&
    !hex.isRecovered &&
    !hex.eventSpots.includes("Inhospitable")
  );
}

export function movesTowardForage(
  view: PlayerView,
  tribe: TribeView,
  forage: ForageType,
): ReadonlyArray<GameIntent> {
  return movesTowardHexes(view, tribe, (at) => isForageTarget(view, at, forage));
}
