import { Suspense, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { CardRow } from "./CardRow";
import { EndOfMatchNotice } from "./EndOfMatchNotice";
import { GameNotices } from "./GameNotices";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { RejectionNotice } from "./RejectionNotice";
import { TraditionsWindow } from "./TraditionsWindow";
import { TribeBoard } from "./TribeBoard";
import { TribesPanel } from "./TribesPanel";
import { TurnBar } from "./TurnBar";
import { TurnControls } from "./TurnControls";
import { useGameChoices } from "./useGameChoices";
import { useScreenScale } from "./useScreenScale";
import { useShownTribe } from "./useShownTribe";

type Props = {
  readonly store: GameStore;
  readonly view: PlayerView;
  readonly state: GameStoreState;
  readonly players: ReadonlyArray<string>;
  readonly parts: GameScreenParts;
};

export function GameBoard({ store, view, state, players, parts }: Props): ReactElement {
  const choices = useGameChoices(store, view);
  const { shownSeat, showTribe } = useShownTribe(view);
  const scale = useScreenScale();
  return (
    <section className={styles["screen"]} aria-label="Game">
      <div className={styles["map"]}>
        <Suspense fallback={<p className={styles["notice"]}>Drawing the map.</p>}>
          <parts.GameMap view={view} selected={choices.selected} onChooseHex={choices.chooseHex} />
        </Suspense>
      </div>
      <div className={styles["hud"]} style={{ zoom: scale }}>
        <TurnBar view={view} players={players} />
        <div className={styles["leftColumn"]}>
          <TribesPanel
            view={view}
            players={players}
            shownSeat={shownSeat}
            onShowBoard={showTribe}
          />
        </div>
        <aside className={styles["panel"]} aria-label="Tribes and actions">
          <TribeBoard view={view} seat={shownSeat} players={players} onSend={choices.send} />
          {view.winners === null ? (
            <TurnControls view={view} players={players} choices={choices} />
          ) : (
            <EndOfMatchNotice winners={view.winners} players={players} ownSeat={view.seat} />
          )}
          <TraditionsWindow view={view} onSend={choices.send} />
          <CardRow view={view} onSend={choices.send} />
          <GameNotices connection={state.connection} pending={state.pending} />
          <RejectionNotice
            rejection={state.rejection}
            onDismiss={() => {
              store.dismissRejection();
            }}
          />
        </aside>
      </div>
    </section>
  );
}
