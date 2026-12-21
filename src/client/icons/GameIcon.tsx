import type { ReactElement } from "react";
import type { GameIconName } from "./GameIconName";
import { gameIconMarkup } from "./gameIconMarkup";
import { iconColourToken } from "./iconColourToken";
import type { IconTone } from "./IconTone";
import styles from "./GameIcon.module.css";

type Props = {
  readonly name: GameIconName;
  readonly label: string | null;
  readonly tone: IconTone;
};

export function GameIcon({ name, label, tone }: Props): ReactElement {
  const colourToken = iconColourToken(name, tone);
  const accessibility =
    label === null ? { "aria-hidden": true } : { role: "img", "aria-label": label };
  return (
    <svg
      className={styles["icon"]}
      viewBox="0 0 24 24"
      focusable="false"
      style={colourToken === null ? undefined : { color: `var(${colourToken})` }}
      dangerouslySetInnerHTML={{ __html: gameIconMarkup(name) }}
      {...accessibility}
    />
  );
}
