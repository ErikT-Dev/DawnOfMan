import type { ReactElement } from "react";
import type { ActionChecks } from "../shared/ActionChecks";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import { BoardActionButton } from "./BoardActionButton";
import { ExperienceActions } from "./ExperienceActions";
import styles from "./GameScreen.module.css";
import stats from "./StatsPanel.module.css";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly tribe: TribeView;
  readonly checks: ActionChecks;
  readonly onSend: (intent: GameIntent) => void;
};

export function BoardActions({ tribe, checks, onSend }: Props): ReactElement {
  return (
    <>
      <section className={stats["boardActions"]} aria-label="Board actions">
        <h4 className={styles["panelHeading"]}>Board actions</h4>
        <BoardActionButton
          cost="1 Influence"
          gain="+1 craft"
          whyNot={whyNotText(checks.influenceToCraft)}
          isUsed={false}
          isWide
          onUse={() => {
            onSend({ type: "influence_to_craft" });
          }}
        />
      </section>
      <ExperienceActions tribe={tribe} checks={checks} onSend={onSend} />
    </>
  );
}
