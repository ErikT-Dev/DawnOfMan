import { useId, type ReactElement } from "react";
import type { HeldCard } from "../shared/HeldCard";
import { completeCardsText } from "./completeCardsText";
import styles from "./DiscoveriesWindow.module.css";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";

type Props = {
  readonly complete: ReadonlyArray<HeldCard>;
};

export function CompleteCards({ complete }: Props): ReactElement {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className={dialog["label"]}>
        Complete cards · {complete.length}
      </h3>
      <p className={styles["completeCards"]}>
        <StatText text={completeCardsText(complete)} tone="own-light" />
      </p>
    </section>
  );
}
