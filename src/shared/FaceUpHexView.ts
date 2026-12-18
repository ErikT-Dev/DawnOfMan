import type { EventSpot } from "./EventSpot";
import type { ExtraType } from "./ExtraType";
import type { ForageType } from "./ForageType";
import type { HexEffect } from "./HexEffect";
import type { HexKey } from "./HexKey";
import type { LandType } from "./LandType";
import type { Seat } from "./Seat";

export type FaceUpHexView = {
  readonly kind: "face_up";
  readonly at: HexKey;
  readonly hex: number;
  readonly land: LandType;
  readonly forage: ForageType;
  readonly extra: ExtraType;
  readonly effect: HexEffect;
  readonly exhaustedBy: Seat | null;
  readonly isRecovered: boolean;
  readonly eventSpots: ReadonlyArray<EventSpot>;
  readonly needsPlentyChoice: boolean;
};
