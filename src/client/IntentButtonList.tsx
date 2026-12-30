import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import styles from "./GameScreen.module.css";
import type { IntentButton } from "./IntentButton";

type Props = {
  readonly label: string;
  readonly buttons: ReadonlyArray<IntentButton>;
  readonly onSend: (intent: GameIntent) => void;
};

export function IntentButtonList({ label, buttons, onSend }: Props): ReactElement {
  return (
    <ul className={styles["choices"]} aria-label={label}>
      {buttons.map(({ name, whyNot, intent }) => (
        <li key={name}>
          <ActionButton
            whyNot={whyNot}
            className={styles["choice"]}
            onClick={() => {
              onSend(intent);
            }}
          >
            <ButtonText text={name} />
          </ActionButton>
        </li>
      ))}
    </ul>
  );
}
