import { useId, useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { BoardActionButton } from "./BoardActionButton";
import { EXPERIENCE_BOX_GAINS } from "./EXPERIENCE_BOX_GAINS";
import { experienceBoxChecksOf } from "./experienceBoxChecksOf";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResourceCount } from "./heldResourceCount";
import { heldResources } from "./heldResources";
import { StatText } from "./icons/StatText";
import { isStillPlaying } from "./isStillPlaying";
import type { ReasonTexts } from "./ReasonTexts";
import styles from "./StatWindow.module.css";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
};

const CLEAR_MARKS_REASONS: ReasonTexts = { no_target: "No box is used yet." };

export function ExperienceActions({ view, tribe, onSend }: Props): ReactElement {
  const headingId = useId();
  const checks = view.own.actionChecks;
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const isFull = isStillPlaying(view) && heldResourceCount(tribe) >= tribe.resourceLimit;
  const held = isFull ? heldResources(tribe) : [];
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["heading"]}>
        Spend it on
      </h3>
      <p>
        <StatText
          text={`Each of the four can be used once. Spending ${String(CLEAR_MARKS_COST)} experience lets you use all of them again.`}
          tone="own-light"
        />
      </p>
      {isFull ? (
        <div className={styles["giveUp"]}>
          <GiveUpChoice
            label="Resources are full. Give up"
            held={held}
            giveUp={giveUp}
            onChoose={setChosenGiveUp}
          />
        </div>
      ) : null}
      <div className={styles["uses"]}>
        {experienceBoxChecksOf(checks).map(({ box, check }) => (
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
      </div>
    </section>
  );
}
