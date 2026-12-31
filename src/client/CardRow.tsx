import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { STEAL_CARD_COST } from "../shared/STEAL_CARD_COST";
import { TAKE_CARD_COST } from "../shared/TAKE_CARD_COST";
import styles from "./DiscoveriesWindow.module.css";
import dialog from "./GameDialog.module.css";
import { hexEffectText } from "./hexEffectText";
import { StatText } from "./icons/StatText";
import { isFreeToAct } from "./isFreeToAct";
import { ownGiveUp } from "./ownGiveUp";
import { OwnGiveUpChoice } from "./OwnGiveUpChoice";
import { RowCard } from "./RowCard";
import { whyNotCard } from "./whyNotCard";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
};

const TAKE_PRICE = hexEffectText({ Influence: -TAKE_CARD_COST.influence });
const STEAL_PRICE = hexEffectText({ Influence: -STEAL_CARD_COST.influence });

export function CardRow({ view, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const giveUp = ownGiveUp(view, chosenGiveUp);
  return (
    <section className={styles["part"]}>
      <div className={styles["partHeader"]}>
        <h3 className={dialog["label"]}>Card row</h3>
        {isFreeToAct(view) ? (
          <div className={styles["giveUp"]}>
            <OwnGiveUpChoice
              view={view}
              label="Give up when a card's bonus fills the pool"
              giveUp={giveUp}
              onChoose={setChosenGiveUp}
            />
          </div>
        ) : null}
        <p className={dialog["note"]}>
          <StatText
            text={`Take a card: ${TAKE_PRICE} · steal: ${STEAL_PRICE}, 1 more per unspent`}
            tone="own-light"
          />
        </p>
      </div>
      <ul className={styles["cards"]} aria-label="Card row">
        {view.cardRow.map((card) => (
          <RowCard
            key={card}
            card={card}
            price={TAKE_PRICE}
            whyNot={whyNotCard(view.own.actionChecks.takeCards, card)}
            onTake={() => {
              onSend(
                giveUp === null
                  ? { type: "take_card", card }
                  : { type: "take_card", card, makeRoom: giveUp },
              );
            }}
          />
        ))}
      </ul>
    </section>
  );
}
