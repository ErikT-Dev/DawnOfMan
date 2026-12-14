import { useId, type ReactElement } from "react";
import type { Resource } from "../shared/Resource";
import controls from "./controls.module.css";

type Props = {
  readonly label: string;
  readonly held: ReadonlyArray<Resource>;
  readonly giveUp: Resource | null;
  readonly onChoose: (giveUp: Resource | null) => void;
};

const NOTHING_TO_GIVE_UP = "";

export function GiveUpChoice({ label, held, giveUp, onChoose }: Props): ReactElement {
  const selectId = useId();
  return (
    <div className={controls["field"]}>
      <label htmlFor={selectId} className={controls["label"]}>
        {label}
      </label>
      <select
        id={selectId}
        className={controls["input"]}
        value={giveUp ?? NOTHING_TO_GIVE_UP}
        onChange={(event) => {
          onChoose(held.find((resource) => resource === event.target.value) ?? null);
        }}
      >
        <option value={NOTHING_TO_GIVE_UP}>Nothing</option>
        {held.map((resource) => (
          <option key={resource} value={resource}>
            {resource}
          </option>
        ))}
      </select>
    </div>
  );
}
