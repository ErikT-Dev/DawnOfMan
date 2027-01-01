import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { ForageWindow } from "./ForageWindow";
import type { UnitMapActions } from "./UnitMapActions";

type Props = {
  readonly view: PlayerView;
  readonly mapActions: UnitMapActions;
};

export function ForageQuestion({ view, mapActions }: Props): ReactElement | null {
  const { foragingAsked, forage, cancelForaging } = mapActions;
  return foragingAsked === null ? null : (
    <ForageWindow
      key={foragingAsked}
      view={view}
      at={foragingAsked}
      onForage={forage}
      onCancel={cancelForaging}
    />
  );
}
