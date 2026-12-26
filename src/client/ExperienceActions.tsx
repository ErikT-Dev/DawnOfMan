import { useState, type ReactElement } from "react";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import { EXPERIENCE_LIMIT } from "../shared/EXPERIENCE_LIMIT";
import type { ExperienceBox } from "../shared/ExperienceBox";
import type { GameIntent } from "../shared/GameIntent";
import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import type { PayableBoardActions } from "../shared/PayableBoardActions";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { BoardActionButton } from "./BoardActionButton";
import { EXPERIENCE_BOX_GAINS } from "./EXPERIENCE_BOX_GAINS";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResourceCount } from "./heldResourceCount";
import { heldResources } from "./heldResources";
import { StatText } from "./icons/StatText";
import { ofLimit } from "./ofLimit";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly tribe: TribeView;
  readonly payable: PayableBoardActions;
  readonly onSend: (intent: GameIntent) => void;
};

export function ExperienceActions({ tribe, payable, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const isFull = heldResourceCount(tribe) >= tribe.resourceLimit;
  const held = isFull ? heldResources(tribe) : [];
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  function stateOf(box: ExperienceBox): "open" | "too_expensive" | "used" {
    if (tribe.markedBoxes.includes(box)) {
      return "used";
    }
    return payable.boxes.includes(box) ? "open" : "too_expensive";
  }
  return (
    <section className={stats["boardActions"]} aria-label="Spend experience">
      <h4 className={styles["panelHeading"]}>
        <StatText
          text={`Spend experience (${ofLimit(tribe.experience, EXPERIENCE_LIMIT)})`}
          tone="own-light"
        />
      </h4>
      {isFull ? (
        <div className={stats["giveUp"]}>
          <GiveUpChoice
            label="Resources are full. Give up"
            held={held}
            giveUp={giveUp}
            onChoose={setChosenGiveUp}
          />
        </div>
      ) : null}
      {EXPERIENCE_BOXES.map((box) => (
        <BoardActionButton
          key={box}
          cost={`${String(box)} experience`}
          gain={EXPERIENCE_BOX_GAINS[box]}
          state={stateOf(box)}
          isWide={false}
          onUse={() => {
            onSend(
              giveUp === null
                ? { type: "spend_experience", box }
                : { type: "spend_experience", box, makeRoom: giveUp },
            );
          }}
        />
      ))}
      {tribe.markedBoxes.length === 0 ? null : (
        <BoardActionButton
          cost={`${String(CLEAR_MARKS_COST)} experience`}
          gain="Use all again, +1 victory point"
          state={payable.clearMarks ? "open" : "too_expensive"}
          isWide
          onUse={() => {
            onSend({ type: "clear_marks" });
          }}
        />
      )}
    </section>
  );
}
