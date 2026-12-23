import type { SiteEnvelope } from "./SiteEnvelope";

export type ChangeUsernameIntent = SiteEnvelope & {
  readonly type: "change_username";
  readonly username: string;
};
