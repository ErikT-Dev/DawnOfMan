import type { ReactElement } from "react";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import { ChatMuteButton } from "./ChatMuteButton";
import type { ChatStore } from "./ChatStore";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import styles from "./RoomChat.module.css";

type Props = {
  readonly chat: ChatStore;
  readonly players: ReadonlyArray<RoomPlayerView>;
  readonly muted: ReadonlyArray<number>;
};

export function ChatPlayers({ chat, players, muted }: Props): ReactElement | null {
  const others = players.filter(({ isYou }) => !isYou);
  const mutedWhoLeft = muted.filter((id) => !players.some(({ chatId }) => chatId === id));
  if (others.length + mutedWhoLeft.length === 0) {
    return null;
  }
  return (
    <ul className={styles["players"]} aria-label="Who is in the chat">
      {others.map(({ chatId, account, username, icon }, place) => (
        <li key={chatId ?? `place-${String(place)}`} className={styles["player"]}>
          <PlayerIconImage icon={icon} size="small" />
          <span className={styles["playerName"]}>
            <PlayerNameLink account={account} username={username} />
          </span>
          {chatId === null ? null : (
            <ChatMuteButton
              chat={chat}
              player={chatId}
              username={username}
              isMuted={muted.includes(chatId)}
            />
          )}
        </li>
      ))}
      {mutedWhoLeft.map((id) => (
        <li key={id} className={styles["player"]}>
          <span className={styles["playerName"]}>A player who left</span>
          <ChatMuteButton chat={chat} player={id} username="a player who left" isMuted />
        </li>
      ))}
    </ul>
  );
}
