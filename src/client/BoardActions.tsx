import { useState, type ReactElement } from "react";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { GameIntent } from "../shared/GameIntent";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { GiveUpChoice } from "./GiveUpChoice";
import { heldResources } from "./heldResources";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
};

export function BoardActions({ tribe, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const held = heldResources(tribe);
  const giveUp = held.find((resource) => resource === chosenGiveUp) ?? null;
  return (
    <div className={stats["boardActions"]}>
      <h4 className={styles["panelHeading"]}>Board actions</h4>
      <button
        type="button"
        className={stats["boardAction"]}
        onClick={() => {
          onSend({ type: "influence_to_craft" });
        }}
      >
        Turn 1 Influence into craft
      </button>
      <button
        type="button"
        className={stats["boardAction"]}
        onClick={() => {
          onSend({ type: "clear_marks" });
        }}
      >
        Clear the marks
      </button>
      <div className={stats["giveUp"]}>
        <GiveUpChoice
          label="Give up when the pool is full"
          held={held}
          giveUp={giveUp}
          onChoose={setChosenGiveUp}
        />
      </div>
      <ul className={stats["experienceBoxes"]} aria-label="Experience boxes">
        {EXPERIENCE_BOXES.map((box) => (
          <li key={box}>
            <button
              type="button"
              className={stats["boardAction"]}
              onClick={() => {
                onSend(
                  giveUp === null
                    ? { type: "spend_experience", box }
                    : { type: "spend_experience", box, makeRoom: giveUp },
                );
              }}
            >
              Spend {box} experience
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
