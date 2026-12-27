import { CLIENT_MESSAGE_TYPES } from "../../src/shared/CLIENT_MESSAGE_TYPES.ts";

type ClientMessageType = (typeof CLIENT_MESSAGE_TYPES)[number];

type RoomMessageType = "send_chat" | "mute" | "unmute" | "ask_rematch" | "answer_rematch";

const ROOM_MESSAGE_TYPES: ReadonlyArray<ClientMessageType> = [
  "send_chat",
  "mute",
  "unmute",
  "ask_rematch",
  "answer_rematch",
] satisfies ReadonlyArray<RoomMessageType>;

const GAME_MESSAGE_TYPES = CLIENT_MESSAGE_TYPES.filter(
  (type): type is Exclude<ClientMessageType, RoomMessageType> => !ROOM_MESSAGE_TYPES.includes(type),
);

export const GAME_STEP_ACTIONS = [...GAME_MESSAGE_TYPES, "scout"] as const;
