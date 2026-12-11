import type { RoomView } from "./RoomView";

export type SiteView = {
  readonly username: string;
  readonly isRegistered: boolean;
  readonly room: RoomView | null;
};
