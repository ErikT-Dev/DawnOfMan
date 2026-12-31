import type { ReactElement, ReactNode } from "react";
import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import { playerName } from "./playerName";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

function explanationFor(otherTribe: string | null): string {
  const food = `${String(FOOD_PER_UNIT)} Food each`;
  return otherTribe === null
    ? `At the end of every turn your units eat ${food}, and your tribe pays for its upkeep level. For each Food, Culture or Opportunity you cannot pay, you lose 1 Health.`
    : `At the end of every turn ${otherTribe}'s units eat ${food}, and the tribe pays for its upkeep level. For each Food, Culture or Opportunity it cannot pay, it loses 1 Health.`;
}

export function UpkeepWindow(props: Props): ReactElement {
  const { view, players, shownSeat, onClose, children } = props;
  const otherTribe = shownSeat === view.seat ? null : playerName(players, shownSeat);
  return (
    <GameDialog title="Upkeep" size="medium" onClose={onClose}>
      <p>
        <StatText text={explanationFor(otherTribe)} tone="own-light" />
      </p>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
