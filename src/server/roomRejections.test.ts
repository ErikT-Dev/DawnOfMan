import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { attachmentOf } from "./attachmentOf";
import { roomConnectionRequest } from "./roomConnectionRequest";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";
import { alarmOf } from "./testing/alarmOf";
import { waitingRoom } from "./testing/waitingRoom";

const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");
const TOKEN = v.parse(SESSION_TOKEN_SCHEMA, "ann-token");

type NoisyTab = {
  readonly received: ReadonlyArray<string>;
  readonly closeCodes: ReadonlyArray<number>;
  readonly send: (raw: string) => void;
};

async function openTab(room: string, account = ANN): Promise<NoisyTab> {
  const stub = env.ROOMS.getByName(room);
  const { webSocket: socket } = await stub.fetch(roomConnectionRequest(account, TOKEN));
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const received: string[] = [];
  const closeCodes: number[] = [];
  socket.addEventListener("message", (event) => {
    received.push(String(event.data));
  });
  socket.addEventListener("close", (event) => {
    closeCodes.push(event.code);
  });
  socket.accept();
  await runInDurableObject(stub, async (instance, state) => state.storage.sync());
  return {
    received,
    closeCodes,
    send: (raw) => {
      socket.send(raw);
    },
  };
}

function rejectionsIn({ received }: NoisyTab): number {
  return received.filter((text) => text.includes('"malformed_message"')).length;
}

async function sendRefused(tab: NoisyTab, count: number): Promise<void> {
  const before = rejectionsIn(tab);
  for (let sent = 0; sent < count; sent += 1) {
    tab.send("{not json");
  }
  await expect.poll(() => rejectionsIn(tab)).toBe(before + count);
}

async function moveRejectionsBack(room: string, byMs: number): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(room), (instance, state) => {
    for (const connection of state.getWebSockets("ann")) {
      const attachment = attachmentOf(connection);
      connection.serializeAttachment({
        ...attachment,
        rejectedAt: attachment.rejectedAt.map((rejectedAt) => rejectedAt - byMs),
      });
    }
  });
}

describe("a connection whose messages are refused", () => {
  it("closes at the 30th within a minute, also when the room slept in between", async () => {
    const room = env.ROOMS.getByName("refused-30");
    await room.startMatch([ANN, BOB]);
    const tab = await openTab("refused-30");
    await sendRefused(tab, 29);
    await evictDurableObject(room, { webSockets: "hibernate" });
    expect(await room.connectedAccounts()).toEqual([ANN]);

    await sendRefused(tab, 1);

    await expect.poll(() => tab.closeCodes).toEqual([4005]);
    expect(await room.connectedAccounts()).toEqual([]);
    const again = await openTab("refused-30");
    again.send(JSON.stringify({ type: "resync", protocolVersion: PROTOCOL_VERSION, token: TOKEN }));
    await expect.poll(() => again.received.length).toBeGreaterThan(1);
    expect(again.closeCodes).toEqual([]);
  });

  it("stays open when the refused messages are spread over more than a minute", async () => {
    await env.ROOMS.getByName("refused-slowly").startMatch([ANN, BOB]);
    const tab = await openTab("refused-slowly");
    await sendRefused(tab, 29);
    await moveRejectionsBack("refused-slowly", 60_000);

    await sendRefused(tab, 29);

    expect(await env.ROOMS.getByName("refused-slowly").connectedAccounts()).toEqual([ANN]);
  });

  it("closes in a waiting room too and starts the player's 10 seconds away", async () => {
    await waitingRoom(3, ["Noisy1"]);
    const row = await env.DB.prepare(
      `SELECT rooms.id AS room, accounts.id AS account FROM rooms, accounts
       WHERE accounts.username = 'Noisy1' AND rooms.players LIKE '%' || accounts.id || '%'`,
    ).first();
    const room = String(row?.["room"]);
    const tab = await openTab(room, v.parse(ACCOUNT_ID_SCHEMA, row?.["account"]));
    expect(await alarmOf(room)).toBeNull();

    await sendRefused(tab, 30);

    await expect.poll(() => tab.closeCodes).toEqual([4005]);
    await expect.poll(async () => alarmOf(room)).not.toBeNull();
  });
});
