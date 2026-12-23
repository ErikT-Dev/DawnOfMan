import type { FollowPlayersOnline } from "../hosts/FollowPlayersOnline";
import type { SitePost } from "../hosts/SitePost";
import type { HumanCheckAnswer } from "./HumanCheckAnswer";
import type { SessionTokenStore } from "./SessionTokenStore";

export type SiteStoreOptions = {
  readonly post: SitePost;
  readonly tokens: SessionTokenStore;
  readonly followPlayersOnline: FollowPlayersOnline;
  readonly askHumanCheck: () => Promise<HumanCheckAnswer>;
};
