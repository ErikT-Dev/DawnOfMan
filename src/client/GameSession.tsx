import { Suspense, useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import { chooseHex } from "./chooseHex";
import { connectionNoticeText } from "./connectionNoticeText";
import { GameNotices } from "./GameNotices";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import { myUnits } from "./myUnits";
import { RejectionNotice } from "./RejectionNotice";
import { ReloadRequest } from "./ReloadRequest";
import { TribesList } from "./TribesList";
import { TurnBar } from "./TurnBar";
import { UnitControls } from "./UnitControls";
import { useGameStoreState } from "./useGameStoreState";

type Props = {
  readonly store: GameStore;
  readonly players: ReadonlyArray<string>;
  readonly parts: GameScreenParts;
  readonly onReload: () => void;
};

export function GameSession({ store, players, parts, onReload }: Props): ReactElement {
  const { view, connection, pending, rejection } = useGameStoreState(store);
  const [chosen, setChosen] = useState<HexKey | null>(null);
  if (connection === "outdated") {
    return <ReloadRequest onReload={onReload} />;
  }
  if (view === null) {
    return <p className={styles["notice"]}>{connectionNoticeText(connection)}</p>;
  }
  const shown = view;
  const selected = myUnits(view).some((unit) => unit.at === chosen) ? chosen : null;
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    setChosen(null);
  }
  function onChooseHex(at: HexKey): void {
    const choice = chooseHex(shown, selected, at);
    if (choice.kind === "move") {
      send(choice.intent);
      return;
    }
    setChosen(choice.kind === "select" ? choice.at : null);
  }
  return (
    <section className={styles["screen"]} aria-label="Game">
      <TurnBar view={view} players={players} />
      <div className={styles["map"]}>
        <Suspense fallback={<p className={styles["notice"]}>Drawing the map.</p>}>
          <parts.GameMap view={view} selected={selected} onChooseHex={onChooseHex} />
        </Suspense>
      </div>
      <aside className={styles["panel"]} aria-label="Your tribe">
        <TribesList view={view} players={players} />
        <UnitControls
          view={view}
          selected={selected}
          onChooseHex={onChooseHex}
          onMove={(to) => {
            if (selected !== null) {
              send({ type: "move", from: selected, to });
            }
          }}
          onEndTurn={() => {
            send({ type: "end_turn" });
          }}
        />
        <GameNotices connection={connection} pending={pending} />
        <RejectionNotice
          rejection={rejection}
          onDismiss={() => {
            store.dismissRejection();
          }}
        />
      </aside>
    </section>
  );
}
