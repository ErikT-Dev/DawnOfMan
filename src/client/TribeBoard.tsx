import { useId, useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { Seat } from "../shared/Seat";
import { AbilityControls } from "./AbilityControls";
import { BoardActions } from "./BoardActions";
import { BoardTracks } from "./BoardTracks";
import styles from "./GameScreen.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { isStillPlaying } from "./isStillPlaying";
import { LearningsList } from "./LearningsList";
import { OtherTribeCards } from "./OtherTribeCards";
import { ownGiveUp } from "./ownGiveUp";
import { OwnGiveUpChoice } from "./OwnGiveUpChoice";
import { playerName } from "./playerName";
import stats from "./StatsPanel.module.css";
import type { TileAction } from "./TileAction";
import type { TileList } from "./TileList";
import { TribeHoldings } from "./TribeHoldings";

type Props = {
  readonly view: PlayerView;
  readonly seat: Seat;
  readonly players: ReadonlyArray<string>;
  readonly tileList: TileList;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction | null) => void;
};

export function TribeBoard({
  view,
  seat,
  players,
  tileList,
  onSend,
  onChooseTile,
}: Props): ReactElement | null {
  const headingId = useId();
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const tribe = view.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    return null;
  }
  const isOwnBoard = seat === view.seat;
  const canActOnBoard = isOwnBoard && isStillPlaying(view) && view.waitingChoice?.by !== view.seat;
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
    <section className={stats["board"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["panelHeading"]}>
        {title}
      </h3>
      <BoardTracks tribe={tribe} />
      {canPlayCards && !isOwnBoard ? (
        <OwnGiveUpChoice
          view={view}
          label="Give up when a stolen card's bonus fills the pool"
          giveUp={stealGiveUp}
          onChoose={setChosenGiveUp}
        />
      ) : null}
      <TribeHoldings view={view} tribe={tribe} tileList={tileList} />
      {isOwnBoard ? (
        <LearningsList learnings={view.own.learnings} />
      ) : (
        <OtherTribeCards
          tribe={tribe}
          stealPrices={canPlayCards ? view.own.stealPrices : []}
          onSteal={steal}
        />
      )}
      {canPlayCards && isOwnBoard ? (
        <AbilityControls view={view} tribe={tribe} onSend={onSend} onChooseTile={onChooseTile} />
      ) : null}
      {canActOnBoard ? <BoardActions tribe={tribe} onSend={onSend} /> : null}
    </section>
  );
}
