import type { ReactElement } from "react";
import type { ChatMessageView } from "../shared/ChatMessageView";
import { chatTimeText } from "./chatTimeText";
import styles from "./RoomChat.module.css";

type Props = {
  readonly message: ChatMessageView;
  readonly openedAt: number;
  readonly isOwn: boolean;
};

export function ChatMessageItem({ message, openedAt, isOwn }: Props): ReactElement {
  const { username, text, sentAt } = message;
  return (
    <li className={isOwn ? styles["ownMessage"] : styles["message"]}>
      <p className={styles["messageHeader"]}>
        <span className={styles["sender"]}>{isOwn ? "You" : username}</span>{" "}
        <time className={styles["time"]} dateTime={new Date(sentAt).toISOString()}>
          {chatTimeText(sentAt, openedAt)}
        </time>
      </p>
      <p className={styles["text"]} dir="auto">
        {text}
      </p>
    </li>
  );
}
