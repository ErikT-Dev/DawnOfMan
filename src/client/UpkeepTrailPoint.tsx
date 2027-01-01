import type { ReactElement } from "react";
import type { UpkeepPayment } from "../shared/UpkeepPayment";
import { GameIcon } from "./icons/GameIcon";
import siteTitle from "./SiteTitle.module.css";
import styles from "./UpkeepWindow.module.css";

type Props = {
  readonly point: number;
  readonly adds: UpkeepPayment | null;
  readonly isReached: boolean;
  readonly marker: string | null;
};

function spokenText({ point, adds, isReached, marker }: Props): string {
  const name = adds === null ? String(point) : `${String(point)}: +1 ${adds}`;
  return [name, isReached ? "reached" : null, marker].filter((part) => part !== null).join(", ");
}

export function UpkeepTrailPoint(props: Props): ReactElement {
  const { point, adds, isReached, marker } = props;
  return (
    <li
      className={styles[adds === null ? "point" : "costPoint"]}
      data-reached={isReached}
      data-marked={marker !== null}
    >
      <span className={siteTitle["unseen"]}>{spokenText(props)}</span>
      <span className={styles["shownPoint"]} aria-hidden="true">
        <span className={styles["dot"]} />
        <span className={styles["pointNumber"]}>{point}</span>
        {adds === null ? null : (
          <span className={styles["cost"]}>
            <span className={styles["costIcon"]}>
              <GameIcon name={adds} label={null} tone="own-light" />
            </span>
            <span>
              +1
              <br />
              {adds}
            </span>
          </span>
        )}
      </span>
    </li>
  );
}
