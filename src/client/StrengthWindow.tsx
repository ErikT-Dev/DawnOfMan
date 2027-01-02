import { useId, type ReactElement, type ReactNode } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import { playerName } from "./playerName";
import { StatStrip } from "./StatStrip";
import styles from "./StatWindow.module.css";
import { strengthText } from "./strengthText";
import { strengthTextsFor } from "./strengthTextsFor";
import { TitledRows } from "./TitledRows";
import type { TrackRow } from "./TrackRow";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

const WAYS_TO_GAIN: ReadonlyArray<TrackRow> = [
  {
    name: "Forage a Strength hex, paid in Opportunity: 6 for the first, 3 more for each one after it",
    value: "+1",
  },
  { name: "Spend 5 experience", value: "+1" },
  { name: "Learn or master a discovery that gives Strength", value: "+1" },
];

const STRONGER_WHEN: ReadonlyArray<TrackRow> = [
  { name: "connected to its Leader, or is the Leader", value: "+1" },
  { name: "attacked on its tribe's home terrain", value: "+1" },
  { name: "connected to its tribe's village or city", value: "+1" },
  { name: "on its tribe's settlement, for every 2 in the Influence count", value: "+1" },
];

export function StrengthWindow(props: Props): ReactElement | null {
  const { view, players, shownSeat, onClose, children } = props;
  const combatHeadingId = useId();
  const tribe = view.tribes.find(({ seat }) => seat === shownSeat);
  if (tribe === undefined) {
    return null;
  }
  const texts = strengthTextsFor(
    tribe,
    shownSeat === view.seat ? null : playerName(players, shownSeat),
  );
  const uses: ReadonlyArray<TrackRow> = [
    { name: "Warrior and Leader fight with", value: "all of it" },
    { name: "Human fights with", value: "half, rounded down" },
    { name: texts.strongest, value: "+1 Influence count" },
    { name: "At the end of the match, for every 4 Strength", value: "+1 victory point" },
    { name: texts.raisesUpkeep, value: "+1" },
  ];
  return (
    <GameDialog title="Strength" size="medium" onClose={onClose}>
      <div className={styles["window"]}>
        <p>
          <StatText text={texts.explanation} tone="own-light" />
        </p>
        <StatStrip heading={texts.heading} amount={strengthText(tribe)} note={texts.inBrackets} />
        <div className={styles["columns"]}>
          <TitledRows title="How to gain it" rows={WAYS_TO_GAIN} note={null} />
          <TitledRows title="What it does" rows={uses} note={null} />
        </div>
        <section aria-labelledby={combatHeadingId}>
          <h3 id={combatHeadingId} className={styles["heading"]}>
            In combat
          </h3>
          <p>
            <StatText
              text="A unit can only attack a unit with less Strength than its own. The attacked tribe loses 1 Health for every point of difference."
              tone="own-light"
            />
          </p>
        </section>
        <TitledRows
          title="A unit is stronger for that fight when it is"
          rows={STRONGER_WHEN}
          note="Some discoveries add more."
        />
      </div>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
