import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { GameDialog } from "./GameDialog";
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
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function TraditionsWindow({ view, onSend, onClose, children }: Props): ReactElement | null {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  if (tribe === undefined) {
    return null;
  }
  const canAct = isFreeToAct(view);
  return (
    <GameDialog title="Traditions" size="wide" onClose={onClose}>
      <p className={styles["notice"]}>Home terrain: {tribe.homeTerrain ?? "Not chosen"}</p>
      <h3 className={styles["panelHeading"]}>Traditions</h3>
      <TraditionList tribe={tribe} />
      {canAct ? (
        <IntentButtonList
          label="Adopt a tradition"
          buttons={traditionIntents(view, tribe)}
          onSend={onSend}
        />
      ) : null}
      <h3 className={styles["panelHeading"]}>Spirit guidance</h3>
      <SpiritGuidanceList tribe={tribe} />
      {canAct ? (
        <IntentButtonList
          label="Receive a spirit guidance"
          buttons={spiritGuidanceIntents(tribe)}
          onSend={onSend}
        />
      ) : null}
      {children}
    </GameDialog>
  );
}
