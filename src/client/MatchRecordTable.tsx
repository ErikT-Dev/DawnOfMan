import type { ReactElement } from "react";
import type { MatchRecordView } from "../shared/MatchRecordView";
import { StatText } from "./icons/StatText";
import { MATCH_RECORD_ROWS } from "./MATCH_RECORD_ROWS";
import styles from "./MatchHistories.module.css";
import type { PanelSurface } from "./PanelSurface";
import { RecordedPlayerName } from "./RecordedPlayerName";

type Props = {
  readonly players: MatchRecordView["players"];
  readonly surface: PanelSurface;
};

export function MatchRecordTable({ players, surface }: Props): ReactElement {
  return (
    <table className={styles["record"]} aria-label="Players">
      <thead>
        <tr>
          <td />
          {players.map(({ seat, player, result }) => (
            <th key={seat} scope="col" className={result === "won" ? styles["winningColumn"] : ""}>
              <RecordedPlayerName player={player} />
            </th>
          ))}
        </tr>
      </thead>
      {MATCH_RECORD_ROWS.map((group) => (
        <tbody key={group.name}>
          <tr>
            <th className={styles["groupName"]} scope="rowgroup" colSpan={players.length + 1}>
              {group.name}
            </th>
          </tr>
          {group.rows.map(({ name, valueOf }) => (
            <tr key={name}>
              <th scope="row">
                <StatText text={name} tone={surface === "hide" ? "own-dark" : "own-light"} />
              </th>
              {players.map((player) => (
                <td key={player.seat}>{valueOf(player)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
