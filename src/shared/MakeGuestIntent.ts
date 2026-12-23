export type MakeGuestIntent = {
  readonly type: "make_guest";
  readonly protocolVersion: number;
  readonly username: string;
  readonly humanCheck?: string;
};
