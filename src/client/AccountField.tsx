import { useId, type HTMLInputTypeAttribute, type ReactElement } from "react";
import site from "./site.module.css";

type Props = {
  readonly label: string;
  readonly type: HTMLInputTypeAttribute;
  readonly autoComplete: string;
  readonly value: string;
  readonly hint?: string;
  readonly onChange: (value: string) => void;
};

export function AccountField({
  label,
  type,
  autoComplete,
  value,
  hint,
  onChange,
}: Props): ReactElement {
  const hintId = useId();
  return (
    <div className={site["field"]}>
      <label className={site["field"]}>
        <span className={site["label"]}>{label}</span>
        <input
          className={site["input"]}
          type={type}
          autoComplete={autoComplete}
          autoCapitalize="none"
          spellCheck={false}
          value={value}
          aria-describedby={hint === undefined ? undefined : hintId}
          onChange={(event) => {
            onChange(event.target.value);
          }}
        />
      </label>
      {hint === undefined ? null : (
        <p id={hintId} className={site["muted"]}>
          {hint}
        </p>
      )}
    </div>
  );
}
