import { Suspense, useState, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { BottomBar } from "./BottomBar";
import { CardRow } from "./CardRow";
import { EndOfMatchNotice } from "./EndOfMatchNotice";
import type { GameChoices } from "./GameChoices";
import { GameNotices } from "./GameNotices";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import type { GameWindow } from "./GameWindow";
import { RejectionNotice } from "./RejectionNotice";
import { SelectedHexPanel } from "./SelectedHexPanel";
import { TraditionsWindow } from "./TraditionsWindow";
import { TribeBoard } from "./TribeBoard";
import { TribesPanel } from "./TribesPanel";
import { TurnBar } from "./TurnBar";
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

function shownHex(view: PlayerView, choices: GameChoices): GameChoices["selected"] {
  const isChoosing = view.winners !== null || view.waitingChoice?.by === view.seat;
  return isChoosing || choices.scoutPlan !== null ? null : choices.selected;
}

export function GameBoard({ store, view, state, players, parts }: Props): ReactElement {
  const choices = useGameChoices(store, view);
  const { shownSeat, showTribe } = useShownTribe(view);
  const [openWindow, setOpenWindow] = useState<GameWindow | null>(null);
  const scale = useScreenScale();
  const hexAt = shownHex(view, choices);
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
          {hexAt === null ? null : (
            <SelectedHexPanel view={view} at={hexAt} players={players} onSend={choices.send} />
          )}
        </div>
        <aside className={styles["panel"]} aria-label="Tribes and actions" tabIndex={0}>
          <TribeBoard view={view} seat={shownSeat} players={players} onSend={choices.send} />
          {view.winners === null ? null : (
            <EndOfMatchNotice winners={view.winners} players={players} ownSeat={view.seat} />
          )}
          {openWindow === "traditions" ? (
            <TraditionsWindow view={view} onSend={choices.send} />
          ) : null}
          {openWindow === "discoveries" ? <CardRow view={view} onSend={choices.send} /> : null}
          <GameNotices connection={state.connection} pending={state.pending} />
          <RejectionNotice
            rejection={state.rejection}
            onDismiss={() => {
              store.dismissRejection();
            }}
          />
        </aside>
        <BottomBar
          view={view}
          players={players}
          choices={choices}
          openWindow={openWindow}
          onToggleWindow={(toggled) => {
            setOpenWindow(openWindow === toggled ? null : toggled);
          }}
        />
      </div>
    </section>
  );
}
