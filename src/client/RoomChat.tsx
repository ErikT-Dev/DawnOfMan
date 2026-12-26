import { useEffect, useId, type ReactElement, type ReactNode } from "react";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import { ChatForm } from "./ChatForm";
import { ChatMessages } from "./ChatMessages";
import { ChatPlayers } from "./ChatPlayers";
import type { ChatStore } from "./ChatStore";
import { ownChatIdIn } from "./ownChatIdIn";
import type { PanelSurface } from "./PanelSurface";
import styles from "./RoomChat.module.css";
import site from "./site.module.css";
import { useChatState } from "./useChatState";

type Props = {
  readonly chat: ChatStore;
  readonly players: ReadonlyArray<RoomPlayerView>;
  readonly surface: PanelSurface;
  readonly closeButton: ReactNode;
};

export function RoomChat({ chat, players, surface, closeButton }: Props): ReactElement {
  const state = useChatState(chat);
  const { messages, muted, newestArrival } = state;
  const headingId = useId();
  useEffect(() => {
    chat.markRead();
  }, [chat, messages]);
  return (
    <section
      className={`${styles["chat"] ?? ""} ${styles[surface] ?? ""}`}
      aria-labelledby={headingId}
    >
      <div className={site["header"]}>
        <h2 id={headingId} className={site["subtitle"]}>
          Chat
        </h2>
        {closeButton}
      </div>
      <ChatPlayers chat={chat} players={players} muted={muted} />
      <ChatMessages messages={messages} ownChatId={ownChatIdIn(players)} />
      <p className={styles["announcement"]} aria-live="polite">
        {newestArrival === null ? "" : `${newestArrival.username}: ${newestArrival.text}`}
      </p>
      <ChatForm chat={chat} state={state} />
    </section>
  );
}
