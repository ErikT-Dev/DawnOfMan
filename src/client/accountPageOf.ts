import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import type { AccountPage } from "./AccountPage";

const CONFIRM_LINK = "#confirm=";
const RESET_LINK = "#reset=";

export function accountPageOf(hash: string): AccountPage | null {
  switch (hash) {
    case ACCOUNT_PAGE_HASHES.signUp:
      return { kind: "sign_up" };
    case ACCOUNT_PAGE_HASHES.logIn:
      return { kind: "log_in" };
    case ACCOUNT_PAGE_HASHES.forgottenPassword:
      return { kind: "forgotten_password" };
    case ACCOUNT_PAGE_HASHES.emailConfirmed:
      return { kind: "email_confirmed" };
    default:
      break;
  }
  if (hash.startsWith(CONFIRM_LINK)) {
    return { kind: "confirm_email", linkToken: hash.slice(CONFIRM_LINK.length) };
  }
  return hash.startsWith(RESET_LINK)
    ? { kind: "set_password", linkToken: hash.slice(RESET_LINK.length) }
    : null;
}
