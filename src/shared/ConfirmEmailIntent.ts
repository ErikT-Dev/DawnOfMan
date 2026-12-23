export type ConfirmEmailIntent = {
  readonly type: "confirm_email";
  readonly protocolVersion: number;
  readonly linkToken: string;
};
