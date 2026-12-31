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
  readonly whyNotSteal: (card: number) => string | null;
  readonly onSteal: (card: number) => void;
};

export function HeldCards(props: Props): ReactElement | null {
  const { label, cards, stealPrices, whyNotSteal, onSteal } = props;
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
                <StealButton
                  key={price.card}
                  price={price}
                  whyNot={whyNotSteal(price.card)}
                  onSteal={onSteal}
                />
              ))}
          </li>
        ))}
      </ul>
    </>
  );
}
