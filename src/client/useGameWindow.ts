import { useState } from "react";
import type { GameWindow } from "./GameWindow";
import type { GameWindowState } from "./GameWindowState";

export function useGameWindow(): GameWindowState {
  const [openWindow, setOpenWindow] = useState<GameWindow | null>(null);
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
