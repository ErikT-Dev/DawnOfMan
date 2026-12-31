import type { ReactElement } from "react";
import type { TribeView } from "../shared/TribeView";
import type { UpkeepCost } from "../shared/UpkeepCost";
import { StatText } from "./icons/StatText";
import { upkeepTotalText } from "./upkeepTotalText";
import styles from "./UpkeepWindow.module.css";

type Props = {
  readonly tribe: TribeView;
  readonly heading: string;
};

function levelCostText(cost: UpkeepCost): string {
  return Object.values(cost).every((amount) => amount === 0) ? "nothing" : upkeepTotalText(cost);
}

export function UpkeepSumLine({ tribe, heading }: Props): ReactElement {
  const { units, upkeep, upkeepLevel, upkeepCost } = tribe;
  const unitsText = `${String(units.length)} ${units.length === 1 ? "unit" : "units"}`;
  return (
    <p className={styles["sum"]}>
      <b>{heading}</b>{" "}
      <span>
        <StatText text={`${unitsText} ${String(upkeep.foodForUnits)} Food`} tone="own-light" />
      </span>{" "}
      <span>+</span>{" "}
      <span>
        <StatText
          text={`upkeep level ${String(upkeepLevel)}: ${levelCostText(upkeepCost)}`}
          tone="own-light"
        />
      </span>{" "}
      <span>=</span>{" "}
      <strong>
        <StatText text={upkeepTotalText(upkeep.total)} tone="own-light" />
      </strong>
    </p>
  );
}
