import type { ReactElement } from "react";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import type { TileAction } from "./TileAction";
import type { TileActionButton } from "./TileActionButton";

type Props = {
  readonly buttons: ReadonlyArray<TileActionButton>;
  readonly onChooseTile: (action: TileAction) => void;
};

const LIST_NAME = "Choose a tile for";

export function TileActionList({ buttons, onChooseTile }: Props): ReactElement | null {
  if (buttons.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>{LIST_NAME}</h3>
      <ul className={styles["choices"]} aria-label={LIST_NAME}>
        {buttons.map(({ name, action }) => (
          <li key={name}>
            <button
              type="button"
              className={styles["choice"]}
              onClick={() => {
                onChooseTile(action);
              }}
            >
              <StatText text={name} tone="own-light" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
