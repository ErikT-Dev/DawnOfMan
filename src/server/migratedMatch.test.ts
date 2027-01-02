import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { loadSavedMatch } from "./loadSavedMatch";
import { readStoredJson } from "./readStoredJson";
import type { SavedMatch } from "./SavedMatch";
import { acceptAll } from "./testing/acceptAll";
import { answerInTab } from "./testing/answerInTab";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { endOfMatchIn } from "./testing/endOfMatchIn";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import type { OldSave } from "./testing/OldSave";
import type { RoomTab } from "./testing/RoomTab";
import { roomTabOf } from "./testing/roomTabOf";
import { runningMatchOf } from "./testing/runningMatchOf";
import MATCH_BEFORE_UNDO from "./testing/RUNNING_MATCH_BEFORE_UNDO.json";
import RUNNING_MATCH from "./testing/RUNNING_MATCH_OF_VERSION_9.json";
import SAVED_GAME from "./testing/SAVED_GAME_OF_VERSION_9.json";
import type { SavedGame } from "./testing/SavedGame";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { savedStateOf } from "./testing/savedStateOf";
import { wakeWithSave } from "./testing/wakeWithSave";

type OldTribe = {
  readonly units: ReadonlyArray<object>;
  readonly settlements: ReadonlyArray<object>;
};

const PIECES_SCHEMA = v.array(v.looseObject({}));

const OLD_STATE_SCHEMA: v.GenericSchema<
  unknown,
  { readonly game: { readonly tribes: ReadonlyArray<OldTribe> } }
> = v.object({
  game: v.object({
    tribes: v.array(v.object({ units: PIECES_SCHEMA, settlements: PIECES_SCHEMA })),
  }),
});

const VIEW_SCHEMA = v.object({
  type: v.literal("view"),
  view: v.object({ seat: v.number(), turn: v.number(), stateVersion: v.number() }),
});

type ShownView = v.InferOutput<typeof VIEW_SCHEMA>["view"];

const STARTING_ORDER = { units: [1, 2], settlements: [3], pieceOrder: [1, 2, 3], nextPieceId: 4 };

async function loadedMatch(id: string): Promise<SavedMatch | null> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
    loadSavedMatch(storage.sql),
  );
}

async function startingOrdersIn(id: string): Promise<ReadonlyArray<unknown>> {
  return (await savedStateOf(id)).game.tribes.map(
    ({ units, settlements, pieceOrder, nextPieceId }) => ({
      units: units.map((unit) => unit.id),
      settlements: settlements.map((settlement) => settlement.id),
      pieceOrder,
      nextPieceId,
    }),
  );
}

function piecesOf(tribes: ReadonlyArray<OldTribe>): ReadonlyArray<unknown> {
  return tribes.map(({ units, settlements }) =>
    [...units, ...settlements].map((piece) => ({ ...piece, id: undefined })),
  );
}

function oldPiecesIn(save: OldSave): ReadonlyArray<unknown> {
  return piecesOf(readStoredJson(save.savedMatch.state, OLD_STATE_SCHEMA).game.tribes);
}

