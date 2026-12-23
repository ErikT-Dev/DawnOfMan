import { useState, type ReactElement } from "react";
import { AccountForm } from "./AccountForm";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountPanel } from "./AccountPanel";
import { PasswordField } from "./PasswordField";
import site from "./site.module.css";

export function DeleteAccountPage({ steps, state }: AccountPageProps): ReactElement {
  const [password, setPassword] = useState("");
  return (
    <AccountPanel title="Delete account" state={state} isPartOfSettings>
      <p className={site["text"]}>
        This cannot be undone. Your email address and password are removed, your username becomes
        free for others, and you leave the room you are waiting in and every match you are in. Match
        records show “Deleted player” in place of your name.
      </p>
      <AccountForm
        submitText="Delete my account"
        isSending={state.isSending}
        onSubmit={() => void steps.deleteAccount(password)}
      >
        <PasswordField label="Password" isNew={false} value={password} onChange={setPassword} />
      </AccountForm>
    </AccountPanel>
  );
}
