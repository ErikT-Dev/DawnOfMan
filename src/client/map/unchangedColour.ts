import { Color, LinearSRGBColorSpace } from "three";
import { readDesignToken } from "../readDesignToken";

export function unchangedColour(token: string): Color {
  return new Color().setStyle(readDesignToken(token), LinearSRGBColorSpace);
}
