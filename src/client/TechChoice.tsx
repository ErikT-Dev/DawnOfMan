import { useId, type ReactElement } from "react";
import controls from "./controls.module.css";

type Props = {
  readonly tech: string;
  readonly options: ReadonlyArray<string>;
  readonly chosen: string;
  readonly onChoose: (option: string) => void;
};

export function TechChoice({ tech, options, chosen, onChoose }: Props): ReactElement {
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
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
