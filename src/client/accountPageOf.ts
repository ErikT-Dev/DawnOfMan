import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import type { AccountPage } from "./AccountPage";

const CONFIRM_LINK = "#confirm=";
const RESET_LINK = "#reset=";

const PAGES_BY_HASH: Readonly<Record<string, AccountPage>> = {
  [ACCOUNT_PAGE_HASHES.signUp]: { kind: "sign_up" },
  [ACCOUNT_PAGE_HASHES.logIn]: { kind: "log_in" },
  [ACCOUNT_PAGE_HASHES.forgottenPassword]: { kind: "forgotten_password" },
  [ACCOUNT_PAGE_HASHES.emailConfirmed]: { kind: "email_confirmed" },
  [ACCOUNT_PAGE_HASHES.accountSettings]: { kind: "account_settings" },
  [ACCOUNT_PAGE_HASHES.changeUsername]: { kind: "change_username" },
  [ACCOUNT_PAGE_HASHES.changeIcon]: { kind: "change_icon" },
  [ACCOUNT_PAGE_HASHES.changeEmail]: { kind: "change_email" },
  [ACCOUNT_PAGE_HASHES.logOut]: { kind: "log_out" },
  [ACCOUNT_PAGE_HASHES.deleteAccount]: { kind: "delete_account" },
};

export function accountPageOf(hash: string): AccountPage | null {
  if (hash.startsWith(CONFIRM_LINK)) {
    return { kind: "confirm_email", linkToken: hash.slice(CONFIRM_LINK.length) };
  }
  if (hash.startsWith(RESET_LINK)) {
    return { kind: "set_password", linkToken: hash.slice(RESET_LINK.length) };
  }
  return PAGES_BY_HASH[hash] ?? null;
}
