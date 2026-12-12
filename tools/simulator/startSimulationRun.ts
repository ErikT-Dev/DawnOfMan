import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../../src/server/ACCOUNT_ID_SCHEMA.ts";
import type { AccountId } from "../../src/server/AccountId.ts";
import { saveNewMatch } from "../../src/server/saveNewMatch.ts";
import { startRoomMatch } from "../../src/server/startRoomMatch.ts";
import { createMemoryRoomStorage } from "./createMemoryRoomStorage.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import type { SimulationRun } from "./SimulationRun.ts";

function tokenOfPlayer(seed: number, index: number): string {
  return `simulated-token-${String(seed)}-${String(index)}`;
}

export function startSimulationRun(options: SimulationOptions): SimulationRun {
  const accounts = [...Array(options.players).keys()].map((index) =>
    v.parse(ACCOUNT_ID_SCHEMA, `simulated-account-${String(index)}`),
  );
  const tokens = new Map<string, AccountId>(
    accounts.map((account, index) => [tokenOfPlayer(options.seed, index), account]),
  );
  const { setup, room } = startRoomMatch(accounts, options.seed);
  const storage = createMemoryRoomStorage();
  saveNewMatch(storage.sql, options.seed, setup, { game: room.state, players: room.players });
  return {
    options,
    storage,
    tokens,
    heldViews: new Map(),
    lastActionMessages: new Map(),
    stepLog: [],
    actionMilliseconds: [],
    memory: { room, actionCount: 0 },
    rejected: 0,
    mostRowsWritten: 0,
    largestStateRowBytes: storage.stateRowBytes(),
  };
}
