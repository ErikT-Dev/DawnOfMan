import type { HexKey } from "./HexKey";
import type { UnitActionCheck } from "./UnitActionCheck";

export type UnitChecks = {
  readonly unit: HexKey;
  readonly canAct: boolean;
  readonly actions: ReadonlyArray<UnitActionCheck>;
};
