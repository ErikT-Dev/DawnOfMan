import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { GameChoices } from "./GameChoices";
import { ScoutControls } from "./ScoutControls";
import { UnitControls } from "./UnitControls";

type Props = {
  readonly view: PlayerView;
  readonly choices: GameChoices;
};

export function UnitOrScoutControls({ view, choices }: Props): ReactElement {
  const { selected, scoutPlan, send } = choices;
  if (scoutPlan !== null) {
    return (
      <ScoutControls
        view={view}
        plan={scoutPlan}
        onChooseHex={choices.chooseHex}
        onStay={choices.stayAfterScout}
        onCancel={choices.cancelScout}
      />
    );
  }
  return (
    <UnitControls
      view={view}
      selected={selected}
      onChooseHex={choices.chooseHex}
      onMove={(to) => {
        if (selected !== null) {
          send({ type: "move", from: selected, to });
        }
      }}
      onStartScout={choices.startScout}
      onEndTurn={() => {
        send({ type: "end_turn" });
      }}
    />
  );
}
