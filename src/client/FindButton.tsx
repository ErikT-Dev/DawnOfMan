import type { ReactElement, Ref } from "react";
import buttons from "./Buttons.module.css";
import styles from "./SharedPlace.module.css";

type Props = {
  readonly wantedCount: number;
  readonly focusRef: Ref<HTMLButtonElement>;
  readonly onOpen: () => void;
};

export function FindButton({ wantedCount, focusRef, onOpen }: Props): ReactElement {
  const isSearching = wantedCount > 0;
  return (
    <button
      ref={focusRef}
      type="button"
      className={`${styles["open"] ?? ""} ${isSearching ? (styles["searching"] ?? "") : ""}`}
      title={isSearching ? "Find on the map: a search is on" : "Find on the map"}
      aria-expanded={false}
      onClick={onOpen}
    >
      Find {isSearching ? <span className={buttons["figures"]}>({wantedCount})</span> : null}
    </button>
  );
}
