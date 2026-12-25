import type { ReactElement, ReactNode } from "react";
import type { RoomSize } from "../shared/RoomSize";
import type { RoomView } from "../shared/RoomView";
import type { SavedGameView } from "../shared/SavedGameView";
import { isSavedGameRoom } from "./isSavedGameRoom";
import { RoomSizeControl } from "./RoomSizeControl";
import site from "./site.module.css";
import { StartQuestion } from "./StartQuestion";
import styles from "./WaitingRoom.module.css";
import { WaitingRoomPlayers } from "./WaitingRoomPlayers";

type Props = {
  readonly room: RoomView;
  readonly savedGame: SavedGameView | null;
  readonly clockOffsetMs: number;
  readonly accountLinks: ReactNode;
  readonly isSending: boolean;
  readonly onAccept: () => void;
  readonly onDecline: () => void;
  readonly onLeave: () => void;
  readonly onChangeSize: (size: RoomSize) => void;
  readonly chat: ReactNode;
};

function accessText(room: RoomView): string {
  if (isSavedGameRoom(room)) {
    return "The room of a saved game. The players still in the match join it from their saved games or with this code.";
  }
  return room.isPublic
    ? "A public room. Players join it from the lobby or with this code."
    : "A private room. Give this code to the other players so they can join.";
}

export function WaitingRoom(props: Props): ReactElement {
  const { room, savedGame, accountLinks, isSending, onLeave, onChangeSize, chat } = props;
  const isOwner = room.players.some((player) => player.isYou && player.isOwner);
  return (
    <div className={styles["waitingRoom"]}>
      <section className={site["panel"]} aria-labelledby="waiting-room-heading">
        <div className={site["header"]}>
          <h2 id="waiting-room-heading" className={site["title"]}>
            Waiting room
          </h2>
          <div className={styles["links"]}>
            <nav className={styles["links"]} aria-label="Site">
              {accountLinks}
            </nav>
            <button type="button" className={site["link"]} disabled={isSending} onClick={onLeave}>
              Leave room
            </button>
          </div>
        </div>
        <div className={`${site["card"] ?? ""} ${styles["room"] ?? ""}`}>
          <div>
            <dl className={styles["code"]}>
              <dt className={site["label"]}>Room code</dt>
              <dd className={styles["codeValue"]}>{room.code}</dd>
            </dl>
            <p className={site["muted"]}>{accessText(room)}</p>
          </div>
          {isOwner ? (
            <RoomSizeControl
              size={room.size}
              playerCount={room.players.length}
              onChange={onChangeSize}
            />
          ) : null}
        </div>
        <WaitingRoomPlayers room={room} savedGame={savedGame} />
        <StartQuestion {...props} />
      </section>
      <div className={styles["chat"]}>{chat}</div>
    </div>
  );
}
