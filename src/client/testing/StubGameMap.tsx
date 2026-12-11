import type { ReactElement } from "react";
import type { GameMapProps } from "../GameMapProps";

export function StubGameMap({ view, selected, onChooseHex }: GameMapProps): ReactElement {
  return (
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
  );
}
