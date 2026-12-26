import type { HexKey } from "../../shared/HexKey";
import { fittedScaleOf } from "./fittedScaleOf";
import type { MapCamera } from "./MapCamera";
import type { MapRoom } from "./MapRoom";
import type { ScenePlace } from "./ScenePlace";
import { spanOfHexes } from "./spanOfHexes";
import { WHOLE_FOG_MARGIN } from "./WHOLE_FOG_MARGIN";

export function scenePlaceOf(
  hexes: ReadonlyArray<HexKey>,
  tilt: number,
  camera: MapCamera,
  room: MapRoom,
): ScenePlace {
  const { across, down } = spanOfHexes(hexes);
  const scale = fittedScaleOf(hexes, WHOLE_FOG_MARGIN, tilt, room) * camera.zoom;
  return {
    scale,
    x: room.offset.x + camera.panX - across.middle * scale,
    z: (room.offset.y + camera.panY) / Math.cos(tilt) - down.middle * scale,
  };
}
