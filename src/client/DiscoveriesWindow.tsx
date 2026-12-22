import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { CardRow } from "./CardRow";
import { DiscoverControl } from "./DiscoverControl";
import { GameDialog } from "./GameDialog";
import { HeldCards } from "./HeldCards";
import { isFreeToAct } from "./isFreeToAct";
import { MasterControls } from "./MasterControls";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function DiscoveriesWindow({ view, onSend, onClose, children }: Props): ReactElement {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const canPlayCards = isFreeToAct(view);
  return (
    <GameDialog title="Discoveries" size="wide" onClose={onClose}>
      <CardRow view={view} onSend={onSend} />
      {tribe === undefined ? null : (
        <>
          <HeldCards label="Cards held" cards={tribe.cards} onSteal={null} hasPictures />
          {canPlayCards ? (
            <>
              <DiscoverControl
                tribe={tribe}
                gatheringOptions={view.gatheringOptions}
                onSend={onSend}
              />
              <MasterControls tribe={tribe} onSend={onSend} />
            </>
          ) : null}
          <HeldCards label="Complete cards" cards={tribe.complete} onSteal={null} hasPictures />
        </>
      )}
      {children}
    </GameDialog>
  );
}
