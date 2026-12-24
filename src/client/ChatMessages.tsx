import { useState, type ReactElement } from "react";
import type { ChatMessageView } from "../shared/ChatMessageView";
import { ChatMessageItem } from "./ChatMessageItem";
import { latestOwnMessageId } from "./latestOwnMessageId";
import styles from "./RoomChat.module.css";
import { useNewestInView } from "./useNewestInView";

type Props = {
  readonly messages: ReadonlyArray<ChatMessageView> | null;
  readonly ownChatId: number | null;
};

export function ChatMessages({ messages, ownChatId }: Props): ReactElement {
  const known = messages ?? [];
  const [openedAt] = useState(() => Date.now());
  const { listRef, isAtNewest, noteScroll, showNewest } = useNewestInView(
    latestOwnMessageId(known, ownChatId),
  );
  return (
    <div className={styles["messagesFrame"]}>
      <aside
        ref={listRef}
        className={styles["messages"]}
        aria-label="Chat messages"
        tabIndex={0}
        onScroll={noteScroll}
      >
        {known.length === 0 ? (
          <p className={styles["empty"]}>
            {messages === null ? "Getting the messages." : "No messages yet."}
          </p>
        ) : (
          <ol className={styles["messageList"]}>
            {known.map((message) => (
              <ChatMessageItem
                key={message.id}
                message={message}
                openedAt={openedAt}
                isOwn={message.from === ownChatId}
              />
            ))}
          </ol>
        )}
      </aside>
      {isAtNewest ? null : (
        <button type="button" className={styles["newest"]} onClick={showNewest}>
          Newest messages
        </button>
      )}
    </div>
  );
}
