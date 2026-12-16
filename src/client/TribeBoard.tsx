import { useId, useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { Seat } from "../shared/Seat";
import { AbilityControls } from "./AbilityControls";
import { BoardActions } from "./BoardActions";
import { DiscoverControl } from "./DiscoverControl";
import styles from "./GameScreen.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { MasterControls } from "./MasterControls";
import { ownGiveUp } from "./ownGiveUp";
import { OwnGiveUpChoice } from "./OwnGiveUpChoice";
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
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const tribe = view.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    return null;
  }
  const isOwnBoard = seat === view.seat;
  const canActOnBoard = isOwnBoard && view.winners === null && view.waitingChoice?.by !== view.seat;
  const canPlayCards = isFreeToAct(view);
  const stealGiveUp = ownGiveUp(view, chosenGiveUp);
  function steal(card: number): void {
    onSend(
      stealGiveUp === null
        ? { type: "steal_card", card }
        : { type: "steal_card", card, makeRoom: stealGiveUp },
    );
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
      {canPlayCards && !isOwnBoard ? (
        <OwnGiveUpChoice
          view={view}
          label="Give up when a stolen card's bonus fills the pool"
          giveUp={stealGiveUp}
          onChoose={setChosenGiveUp}
        />
      ) : null}
      <TribeHoldings
        view={view}
        tribe={tribe}
        onSteal={canPlayCards && !isOwnBoard ? steal : null}
      />
      {canPlayCards && isOwnBoard ? (
        <>
          <DiscoverControl tribe={tribe} gatheringOptions={view.gatheringOptions} onSend={onSend} />
          <MasterControls tribe={tribe} onSend={onSend} />
          <AbilityControls view={view} tribe={tribe} onSend={onSend} />
        </>
      ) : null}
      {canActOnBoard ? <BoardActions tribe={tribe} onSend={onSend} /> : null}
    </section>
  );
}
