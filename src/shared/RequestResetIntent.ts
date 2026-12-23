export type RequestResetIntent = {
  readonly type: "request_reset";
  readonly protocolVersion: number;
  readonly email: string;
  readonly humanCheck?: string;
};
