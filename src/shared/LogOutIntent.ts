import type { SiteEnvelope } from "./SiteEnvelope";

export type LogOutIntent = SiteEnvelope & {
  readonly type: "log_out";
};
