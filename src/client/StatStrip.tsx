import type { ReactElement } from "react";
import { StatText } from "./icons/StatText";
import styles from "./StatWindow.module.css";

type Props = {
  readonly heading: string;
  readonly amount: string;
  readonly note: string;
};

export function StatStrip({ heading, amount, note }: Props): ReactElement {
  return (
    <p className={styles["strip"]}>
      <span>
        <StatText text={heading} tone="own-light" /> <b>{amount}</b>
      </span>{" "}
      <small>
        <StatText text={note} tone="own-light" />
      </small>
    </p>
  );
}
