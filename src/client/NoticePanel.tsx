import { useId, type ReactElement } from "react";
import styles from "./NoticePanel.module.css";

type Props = {
  readonly heading: string;
  readonly text: string;
  readonly button: string;
  readonly onPress: () => void;
};

export function NoticePanel({ heading, text, button, onPress }: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["panel"]} role="alert" aria-labelledby={headingId}>
      <h2 id={headingId} className={styles["heading"]}>
        {heading}
      </h2>
      <p className={styles["text"]}>{text}</p>
      <button type="button" className={styles["button"]} onClick={onPress}>
        {button}
      </button>
    </section>
  );
}
