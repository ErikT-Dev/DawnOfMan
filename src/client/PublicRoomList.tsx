import type { ReactElement } from "react";
import type { PublicRoomView } from "../shared/PublicRoomView";
import styles from "./Lobby.module.css";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import site from "./site.module.css";

type Props = {
  readonly rooms: ReadonlyArray<PublicRoomView> | null;
  readonly isSending: boolean;
  readonly onJoinRoom: (code: string) => void;
};

function emptyText(rooms: Props["rooms"]): string | null {
  if (rooms === null) {
    return "Getting the public rooms.";
  }
  return rooms.length === 0 ? "No public room has a free place right now." : null;
}

function freePlacesText({ size, players }: PublicRoomView): string {
  const free = size - players.length;
  return free === 1 ? "1 free place" : `${String(free)} free places`;
}

function namesIn({ players }: PublicRoomView): string {
  return players.map(({ username }) => username).join(", ");
}

export function PublicRoomList({ rooms, isSending, onJoinRoom }: Props): ReactElement {
  const empty = emptyText(rooms);
  return (
    <section className={site["card"]} aria-labelledby="public-rooms-heading">
      <h3 id="public-rooms-heading" className={site["subtitle"]}>
        Public rooms
      </h3>
      {empty === null ? (
        <ul className={styles["publicRooms"]} aria-labelledby="public-rooms-heading">
          {(rooms ?? []).map((room) => (
            <li key={room.code} className={styles["publicRoom"]}>
              <ul className={styles["roomPlayers"]}>
                {room.players.map(({ account, username, icon }, place) => (
                  <li key={place} className={styles["roomPlayer"]}>
                    <PlayerIconImage icon={icon} size="small" />
                    <span className={styles["onlineName"]}>
                      <PlayerNameLink account={account} username={username} />
                    </span>
                  </li>
                ))}
              </ul>
              <span className={site["muted"]}>{freePlacesText(room)}</span>
              <button
                type="button"
                className={site["primaryButton"]}
                aria-label={`Join ${namesIn(room)}`}
                disabled={isSending}
                onClick={() => {
                  onJoinRoom(room.code);
                }}
              >
                Join
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`${site["muted"] ?? ""} ${styles["noRooms"] ?? ""}`}>{empty}</p>
      )}
    </section>
  );
}
