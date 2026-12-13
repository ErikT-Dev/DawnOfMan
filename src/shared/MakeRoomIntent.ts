import type { Resource } from "./Resource";

export type MakeRoomIntent = {
  readonly type: "make_room";
  readonly makeRoom?: Resource;
};
