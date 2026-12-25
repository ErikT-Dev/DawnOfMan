import type { ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountPanel } from "./AccountPanel";
import { AccountSetting } from "./AccountSetting";
import panel from "./AccountPanel.module.css";
import styles from "./AccountSettings.module.css";
import { EmailSetting } from "./EmailSetting";
import { iconPictureName } from "./iconPictureName";
import type { OwnAccountPageProps } from "./OwnAccountPageProps";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import { PrivacyNoticeLink } from "./PrivacyNoticeLink";
import site from "./site.module.css";

function linkTo(href: string, text: string): ReactElement {
  return (
    <a className={site["link"]} href={href}>
      {text}
    </a>
  );
}

export function AccountSettingsPage({ steps, state, account }: OwnAccountPageProps): ReactElement {
  const { account: accountId, username, icon, isRegistered, email } = account;
  return (
    <AccountPanel title="Account settings" state={state}>
      <ul className={styles["settings"]} aria-label="Account settings">
        <AccountSetting
          name="Username"
          action={linkTo(ACCOUNT_PAGE_HASHES.changeUsername, "Change username")}
        >
          <strong className={site["text"]}>
            <PlayerNameLink account={accountId} username={username} />
          </strong>
        </AccountSetting>
        <AccountSetting
          name="Player icon"
          action={linkTo(ACCOUNT_PAGE_HASHES.changeIcon, "Change icon")}
        >
          <span className={`${site["text"] ?? ""} ${styles["player"] ?? ""}`}>
            <PlayerIconImage icon={icon} size="medium" />
            {iconPictureName(icon.picture)}
          </span>
        </AccountSetting>
        {email === null ? (
          <AccountSetting
            name="Guest account"
            action={linkTo(ACCOUNT_PAGE_HASHES.signUp, "Sign up")}
          >
            <p className={site["muted"]}>
              It works only in this browser. Sign up to log in from any browser.
            </p>
          </AccountSetting>
        ) : (
          <EmailSetting steps={steps} isSending={state.isSending} email={email} />
        )}
        <AccountSetting name="Log out" action={linkTo(ACCOUNT_PAGE_HASHES.logOut, "Log out")}>
          <p className={site["muted"]}>
            {isRegistered ? "Only in this browser." : "You cannot get back into a guest account."}
          </p>
        </AccountSetting>
        {isRegistered ? (
          <AccountSetting
            name="Delete account"
            action={linkTo(ACCOUNT_PAGE_HASHES.deleteAccount, "Delete account")}
          >
            <p className={site["muted"]}>For good, with your password.</p>
          </AccountSetting>
        ) : null}
      </ul>
      <div className={panel["links"]}>
        <PrivacyNoticeLink />
      </div>
    </AccountPanel>
  );
}
