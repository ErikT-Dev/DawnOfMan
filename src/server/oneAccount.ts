import type { AccountId } from "../shared/AccountId";
import type { AccountSet } from "./AccountSet";

export function oneAccount(id: AccountId): AccountSet {
  return { query: "SELECT ?1", value: id };
}
