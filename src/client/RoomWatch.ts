import type { RoomLoss } from "../shared/RoomLoss";
import type { RoomPause } from "../shared/RoomPause";
import type { RoomView } from "../shared/RoomView";
import type { SessionToken } from "../shared/SessionToken";

export type RoomWatch = {
  readonly endLogin: (token: SessionToken) => Promise<void>;
  readonly checkLogin: (token: SessionToken) => Promise<void>;
  readonly followRoom: (room: RoomView) => void;
  readonly loseRoomConnection: () => void;
  readonly pauseRoom: (code: string, pause: RoomPause) => void;
  readonly leaveRoom: (code: string, loss: RoomLoss) => Promise<void>;
};
