import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { SpiritGuidanceList } from "./SpiritGuidanceList";
import type { TileAction } from "./TileAction";
import { TraditionList } from "./TraditionList";
import styles from "./TraditionsWindow.module.css";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function TraditionsWindow(props: Props): ReactElement | null {
  const { view, onSend, onChooseTile, onClose, children } = props;
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  if (tribe === undefined) {
    return null;
  }
  const canAct = isFreeToAct(view);
  return (
    <GameDialog title="Traditions" size="medium" onClose={onClose}>
      <div className={styles["columns"]}>
        <TraditionList
          view={view}
          tribe={tribe}
          canAct={canAct}
          onSend={onSend}
          onChooseTile={(action) => {
            onClose();
            onChooseTile(action);
          }}
        />
        <SpiritGuidanceList view={view} tribe={tribe} canAct={canAct} onSend={onSend} />
      </div>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
