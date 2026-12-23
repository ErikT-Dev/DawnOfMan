export type ResetPasswordIntent = {
  readonly type: "reset_password";
  readonly protocolVersion: number;
  readonly linkToken: string;
  readonly password: string;
};
