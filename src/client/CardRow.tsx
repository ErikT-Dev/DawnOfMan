import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { CardTechList } from "./CardTechList";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { ownGiveUp } from "./ownGiveUp";
import { OwnGiveUpChoice } from "./OwnGiveUpChoice";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
};

export function CardRow({ view, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const giveUp = ownGiveUp(view, chosenGiveUp);
  const canTake = isFreeToAct(view);
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>Card row</h3>
      {canTake ? (
        <OwnGiveUpChoice
          view={view}
          label="Give up when a card's bonus fills the pool"
          giveUp={giveUp}
          onChoose={setChosenGiveUp}
        />
      ) : null}
      <ul className={styles["cardRow"]} aria-label="Card row">
        {view.cardRow.map((card) => (
          <li key={card} className={styles["card"]}>
            <h4 className={styles["cardHeading"]}>Card {card}</h4>
            <CardTechList card={card} held={null} hasPictures />
            {canTake ? (
              <button
                type="button"
                className={controls["button"]}
                onClick={() => {
                  onSend(
                    giveUp === null
                      ? { type: "take_card", card }
                      : { type: "take_card", card, makeRoom: giveUp },
                  );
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
