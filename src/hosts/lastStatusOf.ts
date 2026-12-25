import type { ConnectionStatus } from "../shared/ConnectionStatus";
import { DAILY_LIMIT_CODE } from "../shared/DAILY_LIMIT_CODE";
import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import { MATCH_CLOSED_CODE } from "../shared/MATCH_CLOSED_CODE";
import { MATCH_START_LIMIT_CODE } from "../shared/MATCH_START_LIMIT_CODE";
import { OPENED_ELSEWHERE_CODE } from "../shared/OPENED_ELSEWHERE_CODE";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import { TOO_MANY_REJECTIONS_CODE } from "../shared/TOO_MANY_REJECTIONS_CODE";

export function lastStatusOf(closeCode: number): ConnectionStatus | null {
  switch (closeCode) {
    case LOGGED_OUT_CODE:
      return "logged_out";
    case LEFT_ROOM_CODE:
      return "left_room";
    case START_NOT_ACCEPTED_CODE:
      return "start_not_accepted";
    case DAILY_LIMIT_CODE:
      return "daily_limit_reached";
    case MATCH_START_LIMIT_CODE:
      return "match_start_limit";
    case MATCH_CLOSED_CODE:
      return "match_closed";
    case OPENED_ELSEWHERE_CODE:
      return "opened_elsewhere";
    case TOO_MANY_REJECTIONS_CODE:
      return "too_many_rejections";
    default:
      return null;
  }
}
