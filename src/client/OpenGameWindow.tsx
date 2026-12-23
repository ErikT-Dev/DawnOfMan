import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { DiscoveriesWindow } from "./DiscoveriesWindow";
import { GameMenu } from "./GameMenu";
import type { GameWindow } from "./GameWindow";
import { TraditionsWindow } from "./TraditionsWindow";

type Props = {
  readonly view: PlayerView;
  readonly window: GameWindow;
  readonly isGuest: boolean;
  readonly onSend: (intent: GameIntent) => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function OpenGameWindow({
  view,
  window,
  isGuest,
  onSend,
  onClose,
  children,
}: Props): ReactElement | null {
  switch (window) {
    case "discoveries":
      return (
        <DiscoveriesWindow view={view} onSend={onSend} onClose={onClose}>
          {children}
        </DiscoveriesWindow>
      );
    case "traditions":
      return (
        <TraditionsWindow view={view} onSend={onSend} onClose={onClose}>
          {children}
        </TraditionsWindow>
      );
    case "menu":
      return (
        <GameMenu isGuest={isGuest} onClose={onClose}>
          {children}
        </GameMenu>
      );
  }
}
