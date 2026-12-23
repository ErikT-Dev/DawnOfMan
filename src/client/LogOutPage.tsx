import type { ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountForm } from "./AccountForm";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountPanel.module.css";
import type { OwnAccountPageProps } from "./OwnAccountPageProps";
import site from "./site.module.css";

export function LogOutPage({ steps, state, account }: OwnAccountPageProps): ReactElement {
  const { username, isRegistered } = account;
  return (
    <AccountPanel title="Log out" state={state} isPartOfSettings>
      {isRegistered ? (
        <p className={site["text"]}>
          This logs <strong>{username}</strong> out in this browser only. You keep your seat in a
          room or match, and can log in again at any time.
        </p>
      ) : (
        <p className={site["text"]}>
          You are playing as the guest <strong>{username}</strong>. Once you log out, you cannot get
          back into this account, and you leave the room you are waiting in and every match you are
          in. Sign up first to keep it all.
        </p>
      )}
      <AccountForm
        submitText={isRegistered ? "Log out" : "Log out for good"}
        isSending={state.isSending}
        onSubmit={() => void steps.logOut()}
      >
        {null}
      </AccountForm>
      {isRegistered ? null : (
        <div className={styles["links"]}>
          <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.signUp}>
            Sign up
          </a>
        </div>
      )}
    </AccountPanel>
  );
}
