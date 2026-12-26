import { useId, type ReactElement } from "react";
import styles from "./ChoiceButtons.module.css";
import controls from "./controls.module.css";
import { StatText } from "./icons/StatText";

type Props<Option extends string> = {
  readonly label: string;
  readonly options: ReadonlyArray<Option>;
  readonly chosen: Option;
  readonly onChoose: (option: Option) => void;
  readonly optionText?: (option: Option) => string;
};

export function ChoiceButtons<Option extends string>({
  label,
  options,
  chosen,
  onChoose,
  optionText = (option) => option,
}: Props<Option>): ReactElement {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className={controls["field"]}>
      <span id={labelId} className={controls["label"]}>
        {label}
      </span>
      <div className={styles["options"]}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={styles["option"]}
            aria-pressed={option === chosen}
            onClick={() => {
              onChoose(option);
            }}
          >
            <StatText text={optionText(option)} tone="own-light" />
          </button>
        ))}
      </div>
    </div>
  );
}
