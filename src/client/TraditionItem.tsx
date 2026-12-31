import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Tradition } from "../shared/Tradition";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import type { TribeView } from "../shared/TribeView";
import { ActionButton } from "./ActionButton";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import { MATCH_OVER } from "./MATCH_OVER";
import type { ReasonTexts } from "./ReasonTexts";
import type { TileAction } from "./TileAction";
import { traditionText } from "./traditionText";
import styles from "./TraditionsWindow.module.css";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly tradition: Tradition;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

const TRADITION_REASONS: ReasonTexts = {
  limit_reached: "Your tribe has adopted this as often as it can.",
  no_target: "Your tribe has no Human whose tile can be its home terrain.",
};

export function TraditionItem(props: Props): ReactElement {
  const { view, tribe, tradition, onSend, onChooseTile } = props;
  const times = tribe.traditions[tradition];
  const isHomeTerrain = tradition === "Choose home terrain";
  const check = view.own.actionChecks.traditions.find(
    (candidate) => candidate.tradition === tradition,
  )?.check;
  return (
    <li className={styles["tradition"]}>
      <div className={styles["traditionText"]}>
        <h4 className={styles["traditionName"]}>{tradition}</h4>
        <span className={dialog["note"]}>
          <StatText text={traditionText(tradition)} tone="own-light" />
        </span>
        {isHomeTerrain && tribe.homeTerrain !== null ? (
          <span className={dialog["note"]}>Home terrain: {tribe.homeTerrain}</span>
        ) : null}
      </div>
      <span className={styles["times"]}>
        {times} of {TRADITION_TIMES[tradition]}
      </span>
      <ActionButton
        whyNot={whyNotText(check ?? MATCH_OVER, TRADITION_REASONS)}
        className={dialog["button"]}
        label={`Adopt ${tradition}`}
        onClick={() => {
          if (isHomeTerrain) {
            onChooseTile({ type: "home_terrain" });
          } else {
            onSend({ type: "adopt_tradition", tradition });
          }
        }}
      >
        Adopt
      </ActionButton>
    </li>
  );
}
