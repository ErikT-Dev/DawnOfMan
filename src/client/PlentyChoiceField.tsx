import { useId, type ReactElement } from "react";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import type { PlentyChoice } from "../shared/PlentyChoice";
import controls from "./controls.module.css";

type Props = {
  readonly chosen: PlentyChoice;
  readonly onChoose: (choice: PlentyChoice) => void;
};

export function PlentyChoiceField({ chosen, onChoose }: Props): ReactElement {
  const selectId = useId();
  return (
    <div className={controls["field"]}>
      <label htmlFor={selectId} className={controls["label"]}>
        Plenty&apos;s choice
      </label>
      <select
        id={selectId}
        className={controls["input"]}
        value={chosen}
        onChange={(event) => {
          onChoose(PLENTY_CHOICES.find((choice) => choice === event.target.value) ?? chosen);
        }}
      >
        {PLENTY_CHOICES.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </select>
    </div>
  );
}
