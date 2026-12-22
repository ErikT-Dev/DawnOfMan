import type { GameIconName } from "./icons/GameIconName";

export type TrackRow = {
  readonly name: string;
  readonly value: string;
  readonly form: "tile" | "wideTile" | "line" | { readonly filled: number; readonly limit: number };
  readonly icon: GameIconName | null;
};
