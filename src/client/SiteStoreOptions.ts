import type { SitePost } from "../hosts/SitePost";
import type { SessionTokenStore } from "./SessionTokenStore";

export type SiteStoreOptions = {
  readonly post: SitePost;
  readonly tokens: SessionTokenStore;
};
