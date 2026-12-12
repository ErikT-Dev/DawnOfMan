import type { RoomStub } from "./RoomStub.ts";

export type RoomNamespace = {
  readonly getByName: (name: string) => RoomStub;
};
