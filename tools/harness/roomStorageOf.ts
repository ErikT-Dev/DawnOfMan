import type { TestHarness } from "wrangler";
import type { SiteBindings } from "./SiteBindings.ts";

type RoomStorage = {
  readonly exec: (
    query: string,
    ...values: ReadonlyArray<string | number>
  ) => Promise<ReadonlyArray<unknown>>;
};

export async function roomStorageOf(server: TestHarness, roomId: string): Promise<RoomStorage> {
  return server.getWorker<SiteBindings>().getDurableObjectStorage("ROOMS", { name: roomId });
}
