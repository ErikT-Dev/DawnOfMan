import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { playerName } from "./playerName";
import { settlementOnHex } from "./settlementOnHex";
import { unitOnHex } from "./unitOnHex";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly players: ReadonlyArray<string>;
};

function ownerText(view: PlayerView, players: ReadonlyArray<string>, seat: Seat): string {
  return seat === view.seat ? "Your" : `${playerName(players, seat)}'s`;
}

export function HexUnitList({ view, at, players }: Props): ReactElement {
  const settlement = settlementOnHex(view, at);
  const unit = unitOnHex(view, at);
  const pieces = [
    ...(settlement === null
      ? []
      : [`${ownerText(view, players, settlement.seat)} ${settlement.settlement.level}`]),
    ...(unit === null
      ? []
      : [
          `${ownerText(view, players, unit.seat)} ${unit.unit.kind}, ${unit.unit.isTapped ? "tapped" : "untapped"}`,
        ]),
  ];
  return (
    <ul className={styles["hexUnits"]} aria-label="On this hex">
      {pieces.map((piece) => (
        <li key={piece} className={styles["hexUnit"]}>
          {piece}
        </li>
      ))}
    </ul>
  );
}
