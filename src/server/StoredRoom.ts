import type { RoomSize } from "../shared/RoomSize";
import type { RoomState } from "../shared/RoomState";
import type { AccountId } from "../shared/AccountId";
import type { RoomPlace } from "./RoomPlace";

export type StoredRoom = {
  readonly id: string;
  readonly code: string;
  readonly size: RoomSize;
  readonly isPublic: boolean;
  readonly state: RoomState | "saved";
  readonly players: ReadonlyArray<RoomPlace>;
  readonly accepted: ReadonlyArray<AccountId>;
  readonly matchPlayers: ReadonlyArray<RoomPlace> | null;
  readonly askedAt: number | null;
  readonly endedAt: number | null;
  readonly closedAt: number | null;
  readonly recordId: string | null;
  readonly isHeldBack: boolean;
};
