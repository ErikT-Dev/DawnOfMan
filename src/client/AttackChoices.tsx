import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { attackTargets } from "./attackTargets";
import styles from "./GameScreen.module.css";
import { placeName } from "./placeName";

type Props = {
  readonly view: PlayerView;
  readonly from: HexKey;
  readonly makeRoom: Resource | null;
  readonly onSend: (intent: GameIntent) => void;
};

export function AttackChoices({ view, from, makeRoom, onSend }: Props): ReactElement | null {
  const targets = attackTargets(view, from);
  if (targets.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>Attack</h3>
      <ul className={styles["choices"]} aria-label="Attack">
        {targets.map((to) => (
          <li key={to}>
            <button
              type="button"
              className={styles["choice"]}
              onClick={() => {
                onSend(
                  makeRoom === null
                    ? { type: "attack", from, to }
                    : { type: "attack", from, to, makeRoom },
                );
              }}
            >
              Attack {placeName(view, to)}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
