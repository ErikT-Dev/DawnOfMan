import type { MeshBasicMaterialParameters } from "three";
import { OVERLAY_BLENDING } from "./OVERLAY_BLENDING";

export function overlayMaterial(colour: string, opacity: number): [MeshBasicMaterialParameters] {
  return [{ ...OVERLAY_BLENDING, color: colour, opacity, depthTest: false, toneMapped: false }];
}
