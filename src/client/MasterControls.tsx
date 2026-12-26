import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import styles from "./DiscoveriesWindow.module.css";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import { masterTargetText } from "./masterTargetText";

type Props = {
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
};

export function MasterControls({ tribe, onSend }: Props): ReactElement | null {
  const targets = tribe.masterTargets;
  if (targets.length === 0) {
    return null;
  }
  return (
    <section className={styles["part"]}>
      <h3 className={dialog["label"]}>Mastering</h3>
      <ul className={styles["masterTargets"]} aria-label="Mastering">
        {targets.map((target) => (
          <li key={masterTargetText(target)}>
            <button
              type="button"
              className={dialog["button"]}
              onClick={() => {
                onSend({ type: "master", target });
              }}
            >
              <StatText text={masterTargetText(target)} tone="own-light" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
