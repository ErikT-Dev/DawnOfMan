import type { ReactElement } from "react";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import type { ChatStore } from "./ChatStore";
import styles from "./GameChat.module.css";
import { ownChatIdIn } from "./ownChatIdIn";
import place from "./SharedPlace.module.css";
import { unreadChatCount } from "./unreadChatCount";
import { useChatState } from "./useChatState";

type Props = {
  readonly chat: ChatStore;
  readonly players: ReadonlyArray<RoomPlayerView>;
  readonly onOpen: () => void;
};

export function GameChatButton({ chat, players, onOpen }: Props): ReactElement {
  const unread = unreadChatCount(useChatState(chat), ownChatIdIn(players));
  return (
    <button type="button" className={place["open"]} aria-expanded={false} onClick={onOpen}>
      Chat{" "}
      <span aria-live="polite">
        {unread === 0 ? null : (
          <span className={styles["unread"]}>
            {unread} <span className={styles["unreadWord"]}>unread</span>
          </span>
        )}
      </span>
    </button>
  );
}
