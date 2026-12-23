import { useState, type ReactElement } from "react";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import { AccountPanel } from "./AccountPanel";
import type { OwnAccountPageProps } from "./OwnAccountPageProps";
import { returnToAccountSettings } from "./returnToAccountSettings";
import site from "./site.module.css";

export function ChangeUsernamePage({ steps, state, account }: OwnAccountPageProps): ReactElement {
  const [username, setUsername] = useState(account.username);
  async function change(): Promise<void> {
    if (await steps.changeUsername(username)) {
      returnToAccountSettings();
    }
  }
  return (
    <AccountPanel title="Change username" state={state} isPartOfSettings>
      <AccountForm
        submitText="Change username"
        isSending={state.isSending}
        onSubmit={() => void change()}
      >
        <AccountField
          label="Username"
          type="text"
          autoComplete="username"
          value={username}
          hint="Other players see this name. You can change it 4 times in 7 days."
          onChange={setUsername}
        />
      </AccountForm>
      <p className={site["muted"]}>
        A room or match you have joined goes on showing the name you joined with.
      </p>
    </AccountPanel>
  );
}
