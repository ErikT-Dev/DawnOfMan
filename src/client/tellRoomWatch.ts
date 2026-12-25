import type { ConnectionStatus } from "../shared/ConnectionStatus";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { SessionToken } from "../shared/SessionToken";
import type { RoomWatch } from "./RoomWatch";

type FollowedRoom = {
  readonly code: string;
  readonly token: SessionToken;
};

function tellStatus(watch: RoomWatch, status: ConnectionStatus, room: FollowedRoom): void {
  if (status === "logged_out") {
    void watch.endLogin(room.token);
  } else if (
    status === "left_room" ||
    status === "start_not_accepted" ||
    status === "daily_limit_reached" ||
    status === "match_start_limit" ||
    status === "match_closed"
  ) {
    void watch.leaveRoom(room.code, status);
  } else if (status === "opened_elsewhere" || status === "too_many_rejections") {
    watch.pauseRoom(room.code, status);
  } else if (status !== "connected") {
    watch.loseRoomConnection();
  }
}

export function tellRoomWatch(watch: RoomWatch, event: GameHostEvent, room: FollowedRoom): void {
  if (event.type === "room") {
    watch.followRoom(event.room);
  } else if (event.type === "login_in_doubt") {
    void watch.checkLogin(room.token);
  } else if (event.type === "connection") {
    tellStatus(watch, event.status, room);
  }
}
