import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { replaceAddressHash } from "./replaceAddressHash";

export function returnToAccountSettings(): void {
  replaceAddressHash(ACCOUNT_PAGE_HASHES.accountSettings);
}
