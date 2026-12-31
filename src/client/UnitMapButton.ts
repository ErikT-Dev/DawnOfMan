import type { HexKey } from "../shared/HexKey";

export type UnitMapButton = {
  readonly action: "forage" | "hunt" | "scout";
  readonly label: string;
  readonly name: string;
  readonly price: string | null;
  readonly unit: HexKey;
  readonly at: HexKey;
};
