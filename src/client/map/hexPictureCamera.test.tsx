import { Vector3 } from "three";
import { expect, it } from "vitest";
import { HEX_PICTURE } from "../HEX_PICTURE";
import { hexCentre } from "../hexCentre";
import { hexPictureCamera } from "./hexPictureCamera";
import { TILE_TOP } from "./TILE_TOP";

const HEX_RADIUS = 0.97;

it("sees the hex as large as the outline drawn around it", () => {
  const [x, z] = hexCentre("2,-1");
  const camera = hexPictureCamera("2,-1");
  camera.updateMatrixWorld();
  const back = new Vector3(x, TILE_TOP, z - HEX_RADIUS).project(camera);
  const right = new Vector3(x + (HEX_RADIUS * Math.sqrt(3)) / 2, TILE_TOP, z).project(camera);
  expect(back.x).toBeCloseTo(0);
  expect(back.y).toBeCloseTo(HEX_PICTURE.hexHeight / HEX_PICTURE.height);
  expect(right.x).toBeCloseTo(HEX_PICTURE.hexWidth / HEX_PICTURE.width);
  expect(right.y).toBeCloseTo(0);
});
