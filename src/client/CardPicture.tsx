import type { ReactElement } from "react";
import styles from "./GameDialog.module.css";
import { techPictureUrl } from "./techPictureUrl";

type Props = {
  readonly techName: string;
};

export function CardPicture({ techName }: Props): ReactElement {
  return (
    <button type="button" className={styles["painting"]} aria-label={`Picture of ${techName}`}>
      <img src={techPictureUrl(techName, "small")} alt="" />
    </button>
  );
}
