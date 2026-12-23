import { useMemo, type ReactElement } from "react";
import type { AccountPage } from "./AccountPage";
import { AccountSteps } from "./AccountSteps";
import { ConfirmEmailPage } from "./ConfirmEmailPage";
import { EmailConfirmedPage } from "./EmailConfirmedPage";
import { ForgottenPasswordPage } from "./ForgottenPasswordPage";
import { LogInPage } from "./LogInPage";
import { OwnAccountScreen } from "./OwnAccountScreen";
import { SetPasswordPage } from "./SetPasswordPage";
import { SignUpPage } from "./SignUpPage";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly page: AccountPage;
};

export function AccountScreen({ store, state, page }: Props): ReactElement {
  const steps = useMemo(() => new AccountSteps(store), [store]);
  switch (page.kind) {
    case "sign_up":
      return <SignUpPage steps={steps} state={state} />;
    case "log_in":
      return <LogInPage steps={steps} state={state} />;
    case "forgotten_password":
      return <ForgottenPasswordPage steps={steps} state={state} />;
    case "email_confirmed":
      return <EmailConfirmedPage state={state} />;
    case "confirm_email":
      return <ConfirmEmailPage steps={steps} state={state} linkToken={page.linkToken} />;
    case "set_password":
      return <SetPasswordPage steps={steps} state={state} linkToken={page.linkToken} />;
    case "account_settings":
    case "change_username":
    case "change_icon":
    case "change_email":
    case "log_out":
    case "delete_account":
      return <OwnAccountScreen steps={steps} state={state} page={page} />;
  }
}
