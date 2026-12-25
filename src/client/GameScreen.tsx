import type { ReactElement, ReactNode } from "react";
import type { RoomView } from "../shared/RoomView";
import { GameSession } from "./GameSession";
import styles from "./GameScreen.module.css";
import type { GameRoomSteps } from "./GameRoomSteps";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";

type Props = {
  readonly store: GameStore | null;
  readonly isGuest: boolean;
  readonly room: RoomView;
  readonly steps: GameRoomSteps;
  readonly parts: GameScreenParts;
  readonly matchRecord: ReactNode;
  readonly onReload: () => void;
};

export function GameScreen({ store, ...game }: Props): ReactElement {
  if (store === null) {
    return <p className={styles["notice"]}>Connecting to the match.</p>;
  }
  return <GameSession store={store} {...game} />;
}
