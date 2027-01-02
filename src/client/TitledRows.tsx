import { useId, type ReactElement } from "react";
import { StatText } from "./icons/StatText";
import { TextWithUnitIcons } from "./icons/TextWithUnitIcons";
import styles from "./StatWindow.module.css";
import type { TrackRow } from "./TrackRow";

type Props = {
  readonly title: string;
  readonly rows: ReadonlyArray<TrackRow>;
  readonly note: string | null;
};

export function TitledRows({ title, rows, note }: Props): ReactElement {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["heading"]}>
        {title}
      </h3>
      <dl className={styles["rows"]}>
        {rows.map(({ name, value }) => (
          <div key={name} className={styles["row"]}>
            <dt>
              <TextWithUnitIcons text={name} />
            </dt>
            <dd>
              <StatText text={value} tone="own-light" />
            </dd>
          </div>
        ))}
      </dl>
      {note === null ? null : (
        <p className={styles["note"]}>
          <StatText text={note} tone="own-light" />
        </p>
      )}
    </section>
  );
}
