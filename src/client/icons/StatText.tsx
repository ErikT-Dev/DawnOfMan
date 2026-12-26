import { Fragment, type ReactElement } from "react";
import { GameIcon } from "./GameIcon";
import type { IconTone } from "./IconTone";
import styles from "./StatText.module.css";
import type { StatTextPart } from "./StatTextPart";
import { statTextParts } from "./statTextParts";

type Props = {
  readonly text: string;
  readonly tone: IconTone;
};

const AMOUNT_AND_FIRST_WORD = /^(?:[+−-]?\d+ )?\S+/;

function partWithIcon({ text, icon }: StatTextPart, tone: IconTone): ReactElement | string {
  if (icon === null) {
    return text;
  }
  const start = AMOUNT_AND_FIRST_WORD.exec(text)?.[0] ?? text;
  return (
    <>
      <span className={styles["start"]}>
        <span className={styles["icon"]}>
          <GameIcon name={icon} label={null} tone={tone} />
        </span>
        {start}
      </span>
      {text.slice(start.length)}
    </>
  );
}

export function StatText({ text, tone }: Props): ReactElement {
  return (
    <span>
      {statTextParts(text).map((part, index) => (
        <Fragment key={`${String(index)}-${part.text}`}>{partWithIcon(part, tone)}</Fragment>
      ))}
    </span>
  );
}
