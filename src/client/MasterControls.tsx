import type { ReactElement } from "react";
import type { ActionCheck } from "../shared/ActionCheck";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import styles from "./DiscoveriesWindow.module.css";
import dialog from "./GameDialog.module.css";
import { masterTargetText } from "./masterTargetText";
import type { ReasonTexts } from "./ReasonTexts";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly tribe: TribeView;
  readonly check: ActionCheck;
  readonly onSend: (intent: GameIntent) => void;
};

const MASTER_REASONS: ReasonTexts = { no_target: "Your tribe has nothing to master now." };

export function MasterControls({ tribe, check, onSend }: Props): ReactElement {
  const whyNot = whyNotText(check, MASTER_REASONS);
  const buttons =
    tribe.masterTargets.length === 0
      ? [{ name: "Master", master: () => undefined }]
      : tribe.masterTargets.map((target) => ({
          name: masterTargetText(target),
          master: () => {
            onSend({ type: "master", target });
          },
        }));
  return (
    <section className={styles["part"]}>
      <h3 className={dialog["label"]}>Mastering</h3>
      <ul className={styles["masterTargets"]} aria-label="Mastering">
        {buttons.map(({ name, master }) => (
          <li key={name}>
            <ActionButton whyNot={whyNot} className={dialog["button"]} onClick={master}>
              <ButtonText text={name} />
            </ActionButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
