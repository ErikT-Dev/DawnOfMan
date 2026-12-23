import type { SessionToken } from "./SessionToken";
import type { SiteView } from "./SiteView";

export type LoggedInMessage = {
  readonly type: "logged_in";
  readonly protocolVersion: number;
  readonly token: SessionToken;
  readonly view: SiteView;
};
