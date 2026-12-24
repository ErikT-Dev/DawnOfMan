import type { ReactElement } from "react";
import type { ChatStore } from "./ChatStore";
import styles from "./RoomChat.module.css";

type Props = {
  readonly chat: ChatStore;
  readonly player: number;
  readonly username: string;
  readonly isMuted: boolean;
};

export function ChatMuteButton({ chat, player, username, isMuted }: Props): ReactElement {
  return (
    <>
      {isMuted ? <span className={styles["muted"]}>Muted</span> : null}
      <button
        type="button"
        className={styles["mute"]}
        aria-label={`${isMuted ? "Unmute" : "Mute"} ${username}`}
        onClick={() => {
          if (isMuted) {
            chat.unmute(player);
          } else {
            chat.mute(player);
          }
        }}
      >
        {isMuted ? "Unmute" : "Mute"}
      </button>
    </>
  );
}
