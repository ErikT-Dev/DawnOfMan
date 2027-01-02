import { useId, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { hasIdeaToUse } from "./hasIdeaToUse";

type Props = {
  readonly view: PlayerView;
  readonly isOpen: boolean;
  readonly onToggle: () => void;
};

function holdingPlacesText(view: PlayerView): string {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  return tribe === undefined ? "" : `${String(tribe.cards.length)}/${String(tribe.holdingPlaces)}`;
}

export function DiscoveriesButton({ view, isOpen, onToggle }: Props): ReactElement {
  const ideaId = useId();
  const hasIdea = hasIdeaToUse(view);
  return (
    <>
      <button
        type="button"
        className={styles[hasIdea ? "barButtonWithIdea" : "barButton"]}
        aria-expanded={isOpen}
        aria-describedby={hasIdea ? ideaId : undefined}
        onClick={onToggle}
      >
        Discoveries <span className={styles["barCount"]}>{holdingPlacesText(view)}</span>
      </button>
      {hasIdea ? (
        <span id={ideaId} hidden>
          You have an Idea to use.
        </span>
      ) : null}
    </>
  );
}
