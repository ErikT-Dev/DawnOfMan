import type { ReactElement } from "react";
import styles from "./PrivacyNotice.module.css";
import site from "./site.module.css";

type Props = {
  readonly facts: ReadonlyArray<readonly [subject: string, explanation: string]>;
};

export function PrivacyFacts({ facts }: Props): ReactElement {
  return (
    <ul className={`${site["text"] ?? ""} ${styles["facts"] ?? ""}`}>
      {facts.map(([subject, explanation]) => (
        <li key={subject}>
          <strong>{subject}:</strong> {explanation}
        </li>
      ))}
    </ul>
  );
}
