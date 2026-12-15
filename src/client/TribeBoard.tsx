import { useId, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { BoardActions } from "./BoardActions";
import { DiscoverControl } from "./DiscoverControl";
import styles from "./GameScreen.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { MasterControls } from "./MasterControls";
import { playerName } from "./playerName";
import { TribeHoldings } from "./TribeHoldings";
import { tribeBoardRows } from "./tribeBoardRows";

type Props = {
  readonly view: PlayerView;
  readonly seat: Seat;
  readonly players: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
};

export function TribeBoard({ view, seat, players, onSend }: Props): ReactElement | null {
  const headingId = useId();
  const tribe = view.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    return null;
  }
  const isOwnBoard = seat === view.seat;
  const canActOnBoard = isOwnBoard && view.waitingChoice?.by !== view.seat;
  const canPlayCards = isFreeToAct(view);
  function steal(card: number): void {
    onSend({ type: "steal_card", card });
  }
  const title = isOwnBoard ? "Your board" : `${playerName(players, seat)}'s board`;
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
      <TribeHoldings
        view={view}
        tribe={tribe}
        onSteal={canPlayCards && !isOwnBoard ? steal : null}
      />
      {canPlayCards && isOwnBoard ? (
        <>
          <DiscoverControl tribe={tribe} onSend={onSend} />
          <MasterControls tribe={tribe} onSend={onSend} />
        </>
      ) : null}
      {canActOnBoard ? <BoardActions tribe={tribe} onSend={onSend} /> : null}
    </section>
  );
}
