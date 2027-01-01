import type { ReactElement } from "react";
import { StatText } from "./icons/StatText";
import { signedAmount } from "./signedAmount";
import type { UpkeepRow } from "./UpkeepRow";
import styles from "./UpkeepWindow.module.css";

type Props = {
  readonly title: string;
  readonly tribeHeading: string;
  readonly rows: ReadonlyArray<UpkeepRow>;
};

function amountText(amount: number): string {
  return signedAmount(amount).replace("-", "−");
}

export function UpkeepTable({ title, tribeHeading, rows }: Props): ReactElement {
  return (
    <table className={styles["table"]} aria-label={title}>
      <thead>
        <tr>
          <th scope="col">{title}</th>
          <th scope="col">Each</th>
          <th scope="col">{tribeHeading}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ text, each, adds }) => (
          <tr key={text} className={styles[adds === 0 ? "rowWithoutEffect" : "row"]}>
            <th scope="row">
              <StatText text={text} tone="own-light" />
            </th>
            <td>{amountText(each)}</td>
            <td>{amountText(adds)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
