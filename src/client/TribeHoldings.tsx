import type { ReactElement } from "react";
import { RESOURCES } from "../shared/RESOURCES";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { hexNameAt } from "./hexNameAt";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
};

function cardText(card: number, discovered: ReadonlyArray<string>): string {
  const techs = discovered.length === 0 ? "no techs discovered" : discovered.join(", ");
  return `Card ${String(card)}: ${techs}`;
}

export function TribeHoldings({ view, tribe }: Props): ReactElement {
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  return (
    <>
      <h4 className={styles["panelHeading"]}>
        Resources {held} of {tribe.resourceLimit}
      </h4>
      <ul className={styles["stats"]} aria-label="Resources">
        {RESOURCES.map((resource) => (
          <li key={resource} className={styles["stat"]}>
            <span>{resource}</span>
            <span>{tribe.resources[resource]}</span>
          </li>
        ))}
      </ul>
      <h4 className={styles["panelHeading"]}>Units</h4>
      <ul className={styles["boardList"]} aria-label="Units">
        {tribe.units.map((unit, index) => (
          <li key={`${String(index)}-${unit.at}`}>
            {unit.kind} on {hexNameAt(view, unit.at)}
            {unit.isTapped ? ", tapped" : ""}
          </li>
        ))}
      </ul>
      <h4 className={styles["panelHeading"]}>Cards held</h4>
      <ul className={styles["boardList"]} aria-label="Cards held">
        {tribe.cards.length === 0 ? <li>None</li> : null}
        {tribe.cards.map(({ card, discovered }) => (
          <li key={card}>{cardText(card, discovered)}</li>
        ))}
      </ul>
    </>
  );
}
