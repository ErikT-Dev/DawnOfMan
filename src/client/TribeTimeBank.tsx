import type { ReactElement } from "react";
import type { ClockView } from "../shared/ClockView";
import { liveTimeBankMsOf } from "../shared/liveTimeBankMsOf";
import type { TribeView } from "../shared/TribeView";
import { clockText } from "./clockText";
import styles from "./GameScreen.module.css";
import { useServerNow } from "./useServerNow";

type Props = {
  readonly tribe: TribeView;
  readonly clock: ClockView | null;
  readonly clockOffsetMs: number;
};

export function TribeTimeBank({ tribe, clock, clockOffsetMs }: Props): ReactElement {
  const now = useServerNow(clockOffsetMs);
  return (
    <span className={styles["tribeTimeBank"]}>
      Time bank {clockText(liveTimeBankMsOf(tribe, clock, now))}
    </span>
  );
}
