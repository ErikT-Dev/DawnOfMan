import type { SessionToken } from "../shared/SessionToken";
import type { SiteListListeners } from "./SiteListListeners";

export type FollowSiteLists = (
  token: SessionToken | null,
  listeners: SiteListListeners,
) => () => void;
