import { useState } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TileAction } from "./TileAction";
import { tileActionChoiceOf } from "./tileActionChoiceOf";
import type { TileChoice } from "./TileChoice";

type StartedTileAction = {
  readonly choice: TileChoice | null;
  readonly start: (action: TileAction | null) => void;
};

export function useTileAction(view: PlayerView): StartedTileAction {
  const [action, setAction] = useState<TileAction | null>(null);
  const choice = action === null ? null : tileActionChoiceOf(view, action);
  if (action !== null && choice === null) {
    setAction(null);
  }
  return { choice, start: setAction };
}
