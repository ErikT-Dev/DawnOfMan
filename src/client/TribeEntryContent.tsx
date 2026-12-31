import type { ReactElement } from "react";
import { GameIcon } from "./icons/GameIcon";
import type { TribeEntry } from "./TribeEntry";
import styles from "./TribeList.module.css";

type Props = {
  readonly entry: TribeEntry;
};

export function TribeEntryContent({ entry }: Props): ReactElement {
  const { icon, name, tile, isTapped, isNew } = entry;
  return (
    <>
      <span className={styles["grip"]} />
      <span className={styles["icon"]}>
        <GameIcon name={icon} label={null} tone="current" />
      </span>
      <span className={styles["words"]}>
        {name}
        <span className={styles["tile"]}>{tile}</span>
        {isNew ? ", new" : null}
      </span>
      {isTapped ? (
        <svg className={styles["tick"]} viewBox="0 0 12 12" aria-hidden="true">
          <path d="M1.5 6.5l3 3.5 6-8" />
        </svg>
      ) : null}
    </>
  );
}
