import type { ReactElement } from "react";
import { SPIRIT_GUIDANCE_COST } from "../shared/SPIRIT_GUIDANCE_COST";
import { SPIRIT_GUIDANCE_PRICES } from "../shared/SPIRIT_GUIDANCE_PRICES";
import { SPIRIT_GUIDANCES } from "../shared/SPIRIT_GUIDANCES";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { hexEffectText } from "./hexEffectText";

type Props = {
  readonly tribe: TribeView;
};

export function SpiritGuidanceList({ tribe }: Props): ReactElement {
  return (
    <>
      <p className={styles["notice"]}>
        Each spirit guidance lowers the upkeep level by 1 and costs{" "}
        {hexEffectText(SPIRIT_GUIDANCE_COST)} and its price.
      </p>
      <ul className={styles["choices"]} aria-label="Spirit guidances">
        {SPIRIT_GUIDANCES.map((number) => (
          <li key={number} className={styles["stat"]}>
            <span>
              Spirit guidance {number}: {hexEffectText(SPIRIT_GUIDANCE_PRICES[number])}
            </span>
            <span>{tribe.spiritGuidance.includes(number) ? "Received" : "Not received"}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
