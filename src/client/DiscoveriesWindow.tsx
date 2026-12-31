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
  const { discover, master } = view.own.actionChecks;
  return (
    <GameDialog title="Discoveries" size="wide" onClose={onClose}>
      <LargePictures>
        <CardRow view={view} onSend={onSend} />
        {tribe === undefined ? null : (
          <>
            <OwnCards
              tribe={tribe}
              gatheringOptions={view.gatheringOptions}
              canPick={isFreeToAct(view)}
              check={discover}
              onSend={onSend}
            />
            <MasterControls tribe={tribe} check={master} onSend={onSend} />
            <CompleteCards complete={tribe.complete} />
          </>
        )}
      </LargePictures>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
