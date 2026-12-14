import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { createPlaces } from "./createPlaces";
import styles from "./GameScreen.module.css";
import { hexNameAt } from "./hexNameAt";
import { hexNeighbours } from "./hexNeighbours";
import { myUnits } from "./myUnits";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly parent: HexKey;
  readonly onSend: (intent: GameIntent) => void;
};

export function CreateChoices({ view, parent, onSend }: Props): ReactElement | null {
  const [chosenPartner, setChosenPartner] = useState<HexKey | null>(null);
  const neighbours = hexNeighbours(parent);
  const partners = myUnits(view).filter((unit) => neighbours.includes(unit.at));
  if (partners.length === 0) {
    return null;
  }
  const partner = partners.find((unit) => unit.at === chosenPartner)?.at ?? null;
  return (
    <>
      <h3 className={styles["panelHeading"]}>Create a Human with</h3>
      <ul className={styles["choices"]} aria-label="Create a Human with">
        {partners.map((unit) => (
          <li key={unit.at}>
            <button
              type="button"
              className={styles["choice"]}
              aria-pressed={unit.at === partner}
              onClick={() => {
                setChosenPartner(unit.at === partner ? null : unit.at);
              }}
            >
              {unitText(view, unit)}
            </button>
          </li>
        ))}
      </ul>
      {partner === null ? null : (
        <>
          <h3 className={styles["panelHeading"]}>New Human on</h3>
          <ul className={styles["choices"]} aria-label="New Human on">
            {createPlaces(view, [parent, partner]).map((at) => (
              <li key={at}>
                <button
                  type="button"
                  className={styles["choice"]}
                  onClick={() => {
                    onSend({ type: "create", parents: [parent, partner], at });
                  }}
                >
                  {hexNameAt(view, at)}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
