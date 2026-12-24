import type { SiteEnvelope } from "./SiteEnvelope";

export type LeaveMatchIntent = SiteEnvelope & {
  readonly type: "leave_match";
  readonly code: string;
};
