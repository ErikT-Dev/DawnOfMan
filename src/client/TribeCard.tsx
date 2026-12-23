import type { ReactElement } from "react";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { ClockView } from "../shared/ClockView";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { Seat } from "../shared/Seat";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { GameIcon } from "./icons/GameIcon";
import { playerColourToken } from "./playerColourToken";
import { PlayerIconImage } from "./PlayerIconImage";
import { playerName } from "./playerName";
import { tribeCardLine } from "./tribeCardLine";
import { TribeTimeBank } from "./TribeTimeBank";

type Props = {
  readonly tribe: TribeView;
  readonly players: ReadonlyArray<string>;
  readonly icon: PlayerIcon | null;
  readonly clock: ClockView | null;
  readonly clockOffsetMs: number;
  readonly isOwn: boolean;
  readonly isPlaying: boolean;
  readonly isShown: boolean;
  readonly onShowBoard: (seat: Seat) => void;
};

function statusOf(tribe: TribeView, isPlaying: boolean): "Away" | "Playing" | "Waiting" {
  if (tribe.isAway) {
    return "Away";
  }
  return isPlaying ? "Playing" : "Waiting";
}

const STATUS_CLASSES = { Away: "away", Playing: "playing", Waiting: "waiting" } as const;

export function TribeCard(props: Props): ReactElement {
  const { tribe, players, icon, clock, clockOffsetMs, isOwn, isPlaying, isShown, onShowBoard } =
    props;
  const { seat, influenceCount, strength, victoryPoints, age } = tribe;
  const status = statusOf(tribe, isPlaying);
  return (
    <li className={isOwn ? styles["ownTribe"] : styles["tribe"]}>
      <div className={styles["tribeHeader"]}>
        <span
          className={styles["swatch"]}
          style={{ background: `var(${playerColourToken(seat)})` }}
          aria-hidden="true"
        />
        {icon === null ? null : <PlayerIconImage icon={icon} size="small" />}
        <button
          type="button"
          className={styles["tribeName"]}
          aria-pressed={isShown}
          onClick={() => {
            onShowBoard(seat);
          }}
        >
          {playerName(players, seat)}
          {isOwn ? " (you)" : ""}, {PLAYER_COLOURS[seat]}
        </button>
        <span className={styles[STATUS_CLASSES[status]]}>{status}</span>
      </div>
      <dl className={styles["tribeCounts"]}>
        <div className={styles["tribeCount"]}>
          <dt>
            <GameIcon name="Influence" label="Influence" tone="own-light" />
          </dt>
          <dd>{influenceCount}</dd>
        </div>
        <div className={styles["tribeCount"]}>
          <dt>
            <GameIcon name="Strength" label="Strength" tone="own-light" />
          </dt>
          <dd>{strength}</dd>
        </div>
        <div className={styles["tribeCount"]}>
          <dt>
            <abbr title="Victory points">VP</abbr>
          </dt>
          <dd>{victoryPoints}</dd>
        </div>
        <div className={styles["tribeCount"]}>
          <dt>Age</dt>
          <dd>{age}</dd>
        </div>
      </dl>
      <p className={styles["tribeLine"]}>
        {tribeCardLine(tribe)} ·{" "}
        <TribeTimeBank tribe={tribe} clock={clock} clockOffsetMs={clockOffsetMs} />
      </p>
    </li>
  );
}
