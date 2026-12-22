import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import { CardPicture } from "./CardPicture";
import styles from "./GameScreen.module.css";
import { heldTechText } from "./heldTechText";

type Props = {
  readonly card: number;
  readonly held: HeldCard | null;
  readonly hasPictures: boolean;
};

export function CardTechList({ card, held, hasPictures }: Props): ReactElement {
  return (
    <ul className={styles["boardList"]} aria-label={`Card ${String(card)} techs`}>
      {cardTechsOf(card).map((tech, index) => (
        <li key={tech.name} className={styles["tech"]}>
          {hasPictures ? <CardPicture card={card} techIndex={index} techName={tech.name} /> : null}
          {held === null ? `${tech.name}: ${tech.effect}` : heldTechText(held, tech)}
        </li>
      ))}
    </ul>
  );
}
