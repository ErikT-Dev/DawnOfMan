import type { ReactElement } from "react";
import { GameIcon } from "./icons/GameIcon";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly name: "Strength" | "Experience";
  readonly value: string;
  readonly explainedBy: string | null;
  readonly onOpen: () => void;
};

export function StatButton({ name, value, explainedBy, onOpen }: Props): ReactElement {
  return (
    <button
      type="button"
      className={stats[explainedBy === null ? "statButton" : "litStatButton"]}
      aria-describedby={explainedBy ?? undefined}
      onClick={onOpen}
    >
      <span className={stats["statName"]}>
        <span className={stats["statIcon"]}>
          <GameIcon name={name} label={null} tone="own-light" />
        </span>
        {name}
      </span>{" "}
      <span className={stats["statValue"]}>{value}</span>
    </button>
  );
}
