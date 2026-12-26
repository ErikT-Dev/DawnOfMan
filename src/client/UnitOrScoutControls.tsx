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
  const { selected, scoutStep, send } = choices;
  if (scoutStep !== null) {
    return (
      <ScoutControls
        view={view}
        step={scoutStep}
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
      onSend={send}
      onStartScout={choices.startScout}
    />
  );
}
