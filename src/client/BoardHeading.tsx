import type { ReactElement } from "react";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { PlayerSwatch } from "./PlayerSwatch";
import siteTitle from "./SiteTitle.module.css";

type Props = {
  readonly nameId: string;
  readonly seat: Seat;
  readonly username: string | null;
};

export function BoardHeading({ nameId, seat, username }: Props): ReactElement {
  return (
    <h3 className={styles["boardTitle"]}>
      <PlayerSwatch seat={seat} size="large" />
      <span>
        <span id={nameId}>
          {username === null ? (
            "Your board"
          ) : (
            <>
              <span className={styles["username"]}>{username}</span>
              {"'s board"}
            </>
          )}
        </span>
        <span className={siteTitle["unseen"]}>, {PLAYER_COLOURS[seat]}</span>
      </span>
    </h3>
  );
}
