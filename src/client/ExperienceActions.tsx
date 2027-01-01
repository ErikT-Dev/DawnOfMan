import { useState, type ReactElement } from "react";
import { EXPERIENCE_LIMIT } from "../shared/EXPERIENCE_LIMIT";
import type { ActionChecks } from "../shared/ActionChecks";
import type { GameIntent } from "../shared/GameIntent";
import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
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
import type { ReasonTexts } from "./ReasonTexts";
import stats from "./StatsPanel.module.css";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly tribe: TribeView;
  readonly checks: ActionChecks;
  readonly onSend: (intent: GameIntent) => void;
};

const CLEAR_MARKS_REASONS: ReasonTexts = { no_target: "No box is used yet." };

export function ExperienceActions({ tribe, checks, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const isFull = heldResourceCount(tribe) >= tribe.resourceLimit;
  const held = isFull ? heldResources(tribe) : [];
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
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
      {checks.experienceBoxes.map(({ box, check }) => (
        <BoardActionButton
          key={box}
          cost={`${String(box)} experience`}
          gain={EXPERIENCE_BOX_GAINS[box]}
          whyNot={whyNotText(check)}
          isUsed={tribe.markedBoxes.includes(box)}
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
      <BoardActionButton
        cost={`${String(CLEAR_MARKS_COST)} experience`}
        gain="Use all again, +1 victory point"
        whyNot={whyNotText(checks.clearMarks, CLEAR_MARKS_REASONS)}
        isUsed={false}
        isWide
        onUse={() => {
          onSend({ type: "clear_marks" });
        }}
      />
    </section>
  );
}
