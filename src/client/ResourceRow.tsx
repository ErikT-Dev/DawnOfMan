import type { ReactElement } from "react";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { heldResourceCount } from "./heldResourceCount";
import { GameIcon } from "./icons/GameIcon";
import { ofLimit } from "./ofLimit";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly tribe: TribeView;
};

export function ResourceRow({ tribe }: Props): ReactElement {
  return (
    <div>
      <h4 className={stats["resourceCount"]}>
        <span>Resources</span> {ofLimit(heldResourceCount(tribe), tribe.resourceLimit)}
      </h4>
      <ul className={stats["resources"]} aria-label="Resources">
        {RESOURCES.map((resource) => (
          <li key={resource} className={stats["resource"]} title={resource}>
            <GameIcon name={resource} label={resource} tone="own-light" />
            <span>{tribe.resources[resource]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
