import type { MessageEnvelope } from "./MessageEnvelope";

export type JoinRoomIntent = MessageEnvelope & {
  readonly type: "join_room";
  readonly code: string;
};
