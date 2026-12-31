import type { HexKey } from "../shared/HexKey";

export type UnitMapButton = {
  readonly action: "forage" | "hunt";
  readonly name: string;
  readonly price: string | null;
  readonly at: HexKey;
};
