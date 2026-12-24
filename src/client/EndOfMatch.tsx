import { useId, type ReactElement } from "react";
import type { Seat } from "../shared/Seat";
import styles from "./EndOfMatchNotice.module.css";
import { GameIcon } from "./icons/GameIcon";
import { winnersText } from "./winnersText";

type Props = {
  readonly winners: ReadonlyArray<Seat>;
  readonly players: ReadonlyArray<string>;
  readonly ownSeat: Seat;
};

export function EndOfMatchNotice({ winners, players, ownSeat }: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["notice"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["title"]}>
        <GameIcon name="Influence" label={null} tone="own-light" />
        The match is over
      </h3>
      <p className={styles["winners"]}>{winnersText(winners, players, ownSeat)}</p>
    </section>
  );
}
