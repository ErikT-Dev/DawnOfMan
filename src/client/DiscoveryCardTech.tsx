import { useContext, type ReactElement, type ReactNode, type SyntheticEvent } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import { CardPicture } from "./CardPicture";
import { cardText } from "./cardText";
import styles from "./DiscoveriesWindow.module.css";
import type { IconTone } from "./icons/IconTone";
import { StatText } from "./icons/StatText";
import { ShowLargePictureContext } from "./ShowLargePictureContext";
import { techPictureUrl } from "./techPictureUrl";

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
  const showLarge = useContext(ShowLargePictureContext);
  const isPainted = techPictureUrl(tech.name, "large") !== null;
  function show(event: SyntheticEvent<HTMLElement>): void {
    if (isPainted) {
      showLarge({ tech: tech.name, beside: event.currentTarget.getBoundingClientRect() });
    }
  }
  function hide(): void {
    showLarge(null);
  }
  return (
    <li
      className={`${styles["tech"] ?? ""} ${isDiscovered ? (styles["discovered"] ?? "") : ""}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <CardPicture card={card} techIndex={techIndex} techName={tech.name} />
      <div className={styles["techText"]}>
        {heading}
        <StatText text={cardText(tech.effect)} tone={tone} />
        {children}
      </div>
    </li>
  );
}
