import type { EmailKind } from "./EmailKind";

export type EmailToSend = {
  readonly to: string;
  readonly kind: EmailKind;
  readonly link: string;
};
