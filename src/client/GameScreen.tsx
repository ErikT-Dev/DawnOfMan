import type { ReactElement } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { SessionToken } from "../shared/SessionToken";
import { GameSession } from "./GameSession";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { LoginWatch } from "./LoginWatch";
import { useOpenGameStore } from "./useOpenGameStore";

type Props = {
  readonly roomCode: string;
  readonly token: SessionToken;
  readonly isGuest: boolean;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly parts: GameScreenParts;
  readonly logins: LoginWatch;
  readonly onReload: () => void;
};

export function GameScreen({ roomCode, token, logins, onReload, ...game }: Props): ReactElement {
  const store = useOpenGameStore(game.parts.openGameHost, roomCode, token, logins);
  if (store === null) {
    return <p className={styles["notice"]}>Connecting to the match.</p>;
  }
  return <GameSession store={store} {...game} onReload={onReload} />;
}
