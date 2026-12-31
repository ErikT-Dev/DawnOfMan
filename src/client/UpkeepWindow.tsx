import type { ReactElement, ReactNode } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import { playerName } from "./playerName";
import { UpkeepSumLine } from "./UpkeepSumLine";
import { UpkeepTable } from "./UpkeepTable";
import { UpkeepTrail } from "./UpkeepTrail";
import styles from "./UpkeepWindow.module.css";
import { upkeepRowsOf } from "./upkeepRowsOf";
import { upkeepTextsFor } from "./upkeepTextsFor";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function UpkeepWindow(props: Props): ReactElement | null {
  const { view, players, shownSeat, onClose, children } = props;
  const tribe = view.tribes.find(({ seat }) => seat === shownSeat);
  if (tribe === undefined) {
    return null;
  }
  const texts = upkeepTextsFor(
    tribe,
    shownSeat === view.seat ? null : playerName(players, shownSeat),
  );
  const rows = upkeepRowsOf(tribe);
  return (
    <GameDialog title="Upkeep" size="medium" onClose={onClose}>
      <div className={styles["upkeep"]}>
        <p>
          <StatText text={texts.explanation} tone="own-light" />
        </p>
        <UpkeepSumLine tribe={tribe} heading={texts.sumHeading} />
        <UpkeepTrail level={tribe.upkeepLevel} seat={shownSeat} tribeName={texts.tribeName} />
        <p className={styles["note"]}>
          <StatText text={texts.trailNote} tone="own-light" />
        </p>
        <div className={styles["tables"]}>
          <UpkeepTable
            title="Raises the level"
            tribeHeading={texts.tribeHeading}
            rows={rows.filter(({ each }) => each > 0)}
          />
          <UpkeepTable
            title="Lowers the level"
            tribeHeading={texts.tribeHeading}
            rows={rows.filter(({ each }) => each < 0)}
          />
        </div>
      </div>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
