import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { TRADITION_COST } from "../shared/TRADITION_COST";
import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import dialog from "./GameDialog.module.css";
import { hexEffectText } from "./hexEffectText";
import { StatText } from "./icons/StatText";
import type { TileAction } from "./TileAction";
import { TraditionItem } from "./TraditionItem";
import styles from "./TraditionsWindow.module.css";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly canAct: boolean;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

export function TraditionList(props: Props): ReactElement {
  return (
    <section className={styles["column"]}>
      <h3 className={dialog["label"]}>
        <StatText
          text={`Traditions · ${hexEffectText(TRADITION_COST)}, upkeep level +1`}
          tone="own-light"
        />
      </h3>
      <ul className={styles["traditions"]} aria-label="Traditions">
        {TRADITIONS.map((tradition) => (
          <TraditionItem key={tradition} {...props} tradition={tradition} />
        ))}
      </ul>
    </section>
  );
}
