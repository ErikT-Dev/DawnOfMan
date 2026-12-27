import { DataTexture, LinearFilter, RedFormat } from "three";
import { FOG_MASK_SIZE } from "./FOG_MASK_SIZE";

export class FogMaskTexture extends DataTexture {
  constructor(mask: Uint8Array<ArrayBuffer>) {
    super(mask, FOG_MASK_SIZE, FOG_MASK_SIZE, RedFormat);
    this.minFilter = LinearFilter;
    this.magFilter = LinearFilter;
    this.needsUpdate = true;
  }
}
