import { useEffect, useEffectEvent } from "react";
import type { HexKey } from "../../shared/HexKey";
import { CAMERA_TILT } from "./CAMERA_TILT";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapRoom } from "./MapRoom";
import type { ScenePlace } from "./ScenePlace";
import { tilePlaceOf } from "./tilePlaceOf";

type ScoutedPlace = {
  readonly unit: HexKey | null;
  readonly room: MapRoom | null;
  readonly screenScale: number;
  readonly camera: MapCameraControl;
  readonly scene: ScenePlace | null;
};

const STEPS_CARD_HEIGHT = 150;
const RADII_TO_THE_FAR_SIDE_OF_A_NEIGHBOUR = 2.6;

export function useScoutedTilesInView(scouted: ScoutedPlace): void {
  const { unit, room, screenScale, camera, scene } = scouted;
  const bringIntoView = useEffectEvent((at: HexKey): void => {
    if (room === null || scene === null) {
      return;
    }
    const place = tilePlaceOf(scene, CAMERA_TILT, at);
    const covered = STEPS_CARD_HEIGHT * screenScale;
    const around = place.hexRadius * RADII_TO_THE_FAR_SIDE_OF_A_NEIGHBOUR;
    camera.bringIntoView(
      { x: place.x - room.offset.x, y: place.y - room.offset.y - covered / 2 },
      { x: room.width / 2 - around, y: (room.height - covered) / 2 - around },
    );
  });
  const isRoomKnown = room !== null;
  useEffect(() => {
    if (unit !== null && isRoomKnown) {
      bringIntoView(unit);
    }
  }, [unit, isRoomKnown]);
}
