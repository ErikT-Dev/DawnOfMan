import type { ReactElement, ReactNode } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import { CardPicture } from "./CardPicture";
import { cardText } from "./cardText";
import styles from "./DiscoveriesWindow.module.css";
import type { IconTone } from "./icons/IconTone";
import { StatText } from "./icons/StatText";

type Props = {
  readonly card: number;
  readonly tech: CardTech;
  readonly tone: IconTone;
  readonly isDiscovered: boolean;
  readonly heading: ReactNode;
  readonly children: ReactNode;
};

export function DiscoveryCardTech(props: Props): ReactElement {
  const { card, tech, tone, isDiscovered, heading, children } = props;
  const techIndex = cardTechsOf(card).findIndex(({ name }) => name === tech.name);
  return (
    <li className={`${styles["tech"] ?? ""} ${isDiscovered ? (styles["discovered"] ?? "") : ""}`}>
      <CardPicture card={card} techIndex={techIndex} techName={tech.name} />
      <div className={styles["techText"]}>
        {heading}
        <StatText text={cardText(tech.effect)} tone={tone} />
        {children}
      </div>
    </li>
  );
}
