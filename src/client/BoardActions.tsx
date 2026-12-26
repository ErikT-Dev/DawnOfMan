import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PayableBoardActions } from "../shared/PayableBoardActions";
import type { TribeView } from "../shared/TribeView";
import { BoardActionButton } from "./BoardActionButton";
import { ExperienceActions } from "./ExperienceActions";
import styles from "./GameScreen.module.css";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly tribe: TribeView;
  readonly payable: PayableBoardActions;
  readonly onSend: (intent: GameIntent) => void;
};

export function BoardActions({ tribe, payable, onSend }: Props): ReactElement {
  return (
    <>
      {payable.influenceToCraft ? (
        <section className={stats["boardActions"]} aria-label="Board actions">
          <h4 className={styles["panelHeading"]}>Board actions</h4>
          <BoardActionButton
            cost="1 Influence"
            gain="+1 craft"
            state="open"
            isWide
            onUse={() => {
              onSend({ type: "influence_to_craft" });
            }}
          />
        </section>
      ) : null}
      {payable.boxes.length > 0 || payable.clearMarks ? (
        <ExperienceActions tribe={tribe} payable={payable} onSend={onSend} />
      ) : null}
    </>
  );
}
