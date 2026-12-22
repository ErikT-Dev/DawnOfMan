import type { GameWindow } from "./GameWindow";

export type GameWindowState = {
  readonly openWindow: GameWindow | null;
  readonly toggleWindow: (window: GameWindow) => void;
  readonly closeWindow: () => void;
};
