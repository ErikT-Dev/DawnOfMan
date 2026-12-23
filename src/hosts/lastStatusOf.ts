import type { ConnectionStatus } from "../shared/ConnectionStatus";
import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";

export function lastStatusOf(closeCode: number): ConnectionStatus | null {
  switch (closeCode) {
    case LOGGED_OUT_CODE:
      return "logged_out";
    case LEFT_ROOM_CODE:
      return "left_room";
    case START_NOT_ACCEPTED_CODE:
      return "start_not_accepted";
    default:
      return null;
  }
}
