import { useState, type ReactElement } from "react";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountPanel.module.css";
import type { OwnAccountPageProps } from "./OwnAccountPageProps";
import { returnToAccountSettings } from "./returnToAccountSettings";
import site from "./site.module.css";

export function ChangeEmailPage({ steps, state, account }: OwnAccountPageProps): ReactElement {
  const [email, setEmail] = useState("");
  const address = account.email?.address ?? null;
  async function change(): Promise<void> {
    if (await steps.changeEmail(email)) {
      returnToAccountSettings();
    }
  }
  return (
    <AccountPanel title="Change email address" state={state} isPartOfSettings>
      <p className={site["text"]}>
        You get an email with a link to confirm the new address.{" "}
        {address === null ? null : (
          <>
            Until you open it, <strong className={styles["address"]}>{address}</strong> stays on
            your account.
          </>
        )}
      </p>
      <AccountForm
        submitText="Change email address"
        isSending={state.isSending}
        onSubmit={() => void change()}
      >
        <AccountField
          label="New email address"
          type="email"
          autoComplete="email"
          value={email}
          hint="Only for confirming it and for setting a new password. Other players never see it."
          onChange={setEmail}
        />
      </AccountForm>
    </AccountPanel>
  );
}
