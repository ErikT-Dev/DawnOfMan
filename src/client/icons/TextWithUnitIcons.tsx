import { Fragment, type ReactElement } from "react";
import { UNIT_KINDS } from "../../shared/UNIT_KINDS";
import { GameIcon } from "./GameIcon";
import { StatText } from "./StatText";
import styles from "./StatText.module.css";

type Props = {
  readonly text: string;
};

const UNIT_NAME = new RegExp(`\\b(${UNIT_KINDS.join("|")})\\b`, "u");

export function TextWithUnitIcons({ text }: Props): ReactElement {
  const parts = text.split(UNIT_NAME);
  return (
    <span>
      {parts.map((part, index) => {
        const unit = UNIT_KINDS.find((kind) => kind === part && parts.indexOf(part) === index);
        return (
          <Fragment key={`${String(index)}-${part}`}>
            {unit === undefined ? (
              <StatText text={part} tone="own-light" />
            ) : (
              <span className={styles["start"]}>
                <span className={styles["icon"]}>
                  <GameIcon name={unit} label={null} tone="own-light" />
                </span>
                {unit}
              </span>
            )}
          </Fragment>
        );
      })}
    </span>
  );
}
