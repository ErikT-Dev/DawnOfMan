import type { ReactElement } from "react";
import styles from "./ReloadRequest.module.css";

type Props = {
  readonly onReload: () => void;
};

export function ReloadRequest({ onReload }: Props): ReactElement {
  return (
    <section className={styles["panel"]} role="alert" aria-labelledby="reload-request-heading">
      <h2 id="reload-request-heading" className={styles["heading"]}>
        Dawn of Man has been updated.
      </h2>
      <p className={styles["text"]}>Reload the page to keep playing.</p>
      <button type="button" className={styles["button"]} onClick={onReload}>
        Reload
      </button>
    </section>
  );
}
