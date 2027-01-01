import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { ClosedTileLabels } from "./ClosedTileLabels";
import { InhospitableMarks } from "./InhospitableMarks";
import { TileChoiceButtons } from "./TileChoiceButtons";
import type { TileChoosing } from "./TileChoosing";
import type { TilePlace } from "./TilePlace";
import { TileStepButtons } from "./TileStepButtons";
import type { UnitMapActions } from "./UnitMapActions";
import { UnitMapButtons } from "./UnitMapButtons";
import { useIsKeyboardInUse } from "./useIsKeyboardInUse";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly tileChoosing: TileChoosing;
  readonly mapActions: Pick<UnitMapActions, "buttons" | "take">;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
  readonly onChooseHex: (at: HexKey) => void;
};

export function TileButtons({
  tileChoosing,
  mapActions,
  onChooseHex,
  ...tiles
}: Props): ReactElement {
  const { choice } = tileChoosing;
  const isKeyboardInUse = useIsKeyboardInUse();
  const { view, selected, placeOf, onFocusTile } = tiles;
  return (
    <>
      <InhospitableMarks view={view} placeOf={placeOf} onFocusTile={onFocusTile} />
      <UnitMapButtons
        buttons={mapActions.buttons}
        markedTiles={view.own.eventHints.onInhospitable}
        placeOf={placeOf}
        onFocusTile={onFocusTile}
        onTake={mapActions.take}
      />
      {choice === null ? null : (
        <TileChoiceButtons
          view={view}
          choice={choice}
          choosing={tileChoosing}
          placeOf={placeOf}
          isKeyboardInUse={isKeyboardInUse}
          onFocusTile={onFocusTile}
        />
      )}
      <ClosedTileLabels tiles={choice?.closedTiles ?? []} placeOf={placeOf} />
      <TileStepButtons
        view={view}
        selected={selected}
        glowing={choice?.tiles.map(({ at }) => at) ?? []}
        placeOf={placeOf}
        onFocusTile={onFocusTile}
        onChooseHex={onChooseHex}
      />
    </>
  );
}
