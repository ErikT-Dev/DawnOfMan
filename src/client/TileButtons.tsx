import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { TileChoiceButtons } from "./TileChoiceButtons";
import type { TileChoosing } from "./TileChoosing";
import type { TilePlace } from "./TilePlace";
import { TileStepButtons } from "./TileStepButtons";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly tileChoosing: TileChoosing;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
  readonly onChooseHex: (at: HexKey) => void;
};

export function TileButtons({ tileChoosing, onChooseHex, ...tiles }: Props): ReactElement {
  const { choice } = tileChoosing;
  const { view, selected, placeOf, onFocusTile } = tiles;
  return (
    <>
      {choice === null ? null : (
        <TileChoiceButtons
          view={view}
          choice={choice}
          choosing={tileChoosing}
          placeOf={placeOf}
          onFocusTile={onFocusTile}
        />
      )}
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
