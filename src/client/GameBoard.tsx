import { Suspense, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { CardRow } from "./CardRow";
import { GameNotices } from "./GameNotices";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { RejectionNotice } from "./RejectionNotice";
import { ScoutControls } from "./ScoutControls";
import { TribesList } from "./TribesList";
import { TribeStats } from "./TribeStats";
import { TurnBar } from "./TurnBar";
import { UnitControls } from "./UnitControls";
import { useGameChoices } from "./useGameChoices";

type Props = {
  readonly store: GameStore;
  readonly view: PlayerView;
  readonly state: GameStoreState;
  readonly players: ReadonlyArray<string>;
  readonly parts: GameScreenParts;
};

export function GameBoard({ store, view, state, players, parts }: Props): ReactElement {
  const choices = useGameChoices(store, view);
  const { selected, scoutPlan, send } = choices;
  return (
    <section className={styles["screen"]} aria-label="Game">
      <TurnBar view={view} players={players} />
      <div className={styles["map"]}>
        <Suspense fallback={<p className={styles["notice"]}>Drawing the map.</p>}>
          <parts.GameMap view={view} selected={selected} onChooseHex={choices.chooseHex} />
        </Suspense>
      </div>
      <aside className={styles["panel"]} aria-label="Your tribe">
        <TribesList view={view} players={players} />
        <TribeStats view={view} />
        {scoutPlan === null ? (
          <UnitControls
            view={view}
            selected={selected}
            onChooseHex={choices.chooseHex}
            onMove={(to) => {
              if (selected !== null) {
                send({ type: "move", from: selected, to });
              }
            }}
            onStartScout={choices.startScout}
            onEndTurn={() => {
              send({ type: "end_turn" });
            }}
          />
        ) : (
          <ScoutControls
            view={view}
            plan={scoutPlan}
            onChooseHex={choices.chooseHex}
            onStay={choices.stayAfterScout}
            onCancel={choices.cancelScout}
          />
        )}
        <CardRow view={view} />
        <GameNotices connection={state.connection} pending={state.pending} />
        <RejectionNotice
          rejection={state.rejection}
          onDismiss={() => {
            store.dismissRejection();
          }}
        />
      </aside>
    </section>
  );
}
