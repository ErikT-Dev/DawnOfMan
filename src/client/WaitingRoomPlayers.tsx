import type { ReactElement } from "react";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
import type { RoomView } from "../shared/RoomView";
import type { SavedGamePlayerView } from "../shared/SavedGamePlayerView";
import type { SavedGameView } from "../shared/SavedGameView";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import site from "./site.module.css";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly savedGame: SavedGameView | null;
};

function answerMark(room: RoomView, { hasAccepted }: RoomPlayerView): ReactElement | null {
  if (hasAccepted) {
    return <span className={styles["accepted"]}>Accepted</span>;
  }
  return room.startQuestionEndsAt === null ? null : (
    <span className={styles["unanswered"]}>No answer yet</span>
  );
}

function missingPlayers(savedGame: SavedGameView | null): ReadonlyArray<SavedGamePlayerView> {
  return (savedGame?.players ?? []).filter(({ hasLeft, isWaiting }) => !hasLeft && !isWaiting);
}

function freePlace(missing: SavedGamePlayerView | undefined): ReactElement {
  return missing === undefined ? (
    <>Free place</>
  ) : (
    <>
      <PlayerIconImage icon={missing.icon} size="medium" />
      <span className={styles["missingName"]}>
        <PlayerNameLink account={missing.account} username={missing.username} />
      </span>
      <span className={styles["unanswered"]}>Not here yet</span>
    </>
  );
}

export function WaitingRoomPlayers({ room, savedGame }: Props): ReactElement {
  const missing = missingPlayers(savedGame);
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
              <PlayerNameLink account={player.account} username={player.username} />
              {player.isYou ? " (you)" : null}
            </span>
            {player.isOwner ? <span className={styles["owner"]}>Owner</span> : null}
            {answerMark(room, player)}
          </li>
        ))}
        {freePlaces.map((unused, place) => (
          <li key={room.players.length + place} className={styles["freePlace"]}>
            {freePlace(missing[place])}
          </li>
        ))}
      </ul>
    </section>
  );
}
