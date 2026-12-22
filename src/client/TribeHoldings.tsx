import type { ReactElement } from "react";
import { RESOURCES } from "../shared/RESOURCES";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { HeldCards } from "./HeldCards";
import { GameIcon } from "./icons/GameIcon";
import { SettlementHoldings } from "./SettlementHoldings";
import stats from "./StatsPanel.module.css";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onSteal: ((card: number) => void) | null;
};

export function TribeHoldings({ view, tribe, onSteal }: Props): ReactElement {
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  return (
    <>
      <h4 className={styles["panelHeading"]}>
        Resources {held} of {tribe.resourceLimit}
      </h4>
      <ul className={stats["resources"]} aria-label="Resources">
        {RESOURCES.map((resource) => (
          <li key={resource} className={stats["resource"]} title={resource}>
            <GameIcon name={resource} label={resource} tone="own-light" />
            <span>{tribe.resources[resource]}</span>
          </li>
        ))}
      </ul>
      <h4 className={styles["panelHeading"]}>Units</h4>
      <ul className={stats["chips"]} aria-label="Units">
        {tribe.units.map((unit, index) => (
          <li key={`${String(index)}-${unit.at}`}>{unitText(view, unit)}</li>
        ))}
      </ul>
      <SettlementHoldings view={view} tribe={tribe} />
      <HeldCards label="Cards held" cards={tribe.cards} onSteal={onSteal} />
      <HeldCards label="Complete cards" cards={tribe.complete} onSteal={null} />
    </>
  );
}
