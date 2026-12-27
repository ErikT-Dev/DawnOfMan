import type { ReactElement } from "react";
import type { HeldCard } from "../shared/HeldCard";
import type { StealPrice } from "../shared/StealPrice";
import { CardTechList } from "./CardTechList";
import styles from "./GameScreen.module.css";
import { StealButton } from "./StealButton";

type Props = {
  readonly label: string;
  readonly cards: ReadonlyArray<HeldCard>;
  readonly stealPrices: ReadonlyArray<StealPrice>;
  readonly onSteal: (card: number) => void;
};

export function HeldCards({ label, cards, stealPrices, onSteal }: Props): ReactElement | null {
  if (cards.length === 0) {
    return null;
  }
  return (
    <>
      <h4 className={styles["panelHeading"]}>{label}</h4>
      <ul className={styles["boardList"]} aria-label={label}>
        {cards.map((held) => (
          <li key={held.card} className={styles["card"]}>
            <h5 className={styles["cardHeading"]}>Card {held.card}</h5>
            <CardTechList held={held} />
            {stealPrices
              .filter(({ card }) => card === held.card)
              .map((price) => (
                <StealButton key={price.card} price={price} onSteal={onSteal} />
              ))}
          </li>
        ))}
      </ul>
    </>
  );
}
