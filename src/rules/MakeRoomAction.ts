import type { MakeRoomIntent } from "../shared/MakeRoomIntent";
import type { Seat } from "../shared/Seat";

export type MakeRoomAction = MakeRoomIntent & {
  readonly by: Seat;
};
