import { Texture } from "three";

export class PaintingTexture extends Texture<HTMLImageElement> {
  constructor(picture: HTMLImageElement) {
    super(picture);
    this.premultiplyAlpha = true;
    this.needsUpdate = true;
  }
}
