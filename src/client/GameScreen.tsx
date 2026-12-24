import type { ReactElement } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import { GameSession } from "./GameSession";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";

type Props = {
  readonly store: GameStore | null;
  readonly isGuest: boolean;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly chatPlayers: ReadonlyArray<RoomPlayerView>;
  readonly parts: GameScreenParts;
  readonly onReload: () => void;
};

export function GameScreen({ store, ...game }: Props): ReactElement {
  if (store === null) {
    return <p className={styles["notice"]}>Connecting to the match.</p>;
  }
  return <GameSession store={store} {...game} />;
}
