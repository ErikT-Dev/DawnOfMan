import { useId, type ReactElement } from "react";
import styles from "./NoticePanel.module.css";
import site from "./site.module.css";

type Props = {
  readonly heading: string;
  readonly text: string;
  readonly button: string;
  readonly onPress: () => void;
};

export function NoticePanel({ heading, text, button, onPress }: Props): ReactElement {
  const headingId = useId();
  return (
    <section
      className={`${site["panel"] ?? ""} ${styles["notice"] ?? ""}`}
      role="alert"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className={site["title"]}>
        {heading}
      </h2>
      <p className={site["text"]}>{text}</p>
      <button type="button" className={site["primaryButton"]} onClick={onPress}>
        {button}
      </button>
    </section>
  );
}
