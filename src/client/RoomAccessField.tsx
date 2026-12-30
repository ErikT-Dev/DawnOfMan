import type { ReactElement } from "react";
import boxes from "./Boxes.module.css";
import styles from "./RoomAccessField.module.css";
import site from "./site.module.css";

type Props = {
  readonly isPublic: boolean;
  readonly onChange: (isPublic: boolean) => void;
};

const CHOICES = [
  { isPublic: false, name: "Private", explanation: "With its code only." },
  { isPublic: true, name: "Public", explanation: "Listed in the lobby." },
] as const;

export function RoomAccessField({ isPublic, onChange }: Props): ReactElement {
  return (
    <fieldset className={styles["field"]}>
      <legend className={site["label"]}>Who can join</legend>
      {CHOICES.map((choice) => (
        <label key={choice.name} className={styles["choice"]}>
          <input
            className={boxes["ring"]}
            type="radio"
            name="room-access"
            checked={choice.isPublic === isPublic}
            onChange={() => {
              onChange(choice.isPublic);
            }}
          />
          <span className={styles["name"]}>{choice.name}</span>
          <span className={styles["explanation"]}>{choice.explanation}</span>
        </label>
      ))}
    </fieldset>
  );
}
