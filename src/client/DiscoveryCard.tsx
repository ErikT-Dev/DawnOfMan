import type { ReactElement, ReactNode } from "react";
import { ageOfCard } from "../shared/ageOfCard";
import styles from "./DiscoveriesWindow.module.css";
import { StatText } from "./icons/StatText";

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
        <span className={styles["cardAge"]}>
          <StatText
            text={`Age ${String(ageOfCard(card))}`}
            tone={look === "paper" ? "own-dark" : "own-light"}
          />
        </span>
      </div>
      <ul className={styles["techs"]} aria-label={`Card ${String(card)} discoveries`}>
        {children}
      </ul>
      {action}
    </li>
  );
}
