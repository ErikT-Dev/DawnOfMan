import type { ReactElement } from "react";
import { liveTimeBankMsOf } from "../shared/liveTimeBankMsOf";
import type { PlayerView } from "../shared/PlayerView";
import { clockText } from "./clockText";
import styles from "./GameScreen.module.css";
import { useServerNow } from "./useServerNow";

type Props = {
  readonly view: PlayerView;
  readonly clockOffsetMs: number;
};

const NOT_RUNNING = "-";

function turnTimeText(view: PlayerView, now: number): string {
  if (view.clock === null) {
    return NOT_RUNNING;
  }
  return view.clock.kind === "turn" ? clockText(view.clock.deadline - now) : "Paused";
}

function freeTimeText(view: PlayerView, now: number): string {
  if (view.clock?.seat !== view.seat) {
    return NOT_RUNNING;
  }
  return clockText(view.clock.freeTimeEndsAt - now);
}

function timeBankText(view: PlayerView, now: number): string {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  return tribe === undefined ? NOT_RUNNING : clockText(liveTimeBankMsOf(tribe, view.clock, now));
}

export function TurnClock({ view, clockOffsetMs }: Props): ReactElement {
  const now = useServerNow(clockOffsetMs);
  const times = [
    { term: "Turn ends in", value: turnTimeText(view, now) },
    { term: "Free time", value: freeTimeText(view, now) },
    { term: "Time bank", value: timeBankText(view, now) },
  ];
  return (
    <dl className={styles["clockTimes"]}>
      {times.map(({ term, value }) => (
        <div key={term} className={styles["clockTime"]}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
