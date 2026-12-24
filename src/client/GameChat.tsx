import { useEffect, useRef, type ReactElement } from "react";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import type { ChatStore } from "./ChatStore";
import styles from "./GameChat.module.css";
import { GameChatButton } from "./GameChatButton";
import { RoomChat } from "./RoomChat";
import site from "./site.module.css";

type Props = {
  readonly chat: ChatStore;
  readonly players: ReadonlyArray<RoomPlayerView>;
  readonly isOpen: boolean;
  readonly onOpen: () => void;
  readonly onClose: () => void;
};

export function GameChat({ chat, players, isOpen, onOpen, onClose }: Props): ReactElement {
  const place = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(isOpen);
  useEffect(() => {
    if (wasOpen.current !== isOpen) {
      wasOpen.current = isOpen;
      place.current?.querySelector<HTMLElement>(isOpen ? "textarea" : "button")?.focus();
    }
  }, [isOpen]);
  useEffect(() => {
    const panel = place.current;
    function closeOnEscape(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        onClose();
      }
    }
    panel?.addEventListener("keydown", closeOnEscape);
    return () => {
      panel?.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);
  return (
    <div ref={place} className={isOpen ? styles["panel"] : styles["button"]}>
      {isOpen ? (
        <RoomChat
          chat={chat}
          players={players}
          closeButton={
            <button
              type="button"
              className={`${site["link"] ?? ""} ${styles["close"] ?? ""}`}
              aria-label="Close chat"
              onClick={onClose}
            >
              Close
            </button>
          }
        />
      ) : (
        <GameChatButton chat={chat} players={players} onOpen={onOpen} />
      )}
    </div>
  );
}
