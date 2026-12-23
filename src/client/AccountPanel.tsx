import { useEffect, useId, useRef, type ReactElement, type ReactNode } from "react";
import styles from "./AccountPanel.module.css";
import { closeAccountPage } from "./closeAccountPage";
import site from "./site.module.css";
import { siteNoticeText } from "./siteNoticeText";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly title: string;
  readonly state: SiteStoreState;
  readonly children: ReactNode;
};

function backTextOf({ view }: SiteStoreState): string {
  switch (view?.room?.state) {
    case "running":
      return "Back to the match";
    case "waiting":
      return "Back to the waiting room";
    case undefined:
      return "Back to the lobby";
  }
}

export function AccountPanel({ title, state, children }: Props): ReactElement {
  const headingId = useId();
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.focus();
  }, [title]);
  const notice = siteNoticeText(state);
  return (
    <section
      ref={panel}
      className={`${site["panel"] ?? ""} ${styles["panel"] ?? ""}`}
      aria-labelledby={headingId}
      tabIndex={-1}
    >
      <div className={site["header"]}>
        <h2 id={headingId} className={site["title"]}>
          {title}
        </h2>
        <button
          type="button"
          className={`${site["link"] ?? ""} ${styles["back"] ?? ""}`}
          onClick={closeAccountPage}
        >
          {backTextOf(state)}
        </button>
      </div>
      {notice === null ? null : (
        <p className={styles["notice"]} role="alert">
          {notice}
        </p>
      )}
      {children}
    </section>
  );
}
