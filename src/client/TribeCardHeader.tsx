import type { ReactElement } from "react";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { PublicRoomPlayerView } from "../shared/PublicRoomPlayerView";
import type { Seat } from "../shared/Seat";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { playerColourToken } from "./playerColourToken";
import { PlayerIconImage } from "./PlayerIconImage";
import { playerName } from "./playerName";
import { PlayerNameLink } from "./PlayerNameLink";
import type { TribeStatus } from "./tribeStatusOf";

type Props = {
  readonly tribe: TribeView;
  readonly players: ReadonlyArray<string>;
  readonly matchPlayer: PublicRoomPlayerView | null;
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

export function TribeCardHeader(props: Props): ReactElement {
  const { tribe, players, matchPlayer, isOwn, status, isShown, onShowBoard } = props;
  const { seat } = tribe;
  const name = playerName(players, seat);
  return (
    <div className={styles["tribeHeader"]}>
      <span
        className={styles["swatch"]}
        style={{ background: `var(${playerColourToken(seat)})` }}
        aria-hidden="true"
      />
      {matchPlayer === null ? null : <PlayerIconImage icon={matchPlayer.icon} size="small" />}
      <span className={styles["tribeName"]}>
        <PlayerNameLink account={matchPlayer?.account ?? null} username={name} />
        {isOwn ? " (you)" : ""} · {PLAYER_COLOURS[seat]}
      </span>
      {status === null ? null : <span className={styles[STATUS_CLASSES[status]]}>{status}</span>}
      <button
        type="button"
        className={styles["tribeBoard"]}
        aria-label={isOwn ? "Your board" : `${name}'s board`}
        aria-pressed={isShown}
        onClick={() => {
          onShowBoard(seat);
        }}
      >
        Board
      </button>
    </div>
  );
}
