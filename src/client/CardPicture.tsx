import type { ReactElement } from "react";
import { cardPictureUrl } from "./cardPictureUrl";
import styles from "./GameDialog.module.css";
import { techPictureUrl } from "./techPictureUrl";

type Props = {
  readonly card: number;
  readonly techIndex: number;
  readonly techName: string;
};

const PERCENT_PER_TECH = 50;

export function CardPicture({ card, techIndex, techName }: Props): ReactElement | null {
  const painting = techPictureUrl(techName, "small");
  if (painting !== null) {
    return (
      <button type="button" className={styles["painting"]} aria-label={`Picture of ${techName}`}>
        <img src={painting} alt="" />
      </button>
    );
  }
  const url = cardPictureUrl(card);
  if (url === null) {
    return null;
  }
  return (
    <span
      className={styles["picture"]}
      role="img"
      aria-label={techName}
      style={{
        backgroundImage: `url("${url}")`,
        backgroundPosition: `0 ${String(techIndex * PERCENT_PER_TECH)}%`,
      }}
    />
  );
}
