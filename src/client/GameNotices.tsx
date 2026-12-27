import type { ReactElement } from "react";
import type { ConnectionStatus } from "../shared/ConnectionStatus";
import { connectionNoticeText } from "./connectionNoticeText";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import type { PendingAction } from "./PendingAction";
import { pendingIntentText } from "./pendingIntentText";

type Props = {
  readonly connection: ConnectionStatus;
  readonly pending: ReadonlyArray<PendingAction>;
};

export function GameNotices({ connection, pending }: Props): ReactElement {
  const notices = [
    connectionNoticeText(connection),
    ...pending.map(({ intent }) => pendingIntentText(intent)),
  ].filter((notice) => notice !== null);
  return (
    <div role="status" className={styles["status"]}>
      {notices.map((notice, index) => (
        <p key={`${index}-${notice}`} className={styles["notice"]}>
          <StatText text={notice} tone="own-light" />
        </p>
      ))}
    </div>
  );
}
