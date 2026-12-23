import type { EmailKind } from "../../src/server/EmailKind.ts";

export type SentEmail = {
  readonly by: string | null;
  readonly to: string;
  readonly kind: EmailKind;
  readonly linkToken: string | null;
};
