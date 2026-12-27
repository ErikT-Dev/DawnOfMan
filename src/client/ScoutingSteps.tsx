import type { ReactElement } from "react";
import controls from "./controls.module.css";
import type { ScoutingChoice } from "./ScoutingChoice";
import type { ScoutingStep } from "./ScoutingStep";
import styles from "./ScoutingSteps.module.css";
import { TileChoiceSentence } from "./TileChoiceSentence";
import type { TileChoosing } from "./TileChoosing";

type Props = {
  readonly scouting: ScoutingChoice;
  readonly tileChoosing: TileChoosing;
  readonly onCancel: () => void;
};

const TICK = "✓";

function stepLabel({ name, progress }: ScoutingStep): string {
  return progress === "done" ? `${name}, done` : name;
}

export function ScoutingSteps({ scouting, tileChoosing, onCancel }: Props): ReactElement {
  const { steps, canCancel } = scouting;
  return (
    <section className={styles["card"]} aria-label="Scouting">
      <h2 className={styles["heading"]}>Scouting</h2>
      <ol className={styles["steps"]} aria-label="Steps">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className={`${styles["step"] ?? ""} ${styles[step.progress] ?? ""}`}
            aria-label={stepLabel(step)}
            aria-current={step.progress === "now" ? "step" : undefined}
          >
            <span className={styles["number"]} aria-hidden="true">
              {step.progress === "done" ? TICK : index + 1}
            </span>
            {step.name}
          </li>
        ))}
      </ol>
      <div className={styles["bottom"]}>
        <TileChoiceSentence tileChoosing={tileChoosing} className={styles["sentence"]} />
        {canCancel ? (
          <button type="button" className={controls["button"]} onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </section>
  );
}
