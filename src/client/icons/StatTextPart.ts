import type { GameIconName } from "./GameIconName";

export type StatTextPart = {
  readonly text: string;
  readonly icon: GameIconName | null;
};
