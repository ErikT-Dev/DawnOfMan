import type { ReactElement } from "react";
import type { BesideBox } from "./BesideBox";
import styles from "./ButtonTooltip.module.css";
import { StatText } from "./icons/StatText";
import { tooltipPlace } from "./tooltipPlace";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly id?: string;
  readonly text: string;
  readonly beside: BesideBox | null;
};

export function ButtonTooltip({ id, text, beside }: Props): ReactElement {
  const scale = useScreenScale();
  const screen = { width: window.innerWidth, height: window.innerHeight, scale };
  return (
    <span
      id={id}
      role="tooltip"
      className={styles["tooltip"]}
      hidden={beside === null}
      style={beside === null ? undefined : tooltipPlace(beside, screen)}
    >
      <StatText text={text} tone="own-light" />
    </span>
  );
}
