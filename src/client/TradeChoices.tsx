import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { TRADE_GAINS } from "../shared/TRADE_GAINS";
import styles from "./GameScreen.module.css";
import { playerName } from "./playerName";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
};

export function TradeChoices({ view, players, onSend }: Props): ReactElement | null {
  const others = view.tribes.filter((tribe) => tribe.seat !== view.seat);
  if (others.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>Trade</h3>
      <ul className={styles["choices"]} aria-label="Trade">
        {others.flatMap((tribe) =>
          TRADE_GAINS.map((gain) => (
            <li key={`${String(tribe.seat)}-${gain}`}>
              <button
                type="button"
                className={styles["choice"]}
                onClick={() => {
                  onSend({ type: "trade", with: tribe.seat, gain });
                }}
              >
                Trade with {playerName(players, tribe.seat)} for {gain}
              </button>
            </li>
          )),
        )}
      </ul>
    </>
  );
}
