import { createSeededRng } from "../../src/rules/createSeededRng.ts";
import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../../src/shared/ACCOUNT_ID_SCHEMA.ts";
import type { AccountId } from "../../src/shared/AccountId.ts";
import { createRoomMatch } from "../../src/server/createRoomMatch.ts";
import { saveNewMatch } from "../../src/server/saveNewMatch.ts";
import { startRoomMatch } from "../../src/server/startRoomMatch.ts";
import { createMemoryRoomStorage } from "./createMemoryRoomStorage.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { startStateFor } from "./startStateFor.ts";
import { CloseVotes } from "../../src/server/CloseVotes.ts";
import { NO_ACTION_TALLY } from "./NO_ACTION_TALLY.ts";
import { NO_CARD_TALLY } from "./NO_CARD_TALLY.ts";
import { NO_TIME_TALLY } from "./NO_TIME_TALLY.ts";

const CLOSING_SEED_SHIFT = 1_000_000;
const REORDER_SEED_SHIFT = 2_000_000;
const UNDO_SEED_SHIFT = 3_000_000;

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
  const { setup } = startRoomMatch(accounts, options.seed, 0);
  const room = createRoomMatch(
    startStateFor(options.players, options.seed, options.start),
    setup.seats,
  );
  const storage = createMemoryRoomStorage();
  saveNewMatch(storage.sql, options.seed, setup, {
    game: room.state,
    players: room.players,
    dayActions: room.dayActions,
  });
  return {
    options,
    storage,
    tokens,
    heldViews: new Map(),
    lastActionMessages: new Map(),
    stepLog: [],
    actionMilliseconds: [],
    leavingRng: createSeededRng(options.seed),
    closingRng: createSeededRng(options.seed + CLOSING_SEED_SHIFT),
    reorderRng: createSeededRng(options.seed + REORDER_SEED_SHIFT),
    undoRng: createSeededRng(options.seed + UNDO_SEED_SHIFT),
    typesTakenBack: [],
    closeVotes: new CloseVotes(storage.sql),
    memory: { room, actionCount: 0 },
    turnMoments: [],
    lastTakenBack: undefined,
    undosLeft: 0,
    replay: { state: startStateFor(options.players, options.seed, options.start), actions: 0 },
    rejected: 0,
    tally: NO_ACTION_TALLY,
    cardTally: NO_CARD_TALLY,
    mostRowsWritten: 0,
    largestStateRowBytes: storage.stateRowBytes(),
    now: 0,
    alarmAt: null,
    lastWakeAt: null,
    timeTally: NO_TIME_TALLY,
  };
}
