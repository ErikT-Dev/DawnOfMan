import type { ReactElement } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { AccountForm } from "./AccountForm";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountPanel } from "./AccountPanel";
import { ExpiredLinkNotice } from "./ExpiredLinkNotice";
import { replaceAddressHash } from "./replaceAddressHash";
import site from "./site.module.css";

type Props = AccountPageProps & {
  readonly linkToken: string;
};

export function ConfirmEmailPage({ steps, state, linkToken }: Props): ReactElement {
  if (state.rejection === "link_expired") {
    return (
      <ExpiredLinkNotice state={state}>
        <p className={site["text"]}>
          A link to confirm an address works once, for 24 hours, and only the newest one works. If
          you have confirmed your address already, there is nothing more to do. If not, log in and
          ask for a new link in your account settings.
        </p>
        {state.view?.isRegistered === true ? (
          <a className={site["link"]} href={ACCOUNT_PAGE_HASHES.accountSettings}>
            Account settings
          </a>
        ) : null}
      </ExpiredLinkNotice>
    );
  }
  async function confirm(): Promise<void> {
    if (await steps.confirmEmail(linkToken)) {
      replaceAddressHash(ACCOUNT_PAGE_HASHES.emailConfirmed);
    }
  }
  return (
    <AccountPanel title="Confirm your email address" state={state}>
      <p className={site["text"]}>
        Confirm that the address this link was sent to is yours and belongs to your account.
      </p>
      <AccountForm
        submitText="Confirm my address"
        isSending={state.isSending}
        onSubmit={() => void confirm()}
      >
        {null}
      </AccountForm>
    </AccountPanel>
  );
}
