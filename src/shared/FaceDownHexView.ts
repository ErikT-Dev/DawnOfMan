import type { HexKey } from "./HexKey";

export type FaceDownHexView = {
  readonly kind: "face_down";
  readonly at: HexKey;
};
