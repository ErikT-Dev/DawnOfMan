import { useId, type ReactElement } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { TribesList } from "./TribesList";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly shownSeat: Seat;
  readonly clockOffsetMs: number;
  readonly onShowBoard: (seat: Seat) => void;
};

export function TribesPanel(props: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["tribesPanel"]} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles["panelTitle"]}>
        Tribes
      </h2>
      <TribesList {...props} />
    </section>
  );
}
