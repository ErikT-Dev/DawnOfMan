import { OrthographicCamera, Vector3 } from "three";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { CAMERA_POSITION } from "./CAMERA_POSITION";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { FOG_HEXES } from "./FOG_HEXES";
import { scenePlaceOf } from "./scenePlaceOf";
import { TILE_TOP } from "./TILE_TOP";
import { tilePlaceOf } from "./tilePlaceOf";

const CANVAS = { width: 1280, height: 720 };
const ROOM = { width: 700, height: 500, offset: { x: -40, y: -12 } };
const TILES: ReadonlyArray<HexKey> = ["0,0", "3,-2", "-4,5"];

describe("tilePlaceOf", () => {
  it("gives the place where the map's camera draws the top of a tile", () => {
    const { width, height } = CANVAS;
    const camera = new OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 1, 5000);
    camera.position.set(...CAMERA_POSITION);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    const scene = scenePlaceOf(FOG_HEXES, CAMERA_TILT, { zoom: 1.8, panX: 90, panY: -35 }, ROOM);
    for (const at of TILES) {
      const [x, z] = hexCentre(at);
      const { scale } = scene;
      const drawn = new Vector3(scene.x + x * scale, TILE_TOP * scale, scene.z + z * scale);
      drawn.project(camera);
      const place = tilePlaceOf(scene, CAMERA_TILT, at);
      expect(place.x).toBeCloseTo((drawn.x * width) / 2, 3);
      expect(place.y).toBeCloseTo((-drawn.y * height) / 2, 3);
    }
  });
});
