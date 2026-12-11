import type { ReactElement } from "react";
import type { SessionToken } from "../shared/SessionToken";
import { GameSession } from "./GameSession";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import { useOpenGameStore } from "./useOpenGameStore";

type Props = {
  readonly roomCode: string;
  readonly token: SessionToken;
  readonly players: ReadonlyArray<string>;
  readonly parts: GameScreenParts;
  readonly onReload: () => void;
};

export function GameScreen({ roomCode, token, players, parts, onReload }: Props): ReactElement {
  const store = useOpenGameStore(parts.openGameHost, roomCode, token);
  if (store === null) {
    return <p className={styles["notice"]}>Connecting to the match.</p>;
  }
  return <GameSession store={store} players={players} parts={parts} onReload={onReload} />;
}
