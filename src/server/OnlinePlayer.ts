import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { AccountId } from "../shared/AccountId";

export type OnlinePlayer = {
  readonly account: AccountId;
  readonly shown: Omit<OnlinePlayerView, "account">;
};
