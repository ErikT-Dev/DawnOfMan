import { Fragment, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { faceUpNeighbours } from "./faceUpNeighbours";
import styles from "./GameScreen.module.css";
import { hexNameAt } from "./hexNameAt";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly onSend: (intent: GameIntent) => void;
};

type HexIntentList = {
  readonly name: string;
  readonly verb: string;
  readonly type: "exhaust" | "recover";
  readonly places: ReadonlyArray<HexKey>;
};

function connectedFaceUpHexes(view: PlayerView, at: HexKey): ReadonlyArray<HexKey> {
  return [at, ...faceUpNeighbours(view, at)].filter((place) =>
    view.hexes.some((hex) => hex.at === place && hex.kind === "face_up"),
  );
}

function hasCounter(view: PlayerView, at: HexKey): boolean {
  return view.hexes.some(
    (hex) => hex.at === at && hex.kind === "face_up" && hex.exhaustedBy !== null,
  );
}

export function ExhaustionChoices({ view, at, onSend }: Props): ReactElement {
  const places = connectedFaceUpHexes(view, at);
  const lists: ReadonlyArray<HexIntentList> = [
    {
      name: "Exhaust a hex",
      verb: "Exhaust",
      type: "exhaust",
      places: places.filter((place) => !hasCounter(view, place)),
    },
    {
      name: "Recover a hex",
      verb: "Recover",
      type: "recover",
      places: places.filter((place) => hasCounter(view, place)),
    },
  ];
  return (
    <>
      {lists
        .filter((list) => list.places.length > 0)
        .map((list) => (
          <Fragment key={list.type}>
            <h3 className={styles["panelHeading"]}>{list.name}</h3>
            <ul className={styles["choices"]} aria-label={list.name}>
              {list.places.map((place) => (
                <li key={place}>
                  <button
                    type="button"
                    className={styles["choice"]}
                    onClick={() => {
                      onSend({ type: list.type, at: place });
                    }}
                  >
                    {list.verb} {hexNameAt(view, place)}
                  </button>
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
    </>
  );
}
