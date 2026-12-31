import type { ReactElement } from "react";
import { ActionButton } from "./ActionButton";
import { StatText } from "./icons/StatText";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly cost: string;
  readonly gain: string;
  readonly whyNot: string | null;
  readonly isUsed: boolean;
  readonly isWide: boolean;
  readonly onUse: () => void;
};

export function BoardActionButton(props: Props): ReactElement {
  const { cost, gain, whyNot, isUsed, isWide, onUse } = props;
  return (
    <ActionButton
      whyNot={whyNot}
      className={`${stats["boardAction"] ?? ""} ${isWide ? (stats["wideAction"] ?? "") : ""}`}
      onClick={onUse}
    >
      <span className={stats["actionCost"]}>
        <StatText text={isUsed ? "✓ used" : cost} tone="own-light" />:
      </span>{" "}
      <span className={stats["actionGain"]}>
        <StatText text={gain} tone="own-light" />
      </span>
    </ActionButton>
  );
}
