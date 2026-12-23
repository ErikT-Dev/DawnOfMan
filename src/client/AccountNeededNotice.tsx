import type { ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountPanel.module.css";
import site from "./site.module.css";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly state: SiteStoreState;
};

export function AccountNeededNotice({ state }: Props): ReactElement {
  if (state.token !== null) {
    return (
      <AccountPanel title="Account settings" state={state}>
        <p className={site["text"]}>Your account could not be opened. Reload the page.</p>
      </AccountPanel>
    );
  }
  return (
    <AccountPanel title="You are not logged in" state={state}>
      <p className={site["text"]}>The account settings are for players who are logged in.</p>
      <div className={styles["links"]}>
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.logIn}>
          Log in
        </a>
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.signUp}>
          Sign up
        </a>
      </div>
    </AccountPanel>
  );
}
