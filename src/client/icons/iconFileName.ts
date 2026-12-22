import type { GameIconName } from "./GameIconName";

export function iconFileName(name: GameIconName): string {
  return `${name.toLowerCase().replaceAll(" ", "-")}.svg`;
}
