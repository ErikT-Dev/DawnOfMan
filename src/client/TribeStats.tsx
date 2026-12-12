import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";

type Props = {
  readonly view: PlayerView;
};

export function TribeStats({ view }: Props): ReactElement | null {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  if (tribe === undefined) {
    return null;
  }
  const stats = [
    ["Food", `${String(tribe.food)} of ${String(tribe.foodLimit)}`],
    ["Action", `${String(tribe.action)} of ${String(tribe.actionCount)}`],
    ["Influence", `${String(tribe.influence)} of ${String(tribe.influenceCount)}`],
    ["Craft", String(tribe.craft)],
  ] as const;
  return (
    <dl className={styles["stats"]} aria-label="Your tribe's stats">
      {stats.map(([name, value]) => (
        <div key={name} className={styles["stat"]}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
