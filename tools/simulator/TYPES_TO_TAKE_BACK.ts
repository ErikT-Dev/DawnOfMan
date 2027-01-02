import { CLIENT_MESSAGE_TYPES } from "../../src/shared/CLIENT_MESSAGE_TYPES.ts";

type ClientMessageType = (typeof CLIENT_MESSAGE_TYPES)[number];

const TYPES_NEVER_TAKEN_BACK = [
  "start_scouting",
  "uncover",
  "finish_scouting",
  "attack",
  "take_card",
  "steal_card",
  "make_room",
  "lose_unit",
  "escape",
  "change_order",
  "undo",
  "end_turn",
  "resync",
  "send_chat",
  "mute",
  "unmute",
  "ask_rematch",
  "answer_rematch",
] as const satisfies ReadonlyArray<ClientMessageType>;

type TypeToTakeBack = Exclude<ClientMessageType, (typeof TYPES_NEVER_TAKEN_BACK)[number]>;

function isTypeToTakeBack(type: ClientMessageType): type is TypeToTakeBack {
  return !TYPES_NEVER_TAKEN_BACK.some((never) => never === type);
}

export const TYPES_TO_TAKE_BACK: ReadonlyArray<TypeToTakeBack> =
  CLIENT_MESSAGE_TYPES.filter(isTypeToTakeBack);
