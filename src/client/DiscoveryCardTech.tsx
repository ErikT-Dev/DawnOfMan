import type { ReactElement, ReactNode } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import { CardPicture } from "./CardPicture";
import { cardText } from "./cardText";
import styles from "./DiscoveriesWindow.module.css";

type Props = {
  readonly card: number;
  readonly tech: CardTech;
  readonly isDiscovered: boolean;
  readonly heading: ReactNode;
  readonly children: ReactNode;
};

export function DiscoveryCardTech(props: Props): ReactElement {
  const { card, tech, isDiscovered, heading, children } = props;
  const techIndex = cardTechsOf(card).findIndex(({ name }) => name === tech.name);
  return (
    <li className={`${styles["tech"] ?? ""} ${isDiscovered ? (styles["discovered"] ?? "") : ""}`}>
      <CardPicture card={card} techIndex={techIndex} techName={tech.name} />
      <div className={styles["techText"]}>
        {heading}
        <span>{cardText(tech.effect)}</span>
        {children}
      </div>
    </li>
  );
}
