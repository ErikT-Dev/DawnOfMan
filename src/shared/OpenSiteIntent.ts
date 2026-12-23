import type { SiteEnvelope } from "./SiteEnvelope";

export type OpenSiteIntent = SiteEnvelope & {
  readonly type: "open_site";
};
