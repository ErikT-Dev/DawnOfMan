import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { CardTechList } from "./CardTechList";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { isFreeToAct } from "./isFreeToAct";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
};

export function CardRow({ view, onSend }: Props): ReactElement {
  const canTake = isFreeToAct(view);
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>Card row</h3>
      <ul className={styles["cardRow"]} aria-label="Card row">
        {view.cardRow.map((card) => (
          <li key={card} className={styles["card"]}>
            <h4 className={styles["cardHeading"]}>Card {card}</h4>
            <CardTechList card={card} held={null} />
            {canTake ? (
              <button
                type="button"
                className={controls["button"]}
                onClick={() => {
                  onSend({ type: "take_card", card });
                }}
              >
                Take card {card}
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
