import type { ReactElement } from "react";
import { AccountNeededNotice } from "./AccountNeededNotice";
import type { AccountPageProps } from "./AccountPageProps";
import { AccountSettingsPage } from "./AccountSettingsPage";
import { ChangeEmailPage } from "./ChangeEmailPage";
import { ChangeIconPage } from "./ChangeIconPage";
import { ChangeUsernamePage } from "./ChangeUsernamePage";
import { DeleteAccountPage } from "./DeleteAccountPage";
import { LogOutPage } from "./LogOutPage";
import type { OwnAccountPage } from "./OwnAccountPage";

type Props = AccountPageProps & {
  readonly page: OwnAccountPage;
};

export function OwnAccountScreen({ steps, state, page }: Props): ReactElement {
  const account = state.view;
  if (account === null) {
    return <AccountNeededNotice state={state} />;
  }
  const own = { steps, state, account };
  switch (page.kind) {
    case "account_settings":
      return <AccountSettingsPage {...own} />;
    case "change_username":
      return <ChangeUsernamePage {...own} />;
    case "change_icon":
      return <ChangeIconPage {...own} />;
    case "change_email":
      return account.isRegistered ? <ChangeEmailPage {...own} /> : <AccountSettingsPage {...own} />;
    case "log_out":
      return <LogOutPage {...own} />;
    case "delete_account":
      return account.isRegistered ? (
        <DeleteAccountPage steps={steps} state={state} />
      ) : (
        <AccountSettingsPage {...own} />
      );
  }
}
