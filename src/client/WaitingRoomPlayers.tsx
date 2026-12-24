import type { ReactElement } from "react";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import type { RoomView } from "../shared/RoomView";
import { PlayerIconImage } from "./PlayerIconImage";
import site from "./site.module.css";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
};

function answerMark(room: RoomView, { hasAccepted }: RoomPlayerView): ReactElement | null {
  if (hasAccepted) {
    return <span className={styles["accepted"]}>Accepted</span>;
  }
  return room.startQuestionEndsAt === null ? null : (
    <span className={styles["unanswered"]}>No answer yet</span>
  );
}

export function WaitingRoomPlayers({ room }: Props): ReactElement {
  const freePlaces = Array.from({ length: room.size - room.players.length });
  return (
    <section className={styles["playersSection"]} aria-labelledby="players-heading">
      <h3 id="players-heading" className={site["subtitle"]}>
        Players ({room.players.length} of {room.size})
      </h3>
      <ul className={styles["players"]} aria-labelledby="players-heading">
        {room.players.map((player, place) => (
          <li key={place} className={styles["player"]}>
            <PlayerIconImage icon={player.icon} size="medium" />
            <span className={styles["playerName"]}>
              {player.isYou ? `${player.username} (you)` : player.username}
            </span>
            {player.isOwner ? <span className={styles["owner"]}>Owner</span> : null}
            {answerMark(room, player)}
          </li>
        ))}
        {freePlaces.map((unused, place) => (
          <li key={room.players.length + place} className={styles["freePlace"]}>
            Free place
          </li>
        ))}
      </ul>
    </section>
  );
}
