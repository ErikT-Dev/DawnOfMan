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
import type { TribeStatus } from "./tribeStatusOf";
import { TribeTimeBank } from "./TribeTimeBank";

type Props = {
  readonly tribe: TribeView;
  readonly players: ReadonlyArray<string>;
  readonly icon: PlayerIcon | null;
  readonly clock: ClockView | null;
  readonly clockOffsetMs: number;
  readonly isOwn: boolean;
  readonly status: TribeStatus | null;
  readonly isShown: boolean;
  readonly onShowBoard: (seat: Seat) => void;
};

const STATUS_CLASSES = {
  Away: "away",
  Left: "left",
  Playing: "playing",
  Waiting: "waiting",
  Winner: "playing",
} as const satisfies Readonly<Record<TribeStatus, string>>;

function tribeClass(isOwn: boolean, hasLeft: boolean): string {
  const className = (isOwn ? styles["ownTribe"] : styles["tribe"]) ?? "";
  return hasLeft ? `${className} ${styles["leftTribe"] ?? ""}` : className;
}

export function TribeCard(props: Props): ReactElement {
  const { tribe, players, icon, clock, clockOffsetMs, isOwn, status, isShown, onShowBoard } = props;
  const { seat, influenceCount, strength, victoryPoints, age } = tribe;
  return (
    <li className={tribeClass(isOwn, tribe.hasLeft)}>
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
        {status === null ? null : <span className={styles[STATUS_CLASSES[status]]}>{status}</span>}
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
