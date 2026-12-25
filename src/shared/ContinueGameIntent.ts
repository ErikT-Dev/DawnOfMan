import type { SiteEnvelope } from "./SiteEnvelope";

export type ContinueGameIntent = SiteEnvelope & {
  readonly type: "continue_game";
  readonly code: string;
};
