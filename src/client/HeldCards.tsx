import type { ReactElement } from "react";
import type { HeldCard } from "../shared/HeldCard";
import { CardTechList } from "./CardTechList";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";

type Props = {
  readonly label: string;
  readonly cards: ReadonlyArray<HeldCard>;
  readonly onSteal: ((card: number) => void) | null;
  readonly hasPictures: boolean;
};

export function HeldCards({ label, cards, onSteal, hasPictures }: Props): ReactElement {
  return (
    <>
      <h4 className={styles["panelHeading"]}>{label}</h4>
      <ul className={styles["boardList"]} aria-label={label}>
        {cards.length === 0 ? <li>None</li> : null}
        {cards.map((held) => (
          <li key={held.card} className={styles["card"]}>
            <h5 className={styles["cardHeading"]}>Card {held.card}</h5>
            <CardTechList card={held.card} held={held} hasPictures={hasPictures} />
            {onSteal !== null && held.discovered.length === 0 ? (
              <button
                type="button"
                className={controls["button"]}
                onClick={() => {
                  onSteal(held.card);
                }}
              >
                Steal card {held.card}
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}
