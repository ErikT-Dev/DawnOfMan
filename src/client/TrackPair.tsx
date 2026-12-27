import type { ReactElement } from "react";
import { StatText } from "./icons/StatText";
import type { TrackRow } from "./TrackRow";

type Props = {
  readonly row: TrackRow;
  readonly className: string;
};

export function TrackPair({ row, className }: Props): ReactElement {
  return (
    <div className={className}>
      <dt>
        <StatText text={row.name} tone="own-light" />
      </dt>
      <dd>
        <StatText text={row.value} tone="own-light" />
      </dd>
    </div>
  );
}
