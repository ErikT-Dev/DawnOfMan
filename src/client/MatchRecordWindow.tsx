import { Suspense, type ReactElement, type ReactNode } from "react";
import { GameDialog } from "./GameDialog";
import site from "./site.module.css";

type Props = {
  readonly matchRecord: ReactNode;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function MatchRecordWindow({ matchRecord, onClose, children }: Props): ReactElement {
  return (
    <GameDialog title="Match record" size="wide" onClose={onClose}>
      <Suspense fallback={<p className={site["muted"]}>Opening.</p>}>{matchRecord}</Suspense>
      {children}
    </GameDialog>
  );
}
