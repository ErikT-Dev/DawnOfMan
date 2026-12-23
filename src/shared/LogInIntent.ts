export type LogInIntent = {
  readonly type: "log_in";
  readonly protocolVersion: number;
  readonly usernameOrEmail: string;
  readonly password: string;
  readonly humanCheck?: string;
};
