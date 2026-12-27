import type { TileBonus } from "../shared/TileBonus";
import { tileConditionText } from "./tileConditionText";

export function tileBonusName({
  hexes,
  connectedTo,
}: Pick<TileBonus, "hexes" | "connectedTo">): string {
  return connectedTo === null ? hexes : `${hexes} ${tileConditionText(connectedTo)}`;
}
