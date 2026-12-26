import { Fragment, type ReactElement } from "react";
import type { WaitingChoice } from "../shared/WaitingChoice";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import { playerName } from "./playerName";
import { waitingChoiceText } from "./waitingChoiceText";

type Props = {
  readonly choice: WaitingChoice;
  readonly players: ReadonlyArray<string>;
};

export function WaitingChoiceNotice({ choice, players }: Props): ReactElement {
  const name = playerName(players, choice.by);
  return (
    <p className={styles["notice"]}>
      {waitingChoiceText(choice, name)
        .split(name)
        .map((text, index) => (
          <Fragment key={`${String(index)}-${text}`}>
            {index === 0 ? null : name}
            <StatText text={text} tone="own-light" />
          </Fragment>
        ))}
    </p>
  );
}
