import type { SiteEnvelope } from "./SiteEnvelope";

export type SignUpIntent = SiteEnvelope & {
  readonly type: "sign_up";
  readonly username?: string;
  readonly email: string;
  readonly password: string;
  readonly humanCheck?: string;
};
