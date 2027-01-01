import type { HexKey } from "../../shared/HexKey";

export type ShownUnit = {
  readonly id: number;
  readonly at: HexKey;
  readonly canAct: boolean;
};
