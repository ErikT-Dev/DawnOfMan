import { useState } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { GameWindow } from "./GameWindow";
import type { GameWindowState } from "./GameWindowState";
import { isStillPlaying } from "./isStillPlaying";

export function useGameWindow(view: PlayerView): GameWindowState {
  const [opened, setOpenWindow] = useState<GameWindow | null>(null);
  const openWindow = opened === "leave_match" && !isStillPlaying(view) ? null : opened;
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
