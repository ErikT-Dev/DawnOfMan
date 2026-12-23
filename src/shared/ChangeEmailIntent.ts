import type { SiteEnvelope } from "./SiteEnvelope";

export type ChangeEmailIntent = SiteEnvelope & {
  readonly type: "change_email";
  readonly email: string;
  readonly humanCheck?: string;
};
