import type { ReactElement } from "react";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import styles from "./GameScreen.module.css";
import type { TileAction } from "./TileAction";
import type { TileActionButton } from "./TileActionButton";

type Props = {
  readonly buttons: ReadonlyArray<TileActionButton>;
  readonly onChooseTile: (action: TileAction) => void;
};

const LIST_NAME = "Choose a tile for";

export function TileActionList({ buttons, onChooseTile }: Props): ReactElement {
  return (
    <>
      <h3 className={styles["panelHeading"]}>{LIST_NAME}</h3>
      <ul className={styles["choices"]} aria-label={LIST_NAME}>
        {buttons.map(({ name, whyNot, action }) => (
          <li key={name}>
            <ActionButton
              whyNot={whyNot}
              className={styles["choice"]}
              onClick={() => {
                if (action !== null) {
                  onChooseTile(action);
                }
              }}
            >
              <ButtonText text={name} />
            </ActionButton>
          </li>
        ))}
      </ul>
    </>
  );
}
