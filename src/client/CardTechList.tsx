import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import styles from "./GameScreen.module.css";
import { heldTechText } from "./heldTechText";

type Props = {
  readonly held: HeldCard;
};

export function CardTechList({ held }: Props): ReactElement {
  return (
    <ul className={styles["boardList"]} aria-label={`Card ${String(held.card)} techs`}>
      {cardTechsOf(held.card).map((tech) => (
        <li key={tech.name} className={styles["tech"]}>
          {heldTechText(held, tech)}
        </li>
      ))}
    </ul>
  );
}
