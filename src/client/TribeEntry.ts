import type { HexKey } from "../shared/HexKey";
import type { GameIconName } from "./icons/GameIconName";

export type TribeEntry = {
  readonly id: number;
  readonly number: number;
  readonly at: HexKey;
  readonly icon: GameIconName;
  readonly name: string;
  readonly tile: string;
  readonly isTapped: boolean;
  readonly isNew: boolean;
  readonly fullText: string;
};
