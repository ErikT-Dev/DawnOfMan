import { useId, type ReactElement } from "react";
import controls from "./controls.module.css";

type Props = {
  readonly tech: string;
  readonly options: ReadonlyArray<string>;
  readonly chosen: string;
  readonly onChoose: (option: string) => void;
  readonly optionText?: (option: string) => string;
};

export function TechChoice({
  tech,
  options,
  chosen,
  onChoose,
  optionText = (option) => option,
}: Props): ReactElement {
  const selectId = useId();
  return (
    <div className={controls["field"]}>
      <label htmlFor={selectId} className={controls["label"]}>
        Choice for {tech}
      </label>
      <select
        id={selectId}
        className={controls["input"]}
        value={chosen}
        onChange={(event) => {
          onChoose(event.target.value);
        }}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {optionText(option)}
          </option>
        ))}
      </select>
    </div>
  );
}
