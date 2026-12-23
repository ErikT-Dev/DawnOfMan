import { useState, type ReactElement } from "react";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountPanel } from "./AccountPanel";
import site from "./site.module.css";

export function ForgottenPasswordPage({ steps, state }: AccountPageProps): ReactElement {
  const [email, setEmail] = useState("");
  const [isRequested, setIsRequested] = useState(false);
  if (isRequested) {
    return (
      <AccountPanel title="Look in your email" state={state}>
        <p className={site["text"]}>
          An email with a link to set a new password is on its way to the address your account
          confirmed. The link works once, for 1 hour.
        </p>
        <p className={site["text"]}>If you do not see the email, look in the spam folder too.</p>
      </AccountPanel>
    );
  }
  async function requestReset(): Promise<void> {
    if (await steps.requestReset(email)) {
      setIsRequested(true);
    }
  }
  return (
    <AccountPanel title="Forgotten password" state={state}>
      <p className={site["text"]}>
        Enter the email address your account has confirmed. You get an email with a link to set a
        new password.
      </p>
      <AccountForm
        submitText="Send the link"
        isSending={state.isSending}
        onSubmit={() => void requestReset()}
      >
        <AccountField
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
        />
      </AccountForm>
    </AccountPanel>
  );
}
