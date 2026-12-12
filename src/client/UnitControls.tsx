import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { faceDownNeighbours } from "./faceDownNeighbours";
import { hexNameAt } from "./hexNameAt";
import { hexNeighbours } from "./hexNeighbours";
import { myUnits } from "./myUnits";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import { unitOnHex } from "./unitOnHex";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly onChooseHex: (at: HexKey) => void;
  readonly onMove: (to: HexKey) => void;
  readonly onStartScout: () => void;
  readonly onEndTurn: () => void;
};

function placeName(view: PlayerView, at: HexKey): string {
  const occupant = unitOnHex(view, at);
  const name = hexNameAt(view, at);
  return occupant === null
    ? name
    : `${name}, ${PLAYER_COLOURS[occupant.seat]} ${occupant.unit.kind}`;
}

export function UnitControls(props: Props): ReactElement {
  const { view, selected, onChooseHex, onMove, onStartScout, onEndTurn } = props;
  const neighbours =
    selected === null
      ? []
      : hexNeighbours(selected).filter((at) =>
          view.hexes.some((hex) => hex.at === at && hex.kind === "face_up"),
        );
  return (
    <div className={styles["controls"]}>
      <h3 className={styles["panelHeading"]}>Your units</h3>
      <ul className={styles["choices"]} aria-label="Your units">
        {myUnits(view).map((unit) => (
          <li key={unit.at}>
            <button
              type="button"
              className={styles["choice"]}
              aria-pressed={unit.at === selected}
              onClick={() => {
                onChooseHex(unit.at);
              }}
            >
              {unit.kind} on {hexNameAt(view, unit.at)}
            </button>
          </li>
        ))}
      </ul>
      {selected === null ? null : (
        <>
          <h3 className={styles["panelHeading"]}>Move to</h3>
          <ul className={styles["choices"]} aria-label="Move to">
            {neighbours.map((at) => (
              <li key={at}>
                <button
                  type="button"
                  className={styles["choice"]}
                  onClick={() => {
                    onMove(at);
                  }}
                >
                  {placeName(view, at)}
                </button>
              </li>
            ))}
          </ul>
          {faceDownNeighbours(view, selected).length === 0 ? null : (
            <button type="button" className={controls["button"]} onClick={onStartScout}>
              Scout
            </button>
          )}
        </>
      )}
      <button type="button" className={controls["button"]} onClick={onEndTurn}>
        End turn
      </button>
    </div>
  );
}
