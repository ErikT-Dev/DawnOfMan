import { useState, type ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountForm } from "./AccountForm";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountPanel } from "./AccountPanel";
import { closeAccountPage } from "./closeAccountPage";
import { ExpiredLinkNotice } from "./ExpiredLinkNotice";
import { PasswordField } from "./PasswordField";
import site from "./site.module.css";

type Props = AccountPageProps & {
  readonly linkToken: string;
};

export function SetPasswordPage({ steps, state, linkToken }: Props): ReactElement {
  const [password, setPassword] = useState("");
  if (state.rejection === "link_expired") {
    return (
      <ExpiredLinkNotice state={state}>
        <p className={site["text"]}>
          A link to set a new password works once, for 1 hour, and only the newest one works.
        </p>
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.forgottenPassword}>
          Ask for a new link
        </a>
      </ExpiredLinkNotice>
    );
  }
  async function setNewPassword(): Promise<void> {
    if (await steps.resetPassword(linkToken, password)) {
      closeAccountPage();
    }
  }
  return (
    <AccountPanel title="Set a new password" state={state}>
      {state.view?.isRegistered === false ? (
        <p className={site["text"]}>
          You are playing as the guest <strong>{state.view.username}</strong> in this browser.
          Setting the password logs you in to your own account here, and you cannot get back into
          the guest account afterwards.
        </p>
      ) : null}
      <AccountForm
        submitText="Set the password and log in"
        isSending={state.isSending}
        onSubmit={() => void setNewPassword()}
      >
        <PasswordField label="New password" isNew value={password} onChange={setPassword} />
      </AccountForm>
      <p className={site["muted"]}>This logs you out in every other browser.</p>
    </AccountPanel>
  );
}
