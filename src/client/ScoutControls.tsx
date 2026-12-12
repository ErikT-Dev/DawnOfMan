import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { hexNameAt } from "./hexNameAt";
import { nextScoutStep } from "./nextScoutStep";
import type { ScoutPlan } from "./ScoutPlan";
import type { ScoutStep } from "./ScoutStep";

type Props = {
  readonly view: PlayerView;
  readonly plan: ScoutPlan;
  readonly onChooseHex: (at: HexKey) => void;
  readonly onStay: () => void;
  readonly onCancel: () => void;
};

const STEP_HEADINGS: Readonly<Record<ScoutStep["kind"], string>> = {
  first_hex: "Turn up first",
  second_hex: "Turn up second",
  move_onto: "Move onto",
};

export function ScoutControls({ view, plan, onChooseHex, onStay, onCancel }: Props): ReactElement {
  const step = nextScoutStep(view, plan);
  const heading = STEP_HEADINGS[step.kind];
  const turningUp = plan.reveal.map((at) => hexNameAt(view, at)).join(" and ");
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>Scouting from {hexNameAt(view, plan.unit)}</h3>
      {turningUp === "" ? null : <p className={styles["notice"]}>Turning up {turningUp}.</p>}
      <h3 className={styles["panelHeading"]}>{heading}</h3>
      <ul className={styles["choices"]} aria-label={heading}>
        {step.hexes.map((at) => (
          <li key={at}>
            <button
              type="button"
              className={styles["choice"]}
              onClick={() => {
                onChooseHex(at);
              }}
            >
              {hexNameAt(view, at)}
            </button>
          </li>
        ))}
        {step.kind === "move_onto" ? (
          <li>
            <button type="button" className={styles["choice"]} onClick={onStay}>
              Stay where it is
            </button>
          </li>
        ) : null}
      </ul>
      <button type="button" className={controls["button"]} onClick={onCancel}>
        Cancel scouting
      </button>
    </div>
  );
}
