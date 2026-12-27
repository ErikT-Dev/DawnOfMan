import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import type { IntentButton } from "./IntentButton";

type Props = {
  readonly label: string;
  readonly buttons: ReadonlyArray<IntentButton>;
  readonly onSend: (intent: GameIntent) => void;
};

export function IntentButtonList({ label, buttons, onSend }: Props): ReactElement {
  return (
    <ul className={styles["choices"]} aria-label={label}>
      {buttons.map(({ name, intent }) => (
        <li key={name}>
          <button
            type="button"
            className={styles["choice"]}
            onClick={() => {
              onSend(intent);
            }}
          >
            <StatText text={name} tone="own-light" />
          </button>
        </li>
      ))}
    </ul>
  );
}
