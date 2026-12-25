import { useState } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { GameWindow } from "./GameWindow";
import type { GameWindowState } from "./GameWindowState";
import { isStillPlaying } from "./isStillPlaying";

export function useGameWindow(view: PlayerView, hasRecord: boolean): GameWindowState {
  const [opened, setOpenWindow] = useState<GameWindow | null>(null);
  const isGone =
    (opened === "leave_match" && !isStillPlaying(view)) ||
    (opened === "match_record" && !hasRecord);
  const openWindow = isGone ? null : opened;
  return {
    openWindow,
    toggleWindow: (toggled) => {
      setOpenWindow(openWindow === toggled ? null : toggled);
    },
    closeWindow: () => {
      setOpenWindow(null);
    },
  };
}
