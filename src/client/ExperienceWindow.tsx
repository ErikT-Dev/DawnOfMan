import type { ReactElement, ReactNode } from "react";
import { EXPERIENCE_LIMIT } from "../shared/EXPERIENCE_LIMIT";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import { ExperienceActions } from "./ExperienceActions";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import { ofLimit } from "./ofLimit";
import { StatStrip } from "./StatStrip";
import styles from "./StatWindow.module.css";
import { TitledRows } from "./TitledRows";
import type { TrackRow } from "./TrackRow";

type Props = {
  readonly view: PlayerView;
  readonly onSend: (intent: GameIntent) => void;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

const WAYS_TO_GAIN: ReadonlyArray<TrackRow> = [
  { name: "Each attack your tribe makes", value: "+1" },
  { name: "Every 5 craft", value: "+1" },
];

export function ExperienceWindow(props: Props): ReactElement | null {
  const { view, onSend, onClose, children } = props;
  const tribe = view.tribes.find(({ seat }) => seat === view.seat);
  if (tribe === undefined) {
    return null;
  }
  return (
    <GameDialog title="Experience" size="medium" onClose={onClose}>
      <div className={styles["window"]}>
        <p>
          <StatText
            text="Experience is what your tribe learns from fighting and from its craft. You spend it here."
            tone="own-light"
          />
        </p>
        <StatStrip
          heading="Your experience:"
          amount={ofLimit(tribe.experience, EXPERIENCE_LIMIT)}
          note={`Experience above ${String(EXPERIENCE_LIMIT)} is lost.`}
        />
        <TitledRows
          title="How to gain it"
          rows={WAYS_TO_GAIN}
          note="Some discoveries give more for an attack."
        />
        <ExperienceActions view={view} tribe={tribe} onSend={onSend} />
      </div>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
