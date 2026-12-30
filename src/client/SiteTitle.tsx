import type { ReactElement } from "react";
import styles from "./SiteTitle.module.css";

type Props = {
  readonly isInMatch: boolean;
};

const SITE_NAME = "Dawn of Man";

export function SiteTitle({ isInMatch }: Props): ReactElement {
  if (isInMatch) {
    return <h1 className={styles["unseen"]}>{SITE_NAME}</h1>;
  }
  return (
    <h1 className={styles["title"]}>
      <img className={styles["tent"]} src="/painted-tent.svg" alt="" />
      <span className={styles["name"]}>{SITE_NAME}</span>
    </h1>
  );
}
