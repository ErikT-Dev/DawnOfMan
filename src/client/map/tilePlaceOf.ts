import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import type { TilePlace } from "../TilePlace";
import type { ScenePlace } from "./ScenePlace";
import { TILE_TOP } from "./TILE_TOP";

export function tilePlaceOf(scene: ScenePlace, tilt: number, at: HexKey): TilePlace {
  const [x, z] = hexCentre(at);
  return {
    x: scene.x + x * scene.scale,
    y: (scene.z + z * scene.scale) * Math.cos(tilt) - TILE_TOP * scene.scale * Math.sin(tilt),
    hexRadius: scene.scale,
  };
}
