import { GAME_ICON_NAMES } from "./icons/GAME_ICON_NAMES";
import type { GameIconName } from "./icons/GameIconName";

export function tileKindIconOf(hexes: string): GameIconName | null {
  return GAME_ICON_NAMES.find((name) => name === hexes || hexes.startsWith(`${name} `)) ?? null;
}
