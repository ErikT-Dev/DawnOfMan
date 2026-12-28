import { useId, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { AbilityControls } from "./AbilityControls";
import { BoardActions } from "./BoardActions";
import styles from "./GameScreen.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { isStillPlaying } from "./isStillPlaying";
import { LearningsList } from "./LearningsList";
import { playerName } from "./playerName";
import { pointBoxesOf } from "./pointBoxesOf";
import { ResourceRow } from "./ResourceRow";
import { StealableCards } from "./StealableCards";
import stats from "./StatsPanel.module.css";
import type { TileAction } from "./TileAction";
import type { TileBonusChoice } from "./TileBonusChoice";
import { TileBonusList } from "./TileBonusList";
import type { TileList } from "./TileList";
import { TrackBoxes } from "./TrackBoxes";
import { trackBoxesOf } from "./trackBoxesOf";
import { TrackLines } from "./TrackLines";
import { trackLinesOf } from "./trackLinesOf";
import { TrackMeters } from "./TrackMeters";
import { trackMetersOf } from "./trackMetersOf";
import { TribePieces } from "./TribePieces";

type Props = {
  readonly view: PlayerView;
  readonly seat: Seat;
  readonly players: ReadonlyArray<string>;
  readonly tileList: TileList;
  readonly tileBonusChoice: TileBonusChoice;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction | null) => void;
};

export function TribeBoard(props: Props): ReactElement | null {
  const { view, seat, players, tileList, tileBonusChoice, onSend, onChooseTile } = props;
  const headingId = useId();
  const tribe = view.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    return null;
  }
  const isOwnBoard = seat === view.seat;
  const canActOnBoard = isOwnBoard && isStillPlaying(view) && view.waitingChoice?.by !== view.seat;
  const canPlayCards = isFreeToAct(view);
  return (
    <section className={stats["board"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["panelHeading"]}>
        {isOwnBoard ? (
          "Your board"
        ) : (
          <>
            <span className={styles["username"]}>{playerName(players, seat)}</span>
            {"'s board"}
          </>
        )}
      </h3>
      <TrackBoxes label="Points" boxes={pointBoxesOf(tribe, view.winners !== null)} />
      <TrackMeters meters={trackMetersOf(tribe)} />
      <ResourceRow tribe={tribe} />
      <TrackBoxes label="Tracks" boxes={trackBoxesOf(tribe)} />
      <TribePieces view={view} tribe={tribe} tileList={tileList} />
      {isOwnBoard ? (
        <TileBonusList
          bonuses={view.own.tileBonuses}
          homeTerrain={tribe.homeTerrain}
          choice={tileBonusChoice}
        />
      ) : null}
      {canActOnBoard ? (
        <BoardActions tribe={tribe} payable={view.own.boardActions} onSend={onSend} />
      ) : null}
      <TrackLines lines={trackLinesOf(tribe)} />
      {isOwnBoard ? (
        <LearningsList learnings={view.own.learnings} />
      ) : (
        <StealableCards view={view} tribe={tribe} canSteal={canPlayCards} onSend={onSend} />
      )}
      {canPlayCards && isOwnBoard ? (
        <AbilityControls view={view} tribe={tribe} onSend={onSend} onChooseTile={onChooseTile} />
      ) : null}
    </section>
  );
}
