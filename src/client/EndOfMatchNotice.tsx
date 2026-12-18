import { useId, type ReactElement } from "react";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { winnersText } from "./winnersText";

type Props = {
  readonly winners: ReadonlyArray<Seat>;
  readonly players: ReadonlyArray<string>;
  readonly ownSeat: Seat;
};

export function EndOfMatchNotice({ winners, players, ownSeat }: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["rejection"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["panelHeading"]}>
        The match is over
      </h3>
      <p className={styles["notice"]}>{winnersText(winners, players, ownSeat)}</p>
    </section>
  );
}
