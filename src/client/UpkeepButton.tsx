import type { ReactElement } from "react";
import type { TribeView } from "../shared/TribeView";
import { StatText } from "./icons/StatText";
import styles from "./UpkeepButton.module.css";
import { upkeepTotalText } from "./upkeepTotalText";

type Props = {
  readonly tribe: TribeView;
  readonly onOpen: () => void;
};

export function UpkeepButton({ tribe, onOpen }: Props): ReactElement {
  return (
    <button type="button" className={styles["button"]} onClick={onOpen}>
      <span className={styles["level"]}>
        <StatText text={`Upkeep (level ${String(tribe.upkeepLevel)})`} tone="own-light" />
      </span>{" "}
      <span className={styles["total"]}>
        <StatText text={upkeepTotalText(tribe.upkeep.total)} tone="own-light" />
      </span>
    </button>
  );
}
