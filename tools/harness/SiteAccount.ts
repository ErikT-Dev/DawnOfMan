import type { RoomConnection } from "./RoomConnection.ts";

export type SiteAccount = {
  readonly name: string;
  readonly token: string | null;
  readonly cookie: string | null;
  readonly connection: RoomConnection | null;
  readonly deliveredFrom: number;
  readonly delivered: ReadonlyArray<string>;
};
