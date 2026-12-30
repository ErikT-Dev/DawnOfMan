import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import styles from "./GameScreen.module.css";
import { heldTechText } from "./heldTechText";
import { StatText } from "./icons/StatText";

type Props = {
  readonly held: HeldCard;
};

export function CardTechList({ held }: Props): ReactElement {
  return (
    <ul className={styles["boardList"]} aria-label={`Card ${String(held.card)} discoveries`}>
      {cardTechsOf(held.card).map((tech) => (
        <li key={tech.name} className={styles["tech"]}>
          <StatText text={heldTechText(held, tech)} tone="own-light" />
        </li>
      ))}
    </ul>
  );
}
