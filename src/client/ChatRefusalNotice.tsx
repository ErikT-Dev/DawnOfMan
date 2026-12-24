import type { ReactElement } from "react";
import { ChatWaitTimeLeft } from "./ChatWaitTimeLeft";
import { REASON_TEXTS } from "./REASON_TEXTS";
import styles from "./RoomChat.module.css";
import type { ShownChatRefusal } from "./ShownChatRefusal";

type Props = {
  readonly refusal: ShownChatRefusal;
};

export function ChatRefusalNotice({ refusal }: Props): ReactElement {
  const { reason, canSendAgainAt } = refusal;
  return (
    <div className={styles["refusal"]}>
      <p role="alert">{REASON_TEXTS[reason]}</p>
      {canSendAgainAt === null ? null : <ChatWaitTimeLeft endsAt={canSendAgainAt} />}
    </div>
  );
}
