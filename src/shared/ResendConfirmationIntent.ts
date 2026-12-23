import type { SiteEnvelope } from "./SiteEnvelope";

export type ResendConfirmationIntent = SiteEnvelope & {
  readonly type: "resend_confirmation";
};
