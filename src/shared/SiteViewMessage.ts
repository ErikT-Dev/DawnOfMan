import type { SiteView } from "./SiteView";

export type SiteViewMessage = {
  readonly type: "site_view";
  readonly protocolVersion: number;
  readonly view: SiteView;
};
