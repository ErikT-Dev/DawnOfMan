import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { masterTargetsOf } from "./masterTargetsOf";
import { masterTargetText } from "./masterTargetText";

type Props = {
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
};

export function MasterControls({ tribe, onSend }: Props): ReactElement | null {
  const targets = masterTargetsOf(tribe);
  if (targets.length === 0) {
    return null;
  }
  return (
    <ul className={styles["choices"]} aria-label="Mastering">
      {targets.map((target) => (
        <li key={masterTargetText(target)}>
          <button
            type="button"
            className={styles["choice"]}
            onClick={() => {
              onSend({ type: "master", target });
            }}
          >
            {masterTargetText(target)}
          </button>
        </li>
      ))}
    </ul>
  );
}
