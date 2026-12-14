import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { faceDownNeighbours } from "./faceDownNeighbours";
import { faceUpNeighbours } from "./faceUpNeighbours";
import { myUnits } from "./myUnits";
import { placeName } from "./placeName";
import { SelectedHexPanel } from "./SelectedHexPanel";
import { UnitActions } from "./UnitActions";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly selected: HexKey | null;
  readonly onChooseHex: (at: HexKey) => void;
  readonly onSend: (intent: GameIntent) => void;
  readonly onStartScout: () => void;
};

export function UnitControls(props: Props): ReactElement {
  const { view, players, selected, onChooseHex, onSend, onStartScout } = props;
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
              {unitText(view, unit)}
            </button>
          </li>
        ))}
      </ul>
      {selected === null ? null : (
        <>
          <SelectedHexPanel view={view} at={selected} players={players} />
          <h3 className={styles["panelHeading"]}>Move to</h3>
          <ul className={styles["choices"]} aria-label="Move to">
            {faceUpNeighbours(view, selected).map((at) => (
              <li key={at}>
                <button
                  type="button"
                  className={styles["choice"]}
                  onClick={() => {
                    onSend({ type: "move", from: selected, to: at });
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
          <UnitActions view={view} at={selected} players={players} onSend={onSend} />
        </>
      )}
      <button
        type="button"
        className={controls["button"]}
        onClick={() => {
          onSend({ type: "end_turn" });
        }}
      >
        End turn
      </button>
    </div>
  );
}
