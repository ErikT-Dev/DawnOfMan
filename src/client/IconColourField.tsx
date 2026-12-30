import type { ReactElement } from "react";
import styles from "./AccountSettings.module.css";
import site from "./site.module.css";

type Props = {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
};

export function IconColourField({ label, value, onChange }: Props): ReactElement {
  return (
    <label className={styles["colour"]}>
      <span className={site["label"]}>{label}</span>
      <input
        className={styles["colourField"]}
        type="color"
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </label>
  );
}
