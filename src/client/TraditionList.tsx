import type { ReactElement } from "react";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { TRADITION_TEXTS } from "./TRADITION_TEXTS";
import { traditionCostText } from "./traditionCostText";

type Props = {
  readonly tribe: TribeView;
};

export function TraditionList({ tribe }: Props): ReactElement {
  return (
    <ul className={styles["choices"]} aria-label="Traditions">
      {TRADITIONS.map((tradition) => (
        <li key={tradition} className={styles["card"]}>
          <h4 className={styles["cardHeading"]}>{tradition}</h4>
          <p className={styles["tech"]}>{TRADITION_TEXTS[tradition]}</p>
          <p className={styles["tech"]}>
            Adopted {tribe.traditions[tradition]} of {TRADITION_TIMES[tradition]} times
          </p>
          <p className={styles["tech"]}>Cost: {traditionCostText(tradition)}</p>
        </li>
      ))}
    </ul>
  );
}
