import type { HexKey } from "../shared/HexKey";
import type { UnitKind } from "../shared/UnitKind";
import type { Tribe } from "./Tribe";

export type Fighter = {
  readonly tribe: Tribe;
  readonly kind: UnitKind;
  readonly at: HexKey;
  readonly isAttacked: boolean;
};
