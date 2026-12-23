export type VisitorViewMessage = {
  readonly type: "visitor_view";
  readonly protocolVersion: number;
  readonly suggestedUsername: string;
};
