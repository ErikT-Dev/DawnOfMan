import type { SessionToken } from "./SessionToken";
import type { SiteView } from "./SiteView";

export type GuestMadeMessage = {
  readonly type: "guest_made";
  readonly protocolVersion: number;
  readonly token: SessionToken;
  readonly view: SiteView;
};
