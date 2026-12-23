import { useState, type ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountPanel.module.css";
import { closeAccountPage } from "./closeAccountPage";
import { PasswordField } from "./PasswordField";
import site from "./site.module.css";

export function LogInPage({ steps, state }: AccountPageProps): ReactElement {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  if (state.token !== null) {
    return (
      <AccountPanel title="You are logged in" state={state}>
        <p className={site["text"]}>To log in to another account, log out first.</p>
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.logOut}>
          Log out
        </a>
      </AccountPanel>
    );
  }
  async function logIn(): Promise<void> {
    if (await steps.logIn(usernameOrEmail, password)) {
      closeAccountPage();
    }
  }
  return (
    <AccountPanel title="Log in" state={state}>
      <AccountForm submitText="Log in" isSending={state.isSending} onSubmit={() => void logIn()}>
        <AccountField
          label="Username or email address"
          type="text"
          autoComplete="username"
          value={usernameOrEmail}
          onChange={setUsernameOrEmail}
        />
        <PasswordField label="Password" isNew={false} value={password} onChange={setPassword} />
      </AccountForm>
      <div className={styles["links"]}>
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.forgottenPassword}>
          Forgotten password
        </a>
        <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.signUp}>
          Sign up
        </a>
      </div>
    </AccountPanel>
  );
}
