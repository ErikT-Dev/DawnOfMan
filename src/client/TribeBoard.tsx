import { useId, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { AbilityControls } from "./AbilityControls";
import { BoardActions } from "./BoardActions";
import { BoardHeading } from "./BoardHeading";
import type { GameWindow } from "./GameWindow";
import { isStillPlaying } from "./isStillPlaying";
import { LearningsList } from "./LearningsList";
import { playerName } from "./playerName";
import { pointBoxesOf } from "./pointBoxesOf";
import { ResourceRow } from "./ResourceRow";
import { StealableCards } from "./StealableCards";
import { StatButtons } from "./StatButtons";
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
import { upgradeBoxesOf } from "./upgradeBoxesOf";
import { UpkeepButton } from "./UpkeepButton";

type Props = {
  readonly view: PlayerView;
  readonly seat: Seat;
  readonly players: ReadonlyArray<string>;
  readonly tileList: TileList;
  readonly tileBonusChoice: TileBonusChoice;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction | null) => void;
  readonly onOpenWindow: (window: GameWindow) => void;
};

export function TribeBoard(props: Props): ReactElement | null {
  const { view, seat, players, tileList, tileBonusChoice, onSend, onChooseTile } = props;
  const { onOpenWindow } = props;
  const headingId = useId();
  const tribe = view.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    return null;
  }
  const isOwnBoard = seat === view.seat;
  const upgrades = upgradeBoxesOf(tribe);
  const canActOnBoard = isOwnBoard && isStillPlaying(view);
  return (
    <section className={stats["board"]} aria-labelledby={headingId}>
      <BoardHeading
        nameId={headingId}
        seat={seat}
        username={isOwnBoard ? null : playerName(players, seat)}
      />
      <TrackBoxes label="Points" boxes={pointBoxesOf(tribe, view.winners !== null)} />
      <TrackMeters meters={trackMetersOf(tribe, isOwnBoard)} />
      <UpkeepButton
        tribe={tribe}
        onOpen={() => {
          onOpenWindow("upkeep");
        }}
      />
      <ResourceRow tribe={tribe} />
      <TrackBoxes label="Tracks" boxes={trackBoxesOf(tribe)} />
      <StatButtons tribe={tribe} onOpenWindow={onOpenWindow} />
      {upgrades.length === 0 ? null : <TrackBoxes label="Hex upgrades" boxes={upgrades} />}
      {isOwnBoard ? (
        <>
          <TileBonusList
            bonuses={view.own.tileBonuses}
            homeTerrain={tribe.homeTerrain}
            choice={tileBonusChoice}
          />
          <LearningsList learnings={view.own.learnings} />
        </>
      ) : (
        <TribePieces view={view} tribe={tribe} tileList={tileList} />
      )}
      {canActOnBoard ? (
        <BoardActions tribe={tribe} checks={view.own.actionChecks} onSend={onSend} />
      ) : null}
      <TrackLines lines={trackLinesOf(tribe)} />
      {isOwnBoard ? null : <StealableCards view={view} tribe={tribe} onSend={onSend} />}
      {canActOnBoard ? (
        <AbilityControls view={view} tribe={tribe} onSend={onSend} onChooseTile={onChooseTile} />
      ) : null}
    </section>
  );
}
