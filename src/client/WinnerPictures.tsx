import type { ReactElement } from "react";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { Seat } from "../shared/Seat";
import styles from "./EndOfMatch.module.css";
import { paintingFileOf } from "./map/paintings/paintingFileOf";
import { playerName } from "./playerName";

type Props = {
  readonly winners: ReadonlyArray<Seat>;
  readonly players: ReadonlyArray<string>;
};

export function WinnerPictures({ winners, players }: Props): ReactElement | null {
  if (winners.length === 0) {
    return null;
  }
  const isShared = winners.length > 1;
  const scene = isShared ? "winner-beside" : "winner";
  return (
    <div className={styles["pictures"]}>
      {winners.map((seat) => (
        <img
          key={seat}
          className={styles[isShared ? "pictureBesideOthers" : "winnerPicture"]}
          src={paintingFileOf(`${scene}-${PLAYER_COLOURS[seat]}`)}
          alt={`A painted city for ${playerName(players, seat)}`}
        />
      ))}
    </div>
  );
}
