import type { ClosedTile } from "../shared/ClosedTile";
import type { PlayerView } from "../shared/PlayerView";
import { landAt } from "./landAt";

export function closedTileText(view: PlayerView, { at, why }: ClosedTile): string {
  switch (why) {
    case "land":
      return `${landAt(view, at)}: closed`;
    case "storm":
      return "Storm: closed";
    case "straight_crossing":
      return "No straight crossing";
  }
}
