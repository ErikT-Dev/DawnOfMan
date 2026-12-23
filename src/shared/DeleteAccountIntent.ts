import type { SiteEnvelope } from "./SiteEnvelope";

export type DeleteAccountIntent = SiteEnvelope & {
  readonly type: "delete_account";
  readonly password: string;
  readonly humanCheck?: string;
};
