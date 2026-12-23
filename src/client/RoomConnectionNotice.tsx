import type { ReactElement } from "react";
import { connectionNoticeText } from "./connectionNoticeText";
import type { GameStore } from "./GameStore";
import { ReloadRequest } from "./ReloadRequest";
import site from "./site.module.css";
import { useGameStoreState } from "./useGameStoreState";

type Props = {
  readonly store: GameStore;
  readonly onReload: () => void;
};

export function RoomConnectionNotice({ store, onReload }: Props): ReactElement | null {
  const { connection } = useGameStoreState(store);
  if (connection === "outdated") {
    return <ReloadRequest onReload={onReload} />;
  }
  return connection === "reconnecting" ? (
    <p className={site["text"]} role="status">
      {connectionNoticeText(connection)}
    </p>
  ) : null;
}
