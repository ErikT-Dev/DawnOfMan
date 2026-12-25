import type { SiteFailure } from "../hosts/SiteFailure";
import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PublicRoomView } from "../shared/PublicRoomView";
import type { ReasonCode } from "../shared/ReasonCode";
import type { RoomPause } from "../shared/RoomPause";
import type { SessionToken } from "../shared/SessionToken";
import type { SiteView } from "../shared/SiteView";
import type { RoomFarewell } from "./RoomFarewell";

export type SiteStoreState = {
  readonly token: SessionToken | null;
  readonly view: SiteView | null;
  readonly suggestedUsername: string | null;
  readonly playersOnline: ReadonlyArray<OnlinePlayerView> | null;
  readonly publicRooms: ReadonlyArray<PublicRoomView> | null;
  readonly isUnderMaintenance: boolean;
  readonly isOpening: boolean;
  readonly isSending: boolean;
  readonly rejection: ReasonCode | null;
  readonly roomClockOffsetMs: number;
  readonly roomFarewell: RoomFarewell | null;
  readonly roomPause: RoomPause | null;
  readonly failure: SiteFailure | null;
};
