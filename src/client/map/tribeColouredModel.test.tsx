import { BoxGeometry, Color, MeshStandardMaterial } from "three";
import { describe, expect, it } from "vitest";
import { tribeColouredModel } from "./tribeColouredModel";

describe("tribeColouredModel", () => {
  it("gives only the tribe material the tribe colour and leaves the shared model as it was", () => {
    const geometry = new BoxGeometry();
    const palette = { geometry, material: new MeshStandardMaterial({ name: "palette" }) };
    const tribeMaterial = new MeshStandardMaterial({ name: "tribe", color: "#ffffff" });
    const tribe = { geometry, material: tribeMaterial };
    const [paletteAfter, tribeAfter] = tribeColouredModel([palette, tribe], "#b5462f");
    expect(paletteAfter).toBe(palette);
    expect(tribeAfter?.geometry).toBe(geometry);
    const recoloured = tribeAfter?.material;
    expect(recoloured).not.toBe(tribeMaterial);
    expect(recoloured instanceof MeshStandardMaterial && recoloured.color.getHexString()).toBe(
      new Color("#b5462f").getHexString(),
    );
    expect(tribeMaterial.color.getHexString()).toBe("ffffff");
  });
});
