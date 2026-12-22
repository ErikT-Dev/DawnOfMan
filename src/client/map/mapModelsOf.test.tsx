import { readFileSync } from "node:fs";
import { BoxGeometry, Group, Mesh, MeshStandardMaterial, Scene } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { describe, expect, it } from "vitest";
import { mapModelsOf } from "./mapModelsOf";

function bytesOf(path: string): ArrayBuffer {
  const file = readFileSync(path);
  const bytes = new Uint8Array(new ArrayBuffer(file.byteLength));
  bytes.set(file);
  return bytes.buffer;
}

describe("mapModelsOf", () => {
  it("finds the Meadows tile in the exported tiles as one flat-shaded painted part", async () => {
    const loaded = await new GLTFLoader().parseAsync(bytesOf("public/models/tiles.glb"), "");
    const meadows = mapModelsOf([loaded.scene])["meadows-1"];
    expect(meadows).toHaveLength(1);
    const material = meadows?.[0]?.material;
    expect(material?.name).toBe("palette");
    expect(material).toBeInstanceOf(MeshStandardMaterial);
    expect(material instanceof MeshStandardMaterial && material.vertexColors).toBe(true);
    expect(material instanceof MeshStandardMaterial && material.flatShading).toBe(true);
  });

  it("keeps every part of a model made of several meshes", () => {
    const palette = new MeshStandardMaterial({ name: "palette" });
    const tribe = new MeshStandardMaterial({ name: "tribe" });
    const piece = new Group();
    piece.name = "piece";
    piece.add(new Mesh(new BoxGeometry(), palette), new Mesh(new BoxGeometry(), tribe));
    const scene = new Scene();
    scene.add(piece);
    const model = mapModelsOf([scene])["piece"];
    expect(model?.map((part) => part.material)).toEqual([palette, tribe]);
  });
});
