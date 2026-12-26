import type { ReactElement } from "react";
import { StatText } from "./icons/StatText";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly cost: string;
  readonly gain: string;
  readonly state: "open" | "too_expensive" | "used";
  readonly isWide: boolean;
  readonly onUse: () => void;
};

export function BoardActionButton({ cost, gain, state, isWide, onUse }: Props): ReactElement {
  return (
    <button
      type="button"
      className={`${stats["boardAction"] ?? ""} ${isWide ? (stats["wideAction"] ?? "") : ""}`}
      disabled={state !== "open"}
      onClick={onUse}
    >
      <span className={stats["actionCost"]}>
        <StatText text={state === "used" ? "✓ used" : cost} tone="own-light" />:
      </span>{" "}
      <span className={stats["actionGain"]}>
        <StatText text={gain} tone="own-light" />
      </span>
    </button>
  );
}
