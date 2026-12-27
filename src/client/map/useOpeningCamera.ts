import { useState } from "react";
import type { PlayerView } from "../../shared/PlayerView";
import type { MapCamera } from "./MapCamera";
import type { MapRoom } from "./MapRoom";
import { openingCameraOf } from "./openingCameraOf";
import { openingHexesOf } from "./openingHexesOf";

export function useOpeningCamera(view: PlayerView, tilt: number, room: MapRoom | null): MapCamera {
  const [hexes] = useState(() => openingHexesOf(view));
  return openingCameraOf(hexes, tilt, room);
}
