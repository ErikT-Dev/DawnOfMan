import { useId, type ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { hexEffectText } from "./hexEffectText";
import { hexNameAt } from "./hexNameAt";
import { playerName } from "./playerName";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly players: ReadonlyArray<string>;
};

function exhaustionText(hex: FaceUpHexView, players: ReadonlyArray<string>): string {
  if (hex.exhaustedBy !== null) {
    return `${playerName(players, hex.exhaustedBy)}'s counter`;
  }
  return hex.isRecovered ? "Recovered this turn" : "None";
}

export function SelectedHexPanel({ view, at, players }: Props): ReactElement | null {
  const headingId = useId();
  const hex = view.hexes.find((candidate) => candidate.at === at);
  if (hex?.kind !== "face_up") {
    return null;
  }
  const rows = [
    ["Food or extra type", hex.extra],
    ["Forage type", hex.forage],
    ["Foraging gives", hexEffectText(hex.effect)],
    ["Exhaustion", exhaustionText(hex, players)],
  ] as const;
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["panelHeading"]}>
        {hexNameAt(view, at)}
      </h3>
      <dl className={styles["boardStats"]} aria-label="Hex board">
        {rows.map(([name, value]) => (
          <div key={name} className={styles["stat"]}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
