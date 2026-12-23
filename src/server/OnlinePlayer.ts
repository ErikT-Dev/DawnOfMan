import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { AccountId } from "./AccountId";

export type OnlinePlayer = {
  readonly account: AccountId;
  readonly shown: OnlinePlayerView;
};
