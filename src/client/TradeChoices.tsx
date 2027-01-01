import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { TRADE_GAINS } from "../shared/TRADE_GAINS";
import { ActionButton } from "./ActionButton";
import buttons from "./Buttons.module.css";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import { MATCH_OVER } from "./MATCH_OVER";
import { playerName } from "./playerName";
import type { ReasonTexts } from "./ReasonTexts";
import { tradeIntent } from "./tradeIntent";
import { TradeRewardPicks } from "./TradeRewardPicks";
import { useStateUntilNextVersion } from "./useStateUntilNextVersion";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly makeRoom: Resource | null;
  readonly onSend: (intent: GameIntent) => void;
};

const TRADE_REASONS: ReasonTexts = {
  limit_reached: "Your tribe has already traded with them or drawn a card this turn.",
};

export function TradeChoices({ view, players, makeRoom, onSend }: Props): ReactElement | null {
  const [chosenRewards, setChosenRewards] = useStateUntilNextVersion<ReadonlyArray<Resource>>(
    [],
    view.stateVersion,
  );
  const { trades } = view.own.actionChecks;
  if (trades.length === 0) {
    return null;
  }
  const offered = view.tribes.find((tribe) => tribe.seat === view.seat)?.tradeResources ?? [];
  const taken = chosenRewards.filter((resource) => offered.includes(resource));
  return (
    <>
      <h3 className={styles["panelHeading"]}>Trade</h3>
      <TradeRewardPicks offered={offered} taken={taken} onChange={setChosenRewards} />
      <ul className={styles["choices"]} aria-label="Trade">
        {trades.flatMap(({ with: partner, checksByResourcesTaken }) =>
          TRADE_GAINS.map((gain) => (
            <li key={`${String(partner)}-${gain}`}>
              <ActionButton
                whyNot={whyNotText(
                  checksByResourcesTaken[taken.length] ?? MATCH_OVER,
                  TRADE_REASONS,
                )}
                className={styles["choice"]}
                onClick={() => {
                  onSend(tradeIntent(partner, gain, taken, makeRoom));
                }}
              >
                Trade with{" "}
                <span className={buttons["figures"]}>{playerName(players, partner)}</span> for{" "}
                <StatText text={gain} tone="own-light" />
              </ActionButton>
            </li>
          )),
        )}
      </ul>
    </>
  );
}
