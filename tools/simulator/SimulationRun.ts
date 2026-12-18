import type { AccountId } from "../../src/server/AccountId.ts";
import type { RoomMemory } from "../../src/server/RoomMemory.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { CardTally } from "./CardTally.ts";
import type { ActionTally } from "./ActionTally.ts";
import type { MemoryRoomStorage } from "./MemoryRoomStorage.ts";
import type { SavedReplay } from "./SavedReplay.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";

export type SimulationRun = {
  readonly options: SimulationOptions;
  readonly storage: MemoryRoomStorage;
  readonly tokens: ReadonlyMap<string, AccountId>;
  readonly heldViews: Map<Seat, PlayerView>;
  readonly lastActionMessages: Map<Seat, string>;
  readonly stepLog: Array<string>;
  readonly actionMilliseconds: Array<number>;
  memory: RoomMemory;
  replay: SavedReplay;
  rejected: number;
  tally: ActionTally;
  cardTally: CardTally;
  mostRowsWritten: number;
  largestStateRowBytes: number;
};
