import { useState, type ReactElement } from "react";
import type { OwnEmail } from "../shared/OwnEmail";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountSetting } from "./AccountSetting";
import panel from "./AccountPanel.module.css";
import styles from "./AccountSettings.module.css";
import type { AccountSteps } from "./AccountSteps";
import site from "./site.module.css";
import { useReadAgainOnReturn } from "./useReadAgainOnReturn";
import { waitingEmailOf } from "./waitingEmailOf";

type Props = {
  readonly steps: AccountSteps;
  readonly isSending: boolean;
  readonly email: OwnEmail;
};

function addressText({ address, isConfirmed, pending }: OwnEmail): string {
  if (address === null) {
    return pending === null ? "Your account has no email address." : "None confirmed yet.";
  }
  return isConfirmed ? `${address} (confirmed)` : `${address} (not confirmed)`;
}

export function EmailSetting({ steps, isSending, email }: Props): ReactElement {
  const [isSentAgain, setIsSentAgain] = useState(false);
  const waiting = waitingEmailOf(email);
  useReadAgainOnReturn(steps, waiting !== null);
  async function sendAgain(): Promise<void> {
    setIsSentAgain(false);
    setIsSentAgain(await steps.resendConfirmation());
  }
  return (
    <AccountSetting
      name="Email address"
      action={
        <div className={styles["actions"]}>
          <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.changeEmail}>
            Change email address
          </a>
          {waiting === null ? null : (
            <button
              type="button"
              className={site["link"]}
              disabled={isSending}
              onClick={() => void sendAgain()}
            >
              Send the link again
            </button>
          )}
        </div>
      }
    >
      <p className={`${site["text"] ?? ""} ${panel["address"] ?? ""}`}>{addressText(email)}</p>
      {waiting === null ? null : (
        <p className={`${site["muted"] ?? ""} ${panel["address"] ?? ""}`}>
          To confirm <strong>{waiting}</strong>, open the link in the email sent to it. It works for
          24 hours. If you do not see the email, look in the spam folder too.
        </p>
      )}
      <p className={site["muted"]} role="status">
        {isSentAgain && waiting !== null ? "A new link is on its way." : ""}
      </p>
    </AccountSetting>
  );
}
