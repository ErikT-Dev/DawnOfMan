import { useContext, type ReactElement, type ReactNode, type SyntheticEvent } from "react";
import type { CardTech } from "../shared/CardTech";
import { CardPicture } from "./CardPicture";
import { cardText } from "./cardText";
import styles from "./DiscoveriesWindow.module.css";
import type { IconTone } from "./icons/IconTone";
import { StatText } from "./icons/StatText";
import { ShowLargePictureContext } from "./ShowLargePictureContext";

type Props = {
  readonly tech: CardTech;
  readonly tone: IconTone;
  readonly isDiscovered: boolean;
  readonly heading: ReactNode;
  readonly children: ReactNode;
};

export function DiscoveryCardTech(props: Props): ReactElement {
  const { tech, tone, isDiscovered, heading, children } = props;
  const showLarge = useContext(ShowLargePictureContext);
  function show(event: SyntheticEvent<HTMLElement>): void {
    showLarge({ tech: tech.name, beside: event.currentTarget.getBoundingClientRect() });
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
      <CardPicture techName={tech.name} />
      <div className={styles["techText"]}>
        {heading}
        <StatText text={cardText(tech.effect)} tone={tone} />
        {children}
      </div>
    </li>
  );
}
