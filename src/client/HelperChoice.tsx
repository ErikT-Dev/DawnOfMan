import { useId, type ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import { hexNameAt } from "./hexNameAt";

type Props = {
  readonly view: PlayerView;
  readonly helpers: ReadonlyArray<HexKey>;
  readonly helper: HexKey;
  readonly onChoose: (helper: HexKey) => void;
};

export function HelperChoice({ view, helpers, helper, onChoose }: Props): ReactElement {
  const selectId = useId();
  return (
    <div className={controls["field"]}>
      <label htmlFor={selectId} className={controls["label"]}>
        Second Human
      </label>
      <select
        id={selectId}
        className={controls["input"]}
        value={helper}
        onChange={(event) => {
          onChoose(helpers.find((place) => place === event.target.value) ?? helper);
        }}
      >
        {helpers.map((place) => (
          <option key={place} value={place}>
            Human on {hexNameAt(view, place)}
          </option>
        ))}
      </select>
    </div>
  );
}
