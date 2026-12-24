import type { ReactElement, ReactNode } from "react";
import { GameDialog } from "./GameDialog";
import site from "./site.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onLeave: () => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function LeaveMatchQuestion(props: Props): ReactElement {
  const { isSending, onLeave, onClose, children } = props;
  return (
    <GameDialog title="Leave this match?" size="narrow" onClose={onClose}>
      <p className={site["text"]}>
        You leave it for good: you cannot come back and cannot win. The other players can go on
        without you; if only one is left, that player wins.
      </p>
      <button
        type="button"
        className={site["primaryButton"]}
        disabled={isSending}
        onClick={onLeave}
      >
        Leave for good
      </button>
      {children}
    </GameDialog>
  );
}
