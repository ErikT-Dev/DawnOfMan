import { CLIENT_MESSAGE_TYPES } from "../../src/shared/CLIENT_MESSAGE_TYPES.ts";

type ClientMessageType = (typeof CLIENT_MESSAGE_TYPES)[number];

export const GAME_STEP_ACTIONS = CLIENT_MESSAGE_TYPES.filter(
  (type): type is Exclude<ClientMessageType, "send_chat"> => type !== "send_chat",
);
