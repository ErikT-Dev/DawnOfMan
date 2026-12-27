import { useEffect, useEffectEvent } from "react";
import type { TilesInView } from "../TilesInView";
import { CAMERA_TILT } from "./CAMERA_TILT";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapRoom } from "./MapRoom";
import type { ScenePlace } from "./ScenePlace";
import { tilePlaceOf } from "./tilePlaceOf";

type ShownPlace = {
  readonly inView: TilesInView | null;
  readonly room: MapRoom | null;
  readonly screenScale: number;
  readonly camera: MapCameraControl;
  readonly scene: ScenePlace | null;
};

type Span = {
  readonly middle: number;
  readonly half: number;
};

const RADII_AROUND_A_TILE = 1.1;

function spanOf(values: ReadonlyArray<number>): Span {
  const least = Math.min(...values);
  const most = Math.max(...values);
  return { middle: (least + most) / 2, half: (most - least) / 2 };
}

export function useTilesInView({ inView, room, screenScale, camera, scene }: ShownPlace): void {
  const bringIntoView = useEffectEvent((): void => {
    if (inView === null || inView.tiles.length === 0 || room === null || scene === null) {
      return;
    }
    const places = inView.tiles.map((at) => tilePlaceOf(scene, CAMERA_TILT, at));
    const across = spanOf(places.map(({ x }) => x));
    const down = spanOf(places.map(({ y }) => y));
    const covered = inView.coveredHeight * screenScale;
    const margin = scene.scale * RADII_AROUND_A_TILE;
    camera.bringIntoView(
      { x: across.middle - room.offset.x, y: down.middle - room.offset.y - covered / 2 },
      {
        x: room.width / 2 - across.half - margin,
        y: (room.height - covered) / 2 - down.half - margin,
      },
    );
  });
  const id = inView?.id ?? null;
  const isRoomKnown = room !== null;
  useEffect(() => {
    if (id !== null && isRoomKnown) {
      bringIntoView();
    }
  }, [id, isRoomKnown]);
}
