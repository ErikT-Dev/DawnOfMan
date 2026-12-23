export type OwnAccountPage = {
  readonly kind:
    | "account_settings"
    | "change_username"
    | "change_icon"
    | "change_email"
    | "log_out"
    | "delete_account";
};
