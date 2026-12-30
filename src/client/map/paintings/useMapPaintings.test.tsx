import { existsSync } from "node:fs";
import { renderHook, waitFor } from "@testing-library/react";
import { ImageLoader, Vector3 } from "three";
import { afterEach, expect, it, vi } from "vitest";
import { hexCentre } from "../../hexCentre";
import { hexPictureCamera } from "../hexPictureCamera";
import { TILE_TOP } from "../TILE_TOP";
import { exhaustedPaintingNameOf } from "./exhaustedPaintingNameOf";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";
import { outlineOfFrame } from "./outlineOfFrame";
import { PAINTING_FRAMES } from "./PAINTING_FRAMES";
import { paintingFileOf } from "./paintingFileOf";
import { paintingGeometry } from "./paintingGeometry";
import { useMapPaintings } from "./useMapPaintings";

const MISSING = paintingFileOf("forest-1");

afterEach(() => {
  vi.restoreAllMocks();
});

it("has a file for every painting of the map", () => {
  const files = MAP_PAINTINGS.map(({ name }) => `public${paintingFileOf(name)}`);
  expect(files.filter((file) => !existsSync(file))).toEqual([]);
});

it("names a painting that fails to load and keeps the others", async () => {
  vi.spyOn(ImageLoader.prototype, "loadAsync").mockImplementation(async (file) =>
    file === MISSING ? Promise.reject(new Error("not found")) : Promise.resolve(new Image()),
  );
  const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
  const { result } = renderHook(() => useMapPaintings());
  await waitFor(() => {
    expect(result.current).not.toBeNull();
  });
  expect(logged).toHaveBeenCalledExactlyOnceWith(`The map painting ${MISSING} did not load.`);
  const missing = MAP_PAINTINGS.filter(({ name }) => result.current?.[name] === undefined);
  expect(missing.map(({ name }) => name)).toEqual(["forest-1"]);
  const greyed = MAP_PAINTINGS.filter(
    ({ name }) => result.current?.[exhaustedPaintingNameOf(name)] !== undefined,
  );
  expect(new Set(greyed.map(({ layer }) => layer))).toEqual(new Set(["land", "coast"]));
});

it("lays a tile's painting over exactly its hex, seen from the camera", () => {
  const { width, height } = PAINTING_FRAMES.tile;
  const [x, z] = hexCentre("2,-1");
  const camera = hexPictureCamera("2,-1");
  camera.updateMatrixWorld();
  const geometry = paintingGeometry(
    PAINTING_FRAMES.tile,
    outlineOfFrame(PAINTING_FRAMES.tile),
  ).translate(x, TILE_TOP, z);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox ?? { min: new Vector3(), max: new Vector3() };
  const leftTop = new Vector3(min.x, TILE_TOP, min.z).project(camera);
  const rightBottom = new Vector3(max.x, TILE_TOP, max.z).project(camera);
  const across = ((rightBottom.x - leftTop.x) * (camera.right - camera.left)) / 2;
  const down = ((leftTop.y - rightBottom.y) * (camera.top - camera.bottom)) / 2;
  expect(across).toBeCloseTo((width * Math.sqrt(3)) / 320);
  expect(down / across).toBeCloseTo(height / width, 2);
});
