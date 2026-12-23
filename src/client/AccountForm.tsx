import type { ReactElement, ReactNode } from "react";
import styles from "./AccountPanel.module.css";
import site from "./site.module.css";

type Props = {
  readonly submitText: string;
  readonly isSending: boolean;
  readonly onSubmit: () => void;
  readonly children: ReactNode;
};

export function AccountForm({ submitText, isSending, onSubmit, children }: Props): ReactElement {
  return (
    <form
      className={styles["form"]}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {children}
      <button type="submit" className={site["primaryButton"]} disabled={isSending}>
        {submitText}
      </button>
    </form>
  );
}
