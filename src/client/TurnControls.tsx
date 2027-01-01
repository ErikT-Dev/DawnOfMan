import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { GameChoices } from "./GameChoices";
import type { TribeOrder } from "./TribeOrder";
import { UnitControls } from "./UnitControls";
import { WaitingChoiceControls } from "./WaitingChoiceControls";
import { WaitingChoiceNotice } from "./WaitingChoiceNotice";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly choices: GameChoices;
  readonly tribeOrder: TribeOrder;
  readonly clockOffsetMs: number;
};

export function TurnControls(props: Props): ReactElement {
  const { view, players, choices, tribeOrder, clockOffsetMs } = props;
  const choice = view.waitingChoice;
  if (choice?.by === view.seat) {
    return (
      <WaitingChoiceControls
        view={view}
        choice={choice}
        clockOffsetMs={clockOffsetMs}
        onSend={choices.send}
      />
    );
  }
  return (
    <>
      {choice === null ? null : <WaitingChoiceNotice choice={choice} players={players} />}
      <UnitControls view={view} choices={choices} tribeOrder={tribeOrder} />
    </>
  );
}
