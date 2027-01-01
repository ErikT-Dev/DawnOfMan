import type { ReactElement } from "react";
import type { GameMapProps } from "../GameMapProps";
import { TileButtons } from "../TileButtons";
import type { TilePlace } from "../TilePlace";

const MIDDLE: TilePlace = { x: 0, y: 0, hexRadius: 100 };

export function StubGameMap(props: GameMapProps): ReactElement {
  const { view, selected, pointed, foundTiles, tilesInView, tileChoosing, onChooseHex } = props;
  return (
    <>
      <p role="note" aria-label="Lit up">
        {pointed}
      </p>
      <p role="note" aria-label="Found">
        {foundTiles?.join(" ")}
      </p>
      <p role="note" aria-label="Brought into view">
        {tilesInView?.tiles[0]}
      </p>
      <ul aria-label="Map">
        {view.hexes.map(({ at }) => (
          <li key={at}>
            <button
              type="button"
              aria-pressed={at === selected}
              onClick={() => {
                onChooseHex(at);
              }}
            >
              Map hex {at}
            </button>
          </li>
        ))}
      </ul>
      <TileButtons
        view={view}
        selected={selected}
        tileChoosing={tileChoosing}
        mapActions={props.mapActions}
        placeOf={() => MIDDLE}
        onFocusTile={() => undefined}
        onChooseHex={onChooseHex}
      />
    </>
  );
}
