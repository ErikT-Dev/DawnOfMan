import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { SPIRIT_GUIDANCE_COST } from "../shared/SPIRIT_GUIDANCE_COST";
import { SPIRIT_GUIDANCE_PRICES } from "../shared/SPIRIT_GUIDANCE_PRICES";
import { SPIRIT_GUIDANCES } from "../shared/SPIRIT_GUIDANCES";
import type { TribeView } from "../shared/TribeView";
import dialog from "./GameDialog.module.css";
import { hexEffectText } from "./hexEffectText";
import { StatText } from "./icons/StatText";
import { missingFoodPriceOf } from "./missingFoodPriceOf";
import styles from "./TraditionsWindow.module.css";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly canAct: boolean;
  readonly onSend: (intent: GameIntent) => void;
};

export function SpiritGuidanceList({ view, tribe, canAct, onSend }: Props): ReactElement {
  const received = SPIRIT_GUIDANCES.filter((number) => tribe.spiritGuidance.includes(number));
  return (
    <section className={styles["column"]}>
      <h3 className={dialog["label"]}>
        <StatText text={"Spirit guidance · upkeep level -1 each"} tone="own-light" />
      </h3>
      <ul className={styles["spiritGuidances"]} aria-label="Spirit guidances">
        {SPIRIT_GUIDANCES.map((number) => {
          const price =
            missingFoodPriceOf(view, { type: "receive_spirit_guidance", number }) ??
            hexEffectText(SPIRIT_GUIDANCE_PRICES[number]);
          return (
            <li key={number}>
              <button
                type="button"
                className={`${dialog["button"] ?? ""} ${styles["spiritGuidance"] ?? ""}`}
                aria-label={`Receive spirit guidance ${String(number)}, ${price}`}
                disabled={!canAct || received.includes(number)}
                onClick={() => {
                  onSend({ type: "receive_spirit_guidance", number });
                }}
              >
                <span className={styles["guidanceNumber"]}>{number}</span>
                <span className={styles["price"]}>
                  <StatText text={price} tone="own-light" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={dialog["note"]}>
        Each also costs <StatText text={hexEffectText(SPIRIT_GUIDANCE_COST)} tone="own-light" />.
        Received: {received.length === 0 ? "none" : received.join(", ")}.
      </p>
    </section>
  );
}
