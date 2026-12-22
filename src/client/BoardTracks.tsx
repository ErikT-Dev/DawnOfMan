import type { ReactElement } from "react";
import type { TribeView } from "../shared/TribeView";
import { GameIcon } from "./icons/GameIcon";
import stats from "./StatsPanel.module.css";
import type { TrackRow } from "./TrackRow";
import { tribeBoardRows } from "./tribeBoardRows";

type Props = {
  readonly tribe: TribeView;
};

function formClass(row: TrackRow): string | undefined {
  return typeof row.form === "string" ? stats[row.form] : stats["meter"];
}

function meterFill({ name, form }: TrackRow): ReactElement | null {
  if (typeof form === "string") {
    return null;
  }
  const share = form.limit === 0 ? 0 : Math.min(1, form.filled / form.limit);
  return (
    <span className={stats["meterTrack"]} aria-hidden="true">
      <span
        className={stats["meterFill"]}
        style={{
          width: `${String(share * 100)}%`,
          background: `var(--colour-meter-${name.toLowerCase()})`,
        }}
      />
    </span>
  );
}

export function BoardTracks({ tribe }: Props): ReactElement {
  return (
    <dl className={stats["tracks"]} aria-label="Tracks">
      {tribeBoardRows(tribe).map((row) => (
        <div key={row.name} className={formClass(row)}>
          <dt>
            {row.icon === null ? null : <GameIcon name={row.icon} label={null} tone="own-light" />}
            {row.name}
          </dt>
          <dd>
            {row.value}
            {meterFill(row)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
