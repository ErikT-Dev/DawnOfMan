import { useId, type ReactElement, type ReactNode } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./EndOfMatch.module.css";
import { GameIcon } from "./icons/GameIcon";
import { PlayerIconImage } from "./PlayerIconImage";
import site from "./site.module.css";
import { WinnerPictures } from "./WinnerPictures";
import { winnersText } from "./winnersText";

type Props = {
  readonly view: PlayerView;
  readonly winners: NonNullable<PlayerView["winners"]>;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly hasRecord: boolean;
  readonly onOpenRecord: () => void;
  readonly children: ReactNode;
};

export function EndOfMatch(props: Props): ReactElement {
  const { view, winners, players, playerIcons, hasRecord, onOpenRecord, children } = props;
  const headingId = useId();
  return (
    <section className={styles["end"]} aria-labelledby={headingId}>
      <WinnerPictures winners={winners} players={players} />
      <h3 id={headingId} className={styles["title"]}>
        <GameIcon name="Influence" label={null} tone="own-light" />
        The match is over
      </h3>
      <div className={styles["winners"]}>
        {winners.map((seat) => {
          const icon = playerIcons[seat - 1];
          return icon === undefined ? null : (
            <PlayerIconImage key={seat} icon={icon} size="medium" />
          );
        })}
        <p className={styles["winnersText"]}>{winnersText({ ...view, winners }, players)}</p>
      </div>
      {hasRecord ? (
        <div className={styles["buttons"]}>
          <button
            type="button"
            className={site["link"]}
            aria-haspopup="dialog"
            onClick={onOpenRecord}
          >
            Match record
          </button>
        </div>
      ) : null}
      {children}
    </section>
  );
}
