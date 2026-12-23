import type { ReactElement } from "react";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountPanel.module.css";
import site from "./site.module.css";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly state: SiteStoreState;
  readonly email: string;
};

export function SignedUpNotice({ state, email }: Props): ReactElement {
  return (
    <AccountPanel title="Confirm your email address" state={state}>
      <p className={site["text"]}>
        You have signed up. An email with a link to confirm your address is on its way to{" "}
        <strong className={styles["address"]}>{email}</strong>. The link works once, for 24 hours.
      </p>
      <p className={site["text"]}>If you do not see the email, look in the spam folder too.</p>
      <p className={site["muted"]}>
        You can play and log in at once. Setting a new password when you have forgotten yours works
        only with a confirmed address.
      </p>
    </AccountPanel>
  );
}
