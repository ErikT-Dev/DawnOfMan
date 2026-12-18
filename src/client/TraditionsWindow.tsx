import { useId, useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { IntentButtonList } from "./IntentButtonList";
import { isFreeToAct } from "./isFreeToAct";
import { spiritGuidanceIntents } from "./spiritGuidanceIntents";
import { SpiritGuidanceList } from "./SpiritGuidanceList";
import { traditionIntents } from "./traditionIntents";
import { TraditionList } from "./TraditionList";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
};

export function TraditionsWindow({ view, onSend }: Props): ReactElement | null {
  const headingId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  if (tribe === undefined) {
    return null;
  }
  const canAct = isFreeToAct(view);
  return (
    <div className={styles["controls"]}>
      <button
        type="button"
        className={controls["button"]}
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        Traditions
      </button>
      {isOpen ? (
        <section className={styles["controls"]} aria-labelledby={headingId}>
          <h3 id={headingId} className={styles["panelHeading"]}>
            Traditions and spirit guidance
          </h3>
          <p className={styles["notice"]}>Home terrain: {tribe.homeTerrain ?? "Not chosen"}</p>
          <h4 className={styles["panelHeading"]}>Traditions</h4>
          <TraditionList tribe={tribe} />
          {canAct ? (
            <IntentButtonList
              label="Adopt a tradition"
              buttons={traditionIntents(view, tribe)}
              onSend={onSend}
            />
          ) : null}
          <h4 className={styles["panelHeading"]}>Spirit guidance</h4>
          <SpiritGuidanceList tribe={tribe} />
          {canAct ? (
            <IntentButtonList
              label="Receive a spirit guidance"
              buttons={spiritGuidanceIntents(tribe)}
              onSend={onSend}
            />
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
