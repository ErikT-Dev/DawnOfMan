import type { ReactElement } from "react";
import type { HeldEntry } from "./HeldEntry";
import type { ShownInEntries } from "./ShownInEntries";
import type { TribeEntry } from "./TribeEntry";
import { TribeEntryContent } from "./TribeEntryContent";
import styles from "./TribeList.module.css";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly entry: TribeEntry;
  readonly held: HeldEntry;
  readonly shown: ShownInEntries;
  readonly isSelected: boolean;
};

const LIFTED_BY = 14;

export function LiftedEntry({ entry, held, shown, isSelected }: Props): ReactElement {
  const scale = useScreenScale();
  const { x, y } = held.liftedTo ?? held.pressedAt;
  const look = entry.isTapped ? styles["tappedPiece"] : styles["piece"];
  return (
    <div className={styles["hand"]} data-shown={shown} aria-hidden="true">
      <span
        className={`${look ?? ""} ${styles["lifted"] ?? ""} ${isSelected ? (styles["liftedSelected"] ?? "") : ""}`}
        style={{
          left: (x - held.grip.x) / scale,
          top: (y - held.grip.y) / scale - LIFTED_BY,
        }}
      >
        <TribeEntryContent entry={entry} />
      </span>
    </div>
  );
}
