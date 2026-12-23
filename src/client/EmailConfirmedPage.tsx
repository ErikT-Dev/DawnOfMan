import type { ReactElement } from "react";
import { AccountPanel } from "./AccountPanel";
import site from "./site.module.css";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly state: SiteStoreState;
};

export function EmailConfirmedPage({ state }: Props): ReactElement {
  return (
    <AccountPanel title="Your email address is confirmed" state={state}>
      <p className={site["text"]}>
        You can now log in with it, and set a new password if you ever forget yours.
      </p>
    </AccountPanel>
  );
}
