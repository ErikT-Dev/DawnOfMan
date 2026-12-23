import { useState, type ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountPanel.module.css";
import { PasswordField } from "./PasswordField";
import { PrivacyNoticeLink } from "./PrivacyNoticeLink";
import site from "./site.module.css";
import { SignedUpNotice } from "./SignedUpNotice";

const TEXT_FOR_VISITORS = "With an account you can log in from any browser.";
const TEXT_FOR_GUESTS =
  "You can then log in from any browser, and you keep everything your guest account has.";

export function SignUpPage({ steps, state }: AccountPageProps): ReactElement {
  const { view, token, suggestedUsername, isSending } = state;
  const [chosenUsername, setChosenUsername] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignedUp, setIsSignedUp] = useState(false);
  if (isSignedUp) {
    return <SignedUpNotice state={state} email={email} />;
  }
  if (view?.isRegistered === true) {
    return (
      <AccountPanel title="You have signed up" state={state}>
        <p className={site["text"]}>
          You are logged in as <strong>{view.username}</strong>, a registered user.
        </p>
      </AccountPanel>
    );
  }
  const username = chosenUsername ?? view?.username ?? suggestedUsername ?? "";
  async function signUp(): Promise<void> {
    if (await steps.signUp({ username, email, password })) {
      setIsSignedUp(true);
    }
  }
  return (
    <AccountPanel title="Sign up" state={state}>
      <p className={site["text"]}>{token === null ? TEXT_FOR_VISITORS : TEXT_FOR_GUESTS}</p>
      <AccountForm submitText="Sign up" isSending={isSending} onSubmit={() => void signUp()}>
        <AccountField
          label="Username"
          type="text"
          autoComplete="username"
          value={username}
          hint="Other players see this name."
          onChange={setChosenUsername}
        />
        <AccountField
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          hint="Only for confirming it and for setting a new password. Other players never see it."
          onChange={setEmail}
        />
        <PasswordField label="Password" isNew value={password} onChange={setPassword} />
      </AccountForm>
      <div className={styles["links"]}>
        {token === null ? (
          <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.logIn}>
            Log in to an account you have
          </a>
        ) : null}
        <PrivacyNoticeLink />
      </div>
    </AccountPanel>
  );
}