async function openTab(code: string, token: string): Promise<RoomTab> {
  const { webSocket: socket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const tab = roomTabOf(socket, token);
  socket.accept();
  return tab;
}

async function shownIn(tab: RoomTab): Promise<ShownView> {
  await expect.poll(() => tab.received.some((message) => v.is(VIEW_SCHEMA, message))).toBe(true);
  return v.parse(
    VIEW_SCHEMA,
    tab.received.find((message) => v.is(VIEW_SCHEMA, message)),
  ).view;
}

async function answersToTurnPlayer(
  { id, code, tokens }: SavedGame,
  messages: ReadonlyArray<Readonly<Record<string, unknown>>>,
): Promise<ReadonlyArray<unknown>> {
  const answers: unknown[] = [];
  for (const token of tokens) {
    const tab = await openTab(code, token);
    const { seat, turn, stateVersion } = await shownIn(tab);
    if (seat === turn && answers.length === 0) {
      for (const [index, message] of messages.entries()) {
        answers.push(await answerInTab(tab, { ...message, stateVersion: stateVersion + index }));
      }
    }
    tab.close();
    await expect.poll(async () => env.ROOMS.getByName(id).connectedAccounts()).toEqual([]);
  }
  return answers;
}

async function endTurnIn(game: SavedGame): Promise<ReadonlyArray<unknown>> {
  return answersToTurnPlayer(game, [{ type: "end_turn" }]);
}

async function exportedFrom(id: string): Promise<unknown> {
  return readStoredJson((await env.ROOMS.getByName(id).replay()) ?? "null", v.unknown());
}

describe("a match saved as version 9", () => {
  it("goes on when it was running, with the starting order of each tribe", async () => {
    const match = await runningMatchOf(["Older1", "Older2"]);
    const { id } = match;

    await wakeWithSave(id, RUNNING_MATCH);

    expect(await startingOrdersIn(id)).toEqual([STARTING_ORDER, STARTING_ORDER]);
    expect(piecesOf((await savedStateOf(id)).game.tribes)).toEqual(oldPiecesIn(RUNNING_MATCH));
    const loaded = await loadedMatch(id);
    expect(loaded).toMatchObject({ schemaVersion: 10, setup: { migratedFrom: 9 } });
    expect(loaded?.actionLog.map(({ action }) => action)).toContainEqual(
      expect.objectContaining({ type: "discover", techs: ["Metal Money", "Currency"] }),
    );

    expect(await endTurnIn(match)).toMatchObject([{ type: "accepted" }]);
    expect((await loadedMatch(id))?.actionLog).toHaveLength(RUNNING_MATCH.actionLog.length + 1);

    const played = await loadedMatch(id);
    await evictDurableObject(env.ROOMS.getByName(id));
    await env.ROOMS.getByName(id).connectedAccounts();
    expect(await loadedMatch(id)).toEqual(played);

    await closeWhileAway(id);
    expect(await savedRoomRow(id)).toMatchObject({ state: "saved", inRoom: 0 });
  });

  it("can be continued when it was a saved game", async () => {
    const game = await savedGameOf(["OlderSaved1", "OlderSaved2"]);

    await wakeWithSave(game.id, SAVED_GAME);

    expect(await startingOrdersIn(game.id)).toEqual([STARTING_ORDER, STARTING_ORDER]);
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved", inRoom: 0 });
    await continueAll(game);
    await acceptAll(game.tokens);
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "running", inRoom: 2 });
    expect(await endTurnIn(game)).toMatchObject([{ type: "accepted" }]);
  });

  it("is not called replayable, as a match of the present version is", async () => {
    const { id } = await runningMatchOf(["OlderLog1", "OlderLog2"]);
    expect(await exportedFrom(id)).toMatchObject({ schemaVersion: 10, isReplayable: true });

    await wakeWithSave(id, RUNNING_MATCH);

    expect(await exportedFrom(id)).toMatchObject({ schemaVersion: 10, isReplayable: false });
  });

  it("keeps its one replay record when it had already ended", async () => {
    const { id } = await matchEndedOnWaking("OlderEnded1", "OlderEnded2");
    const endedAt = await endOfMatchIn(id);
    const stub = env.ROOMS.getByName(id);
    await runInDurableObject(stub, (instance, { storage }) => {
      storage.sql.exec("UPDATE saved_match SET schema_version = 9");
      storage.sql.exec("UPDATE match_replays SET schema_version = 9");
    });
    await evictDurableObject(stub);

    await stub.refresh();

    expect(await endOfMatchIn(id)).toBe(endedAt);
    const kept = await runInDurableObject(stub, (instance, { storage }) =>
      storage.sql.exec("SELECT schema_version AS version FROM match_replays").toArray(),
    );
    expect(kept).toEqual([{ version: 9 }]);
    expect(await exportedFrom(id)).toMatchObject({ isReplayable: false });
  });
});

describe("a match saved in the middle of a turn before Undo was there", () => {
  it("goes on, and Undo takes back the actions made from then on", async () => {
    const match = await runningMatchOf(["BeforeUndo1", "BeforeUndo2"]);
    await wakeWithSave(match.id, MATCH_BEFORE_UNDO);
    const before = (await savedStateOf(match.id)).game;
    expect(MATCH_BEFORE_UNDO.savedMatch.state).not.toContain("undoRecord");
    expect(before.undoRecord).toEqual({ steps: [], stopReason: null, takenBackCount: 0 });

    const answers = await answersToTurnPlayer(match, [
      { type: "move", from: "4,-5", to: "3,-4" },
      { type: "undo" },
      { type: "undo" },
    ]);

    expect(answers).toMatchObject([
      { type: "accepted" },
      { type: "accepted" },
      { type: "rejected", reason: "nothing_to_undo" },
    ]);
    const after = (await savedStateOf(match.id)).game;
    expect(after.tribes).toEqual(before.tribes);
    expect(after.hexes).toEqual(before.hexes);
    expect(after.undoRecord).toEqual({ steps: [], stopReason: null, takenBackCount: 1 });
    const loaded = await loadedMatch(match.id);
    expect(loaded?.actionLog.slice(-2).map(({ action }) => action.type)).toEqual(["move", "undo"]);
    expect(await exportedFrom(match.id)).toMatchObject({ schemaVersion: 10, isReplayable: true });
  });
});
