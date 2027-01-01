import type { ExtraType } from "../../src/shared/ExtraType";
import type { HexKey } from "../../src/shared/HexKey";
import type { LandType } from "../../src/shared/LandType";
import type { Seat } from "../../src/shared/Seat";
import type { TribeView } from "../../src/shared/TribeView";

export type MapExhibit = {
  readonly at: HexKey;
  readonly name: string;
  readonly land: LandType;
  readonly extra: ExtraType | null;
  readonly seat: Seat;
  readonly pieces: Partial<Pick<TribeView, "units" | "settlements" | "domesticated">>;
};
