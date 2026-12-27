import type { PlayerView } from "../shared/PlayerView";
import { goldTile } from "./goldTile";
import { isStillPlaying } from "./isStillPlaying";
import { myUnits } from "./myUnits";
import type { PendingAction } from "./PendingAction";
import type { TileChoice } from "./TileChoice";

export function waitingTileChoiceOf(
  view: PlayerView,
  pending: ReadonlyArray<PendingAction>,
): TileChoice | null {
  const { waitingChoice } = view;
  const isAnswered = pending.some(({ intent }) => intent.type === waitingChoice?.kind);
  if (waitingChoice?.by !== view.seat || isAnswered || !isStillPlaying(view)) {
    return null;
  }
  switch (waitingChoice.kind) {
    case "make_room":
      return null;
    case "lose_unit":
      return {
        id: "lose a unit",
        sentence: "Click the glowing tile of the unit to lose.",
        tiles: myUnits(view).map(({ at }) =>
          goldTile(at, { label: "Lose this", action: "Lose" }, { type: "lose_unit", at }),
        ),
        closedTiles: [],
      };
    case "escape":
      return {
        id: `escape from ${waitingChoice.at}`,
        sentence: "Click a glowing tile for your unit to escape to.",
        tiles: view.own.tileChoices.escape.map(({ at, path }) =>
          goldTile(at, { label: "Escape here", action: "Escape" }, { type: "escape", path }),
        ),
        closedTiles: [],
      };
  }
}
