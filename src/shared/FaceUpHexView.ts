import type { HexKey } from "./HexKey";
import type { LandType } from "./LandType";

export type FaceUpHexView = {
  readonly kind: "face_up";
  readonly at: HexKey;
  readonly hex: number;
  readonly land: LandType;
};
