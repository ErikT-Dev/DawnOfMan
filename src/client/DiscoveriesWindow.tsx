import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { CardRow } from "./CardRow";
import { CompleteCards } from "./CompleteCards";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { isFreeToAct } from "./isFreeToAct";
import { LargePictures } from "./LargePictures";
import { MasterControls } from "./MasterControls";
import { OwnCards } from "./OwnCards";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function DiscoveriesWindow({ view, onSend, onClose, children }: Props): ReactElement {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const canAct = isFreeToAct(view);
  return (
    <GameDialog title="Discoveries" size="wide" onClose={onClose}>
      <LargePictures>
        <CardRow view={view} onSend={onSend} />
        {tribe === undefined ? null : (
          <>
            <OwnCards
              tribe={tribe}
              gatheringOptions={view.gatheringOptions}
              canAct={canAct}
              onSend={onSend}
            />
            {canAct ? <MasterControls tribe={tribe} onSend={onSend} /> : null}
            <CompleteCards complete={tribe.complete} />
          </>
        )}
      </LargePictures>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
