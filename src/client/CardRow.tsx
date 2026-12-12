import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";

type Props = {
  readonly view: PlayerView;
};

export function CardRow({ view }: Props): ReactElement {
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>Card row</h3>
      <ul className={styles["cardRow"]} aria-label="Card row">
        {view.cardRow.map((card) => (
          <li key={card} className={styles["card"]}>
            Card {card}
          </li>
        ))}
      </ul>
    </div>
  );
}
