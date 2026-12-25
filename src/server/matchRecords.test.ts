import { runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { matchRecordOf } from "./matchRecordOf";
import { endMatchOnWaking } from "./testing/endMatchOnWaking";
import { endOfMatchIn } from "./testing/endOfMatchIn";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { matchRecordsOf } from "./testing/matchRecordsOf";
import { recordsKept } from "./testing/recordsKept";
import { runningMatchOf } from "./testing/runningMatchOf";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";
import { testRoomOf } from "./testing/testRoomOf";

const SECOND = 1000;

describe("the record of a match", () => {
  it("is kept once, also when the end of the match is noted again", async () => {
    const { id, names } = await matchEndedOnWaking("Once1", "Once2");
    const kept = await matchRecordsOf(names);
    expect(kept).toHaveLength(1);

    await env.DB.prepare("UPDATE rooms SET state = 'running' WHERE id = ?").bind(id).run();
    await env.ROOMS.getByName(id).refresh();

    expect(await savedRoomRow(id)).toMatchObject({ state: "ended" });
    expect(await matchRecordsOf(names)).toEqual(kept);
  });

  it("is kept when a saved game ends because one player is left, for both of them", async () => {
    const names = ["Alone1", "Alone2"];
    const { id, code, tokens } = await savedGameOf(names);
    const { players } = await savedStateOf(id);

    await sendAs(tokens[1] ?? "", "leave_match", { code });

    expect(await savedRoomRow(id)).toBeNull();
    const kept = await matchRecordsOf(names);
    expect(kept).toMatchObject([
      {
        inHistoriesOf: names,
        record: {
          endedAt: await endOfMatchIn(id),
          rounds: 1,
          players: [
            { result: "won", place: 1, leftInRound: null },
            { result: "left", place: 2, leftInRound: 1 },
          ],
        },
      },
    ]);
    for (const { seat, account } of players) {
      expect(JSON.stringify(kept)).toContain(JSON.stringify({ account, seat }).slice(1, -1));
    }
  });

  it("is not kept for a test match", async () => {
    const { id } = await testRoomOf("NoRecord", 2);
    const before = await recordsKept();

    await endMatchOnWaking(id);

    expect(await recordsKept()).toBe(before);
  });

  it("does not count the time the match was closed as played", async () => {
    const { id } = await runningMatchOf(["Played1", "Played2"]);

    const record = await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      const { startedAt } = matchRecordOf(storage.sql, 0);
      const closings = [
        ["close_match", 10],
        ["continue_match", 70],
        ["close_match", 100],
      ] as const;
      closings.forEach(([type, seconds], position) => {
        storage.sql.exec(
          "INSERT INTO action_log (seat, action_id, position, action) VALUES (1, ?, ?, ?)",
          `closing-${String(position)}`,
          position,
          JSON.stringify({ type, by: 1, receivedAt: startedAt + seconds * SECOND }),
        );
      });
      return matchRecordOf(storage.sql, startedAt + 500 * SECOND);
    });

    expect(record.endedAt - record.startedAt).toBe(500 * SECOND);
    expect(record.playedMs).toBe(40 * SECOND);
  });
});
