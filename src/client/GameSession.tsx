import type { ReactElement } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import { connectionNoticeText } from "./connectionNoticeText";
import { GameBoard } from "./GameBoard";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import { ReloadRequest } from "./ReloadRequest";
import { useGameStoreState } from "./useGameStoreState";

type Props = {
  readonly store: GameStore;
  readonly isGuest: boolean;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly parts: GameScreenParts;
  readonly onReload: () => void;
};

export function GameSession({ store, onReload, ...game }: Props): ReactElement {
  const state = useGameStoreState(store);
  if (state.connection === "outdated") {
    return <ReloadRequest onReload={onReload} />;
  }
  if (state.view === null) {
    return <p className={styles["notice"]}>{connectionNoticeText(state.connection)}</p>;
  }
  return (
    <GameBoard key={state.matchNumber} store={store} view={state.view} state={state} {...game} />
  );
}
