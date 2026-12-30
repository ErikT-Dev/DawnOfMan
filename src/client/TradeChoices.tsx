import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { TRADE_GAINS } from "../shared/TRADE_GAINS";
import buttons from "./Buttons.module.css";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import { playerName } from "./playerName";
import { tradeIntent } from "./tradeIntent";
import { TradeRewardPicks } from "./TradeRewardPicks";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly makeRoom: Resource | null;
  readonly onSend: (intent: GameIntent) => void;
};

export function TradeChoices({ view, players, makeRoom, onSend }: Props): ReactElement | null {
  const [chosenRewards, setChosenRewards] = useState<ReadonlyArray<Resource>>([]);
  const others = view.tribes.filter((tribe) => tribe.seat !== view.seat);
  if (others.length === 0) {
    return null;
  }
  const offered = view.tribes.find((tribe) => tribe.seat === view.seat)?.tradeResources ?? [];
  const taken = chosenRewards.filter((resource) => offered.includes(resource));
  return (
    <>
      <h3 className={styles["panelHeading"]}>Trade</h3>
      <TradeRewardPicks offered={offered} taken={taken} onChange={setChosenRewards} />
      <ul className={styles["choices"]} aria-label="Trade">
        {others.flatMap((tribe) =>
          TRADE_GAINS.map((gain) => (
            <li key={`${String(tribe.seat)}-${gain}`}>
              <button
                type="button"
                className={styles["choice"]}
                onClick={() => {
                  onSend(tradeIntent(tribe.seat, gain, taken, makeRoom));
                }}
              >
                Trade with{" "}
                <span className={buttons["figures"]}>{playerName(players, tribe.seat)}</span> for{" "}
                <StatText text={gain} tone="own-light" />
              </button>
            </li>
          )),
        )}
      </ul>
    </>
  );
}
