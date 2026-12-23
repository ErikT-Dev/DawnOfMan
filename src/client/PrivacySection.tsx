import { useId, type ReactElement, type ReactNode } from "react";
import styles from "./PrivacyNotice.module.css";
import site from "./site.module.css";

type Props = {
  readonly title: string;
  readonly children: ReactNode;
};

export function PrivacySection({ title, children }: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["section"]} aria-labelledby={headingId}>
      <h2 id={headingId} className={site["subtitle"]}>
        {title}
      </h2>
      {children}
    </section>
  );
}
