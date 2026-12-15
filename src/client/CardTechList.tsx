import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import styles from "./GameScreen.module.css";
import { heldTechText } from "./heldTechText";

type Props = {
  readonly card: number;
  readonly held: HeldCard | null;
};

export function CardTechList({ card, held }: Props): ReactElement {
  return (
    <ul className={styles["boardList"]} aria-label={`Card ${String(card)} techs`}>
      {cardTechsOf(card).map((tech) => (
        <li key={tech.name} className={styles["tech"]}>
          {held === null ? `${tech.name}: ${tech.effect}` : heldTechText(held, tech)}
        </li>
      ))}
    </ul>
  );
}
