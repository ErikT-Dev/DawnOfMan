import type { ReactElement, ReactNode } from "react";
import { ageOfCard } from "../shared/ageOfCard";
import styles from "./DiscoveriesWindow.module.css";

type Props = {
  readonly card: number;
  readonly look: "paper" | "held";
  readonly action: ReactNode;
  readonly children: ReactNode;
};

export function DiscoveryCard({ card, look, action, children }: Props): ReactElement {
  return (
    <li className={`${styles["card"] ?? ""} ${styles[look] ?? ""}`}>
      <div className={styles["cardHeader"]}>
        <h4 className={styles["cardName"]}>Card {card}</h4>
        <span className={styles["cardAge"]}>Age {ageOfCard(card)}</span>
      </div>
      <ul className={styles["techs"]} aria-label={`Card ${String(card)} techs`}>
        {children}
      </ul>
      {action}
    </li>
  );
}
