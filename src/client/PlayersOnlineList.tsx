import type { ReactElement } from "react";
import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PlayerStatus } from "../shared/PlayerStatus";
import styles from "./Lobby.module.css";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import site from "./site.module.css";

type Props = {
  readonly players: ReadonlyArray<OnlinePlayerView> | null;
};

const STATUS_CLASSES: Readonly<Record<PlayerStatus, string>> = {
  online: "isOnline",
  in_a_match: "isInMatch",
};

const STATUS_TEXTS: Readonly<Record<PlayerStatus, string>> = {
  online: "Online",
  in_a_match: "In a match",
};

function emptyText(players: Props["players"]): string | null {
  if (players === null) {
    return "Getting the list.";
  }
  return players.length === 0 ? "Nobody is logged in right now." : null;
}

export function PlayersOnlineList({ players }: Props): ReactElement {
  const empty = emptyText(players);
  return (
    <aside
      className={`${site["panel"] ?? ""} ${styles["online"] ?? ""}`}
      aria-labelledby="players-online-heading"
      tabIndex={0}
    >
      <h3 id="players-online-heading" className={site["subtitle"]}>
        Players online{players === null ? "" : ` (${String(players.length)})`}
      </h3>
      {empty === null ? (
        <ul className={styles["onlinePlayers"]} aria-labelledby="players-online-heading">
          {(players ?? []).map(({ account, username, icon, status }) => (
            <li key={username} className={styles["onlinePlayer"]}>
              <PlayerIconImage icon={icon} size="medium" />
              <span className={styles["onlineName"]}>
                <PlayerNameLink account={account} username={username} />
              </span>
              <span className={styles[STATUS_CLASSES[status]]}>{STATUS_TEXTS[status]}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={site["muted"]}>{empty}</p>
      )}
    </aside>
  );
}
