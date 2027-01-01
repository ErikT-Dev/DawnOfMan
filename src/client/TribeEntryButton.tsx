import { useState, type ReactElement } from "react";
import { ButtonTooltip } from "./ButtonTooltip";
import type { EntryReordering } from "./EntryReordering";
import type { ShownInEntries } from "./ShownInEntries";
import type { TileList } from "./TileList";
import type { TribeEntry } from "./TribeEntry";
import { TribeEntryContent } from "./TribeEntryContent";
import styles from "./TribeList.module.css";
import { reorderingHandlersOf } from "./reorderingHandlersOf";
import { useBesideWhilePointed } from "./useBesideWhilePointed";

type Props = {
  readonly entry: TribeEntry;
  readonly shown: ShownInEntries;
  readonly tileList: TileList;
  readonly reordering: EntryReordering;
  readonly helpId: string;
};

const HOW_TO_MOVE = "Hold Shift and press the left or right arrow key to move it.";

export function TribeEntryButton(props: Props): ReactElement {
  const { entry, shown, tileList, reordering, helpId } = props;
  const { id, number, at, isTapped, fullText } = entry;
  const { selected, onPoint, onSelect } = tileList;
  const { button, beside, show, hide } = useBesideWhilePointed();
  const [isReachedByKey, setIsReachedByKey] = useState(false);
  const isLifted = reordering.liftedId === id;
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
        aria-describedby={helpId}
        aria-keyshortcuts="Shift+ArrowLeft Shift+ArrowRight"
        data-place={isLifted}
        data-waiting={reordering.waitingId === id}
        onMouseEnter={pointAt}
        onMouseLeave={pointAway}
        onFocus={(event) => {
          setIsReachedByKey(event.currentTarget.matches(":focus-visible"));
          pointAt();
        }}
        onBlur={() => {
          setIsReachedByKey(false);
          pointAway();
          reordering.finish();
        }}
        {...reorderingHandlersOf(id, reordering, hide)}
        onClick={({ detail }) => {
          if (detail === 0 || !reordering.wasDragged()) {
            onSelect(at);
          }
        }}
      >
        <TribeEntryContent entry={entry} />
      </button>
      {(isShortened || isReachedByKey) && !isLifted && beside !== null ? (
        <ButtonTooltip
          text={isReachedByKey ? `${fullText}. ${HOW_TO_MOVE}` : fullText}
          beside={beside}
        />
      ) : null}
    </>
  );
}
