import { useId, type ReactElement, type ReactNode } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { Seat } from "../shared/Seat";
import styles from "./EndOfMatch.module.css";
import { GameIcon } from "./icons/GameIcon";
import { PlayerIconImage } from "./PlayerIconImage";
import { winnersText } from "./winnersText";

type Props = {
  readonly winners: ReadonlyArray<Seat>;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly ownSeat: Seat;
  readonly children: ReactNode;
};

export function EndOfMatch(props: Props): ReactElement {
  const { winners, players, playerIcons, ownSeat, children } = props;
  const headingId = useId();
  return (
    <section className={styles["end"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["title"]}>
        <GameIcon name="Influence" label={null} tone="own-light" />
        The match is over
      </h3>
      <div className={styles["winners"]}>
        {winners.map((seat) => {
          const icon = playerIcons[seat - 1];
          return icon === undefined ? null : (
            <PlayerIconImage key={seat} icon={icon} size="medium" />
          );
        })}
        <p className={styles["winnersText"]}>{winnersText(winners, players, ownSeat)}</p>
      </div>
      {children}
    </section>
  );
}
