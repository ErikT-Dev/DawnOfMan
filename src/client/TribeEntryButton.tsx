import type { ReactElement } from "react";
import { ButtonTooltip } from "./ButtonTooltip";
import { GameIcon } from "./icons/GameIcon";
import type { ShownInEntries } from "./ShownInEntries";
import type { TileList } from "./TileList";
import type { TribeEntry } from "./TribeEntry";
import styles from "./TribeList.module.css";
import { useBesideWhilePointed } from "./useBesideWhilePointed";

type Props = {
  readonly entry: TribeEntry;
  readonly shown: ShownInEntries;
  readonly tileList: TileList;
};

export function TribeEntryButton({ entry, shown, tileList }: Props): ReactElement {
  const { number, at, icon, name, tile, isTapped, isNew, fullText } = entry;
  const { selected, onPoint, onSelect } = tileList;
  const { button, beside, show, hide } = useBesideWhilePointed();
  const isShortened = isTapped || shown !== "everything";
  function pointAt(): void {
    show();
    onPoint(at);
  }
  function pointAway(): void {
    hide();
    onPoint(null);
  }
  return (
    <>
      <button
        ref={button}
        type="button"
        className={isTapped ? styles["tappedPiece"] : styles["piece"]}
        aria-label={`${String(number)}, ${fullText}`}
        aria-pressed={at === selected}
        onMouseEnter={pointAt}
        onMouseLeave={pointAway}
        onFocus={pointAt}
        onBlur={pointAway}
        onClick={() => {
          onSelect(at);
        }}
      >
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
      </button>
      {isShortened && beside !== null ? <ButtonTooltip text={fullText} beside={beside} /> : null}
    </>
  );
}
