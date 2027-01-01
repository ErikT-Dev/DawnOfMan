import type { HexKey } from "../shared/HexKey";
import type { EventHint } from "./EventHint";

export type UnitMapButton = {
  readonly action: "forage" | "hunt" | "scout";
  readonly label: string;
  readonly name: string;
  readonly price: string | null;
  readonly hint: EventHint | null;
  readonly unit: HexKey;
  readonly at: HexKey;
};
