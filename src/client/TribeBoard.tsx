import { useId, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { playerName } from "./playerName";
import { TribeHoldings } from "./TribeHoldings";
import { tribeBoardRows } from "./tribeBoardRows";

type Props = {
  readonly view: PlayerView;
  readonly seat: Seat;
  readonly players: ReadonlyArray<string>;
};

export function TribeBoard({ view, seat, players }: Props): ReactElement | null {
  const headingId = useId();
  const tribe = view.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    return null;
  }
  const title = seat === view.seat ? "Your board" : `${playerName(players, seat)}'s board`;
  return (
    <section className={styles["controls"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["panelHeading"]}>
        {title}
      </h3>
      <dl className={styles["boardStats"]} aria-label="Tracks">
        {tribeBoardRows(tribe).map(([name, value]) => (
          <div key={name} className={styles["stat"]}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <TribeHoldings view={view} tribe={tribe} />
    </section>
  );
}
