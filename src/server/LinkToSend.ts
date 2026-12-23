import type { EmailKind } from "./EmailKind";

export type LinkToSend = {
  readonly kind: Exclude<EmailKind, "in_use">;
  readonly lastsMs: number;
  readonly siteAddress: string;
};
