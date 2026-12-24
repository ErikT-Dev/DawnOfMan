import type { FollowSiteLists } from "../hosts/FollowSiteLists";
import type { SitePost } from "../hosts/SitePost";
import type { HumanCheckAnswer } from "./HumanCheckAnswer";
import type { SessionTokenStore } from "./SessionTokenStore";

export type SiteStoreOptions = {
  readonly post: SitePost;
  readonly tokens: SessionTokenStore;
  readonly followSiteLists: FollowSiteLists;
  readonly askHumanCheck: () => Promise<HumanCheckAnswer>;
};
