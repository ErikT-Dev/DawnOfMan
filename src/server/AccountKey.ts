import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "./AccountId";

export type AccountKey = { readonly id: AccountId } | { readonly token: SessionToken };
