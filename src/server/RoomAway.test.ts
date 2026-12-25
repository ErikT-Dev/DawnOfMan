import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "../shared/AccountId";
import { roomConnectionRequest } from "./roomConnectionRequest";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";

const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");

const AWAY_VIEW_SCHEMA = v.object({
  type: v.literal("view"),
  view: v.object({
    stateVersion: v.number(),
    tribes: v.array(v.object({ seat: v.number(), isAway: v.boolean() })),
  }),
});

type RoomListener = {
  readonly received: unknown[];
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
  readonly close: () => void;
};

function tokenOf(account: AccountId): SessionToken {
  return v.parse(SESSION_TOKEN_SCHEMA, `${account}-away-token`);
}

async function listenAs(name: string, account: AccountId): Promise<RoomListener> {
  const token = tokenOf(account);
  const response = await env.ROOMS.getByName(name).fetch(roomConnectionRequest(account, token));
  const socket = response.webSocket;
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const received: unknown[] = [];
  socket.addEventListener("message", (event) => {
    received.push(JSON.parse(String(event.data)));
  });
  const closed = new Promise<number>((resolve) => {
    socket.addEventListener("close", (event) => {
      resolve(event.code);
    });
  });
  socket.accept();
  return {
    received,
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
    closed,
    close: () => {
      socket.close(1000, "done");
    },
  };
}

type AwayState = { readonly stateVersion: number; readonly awaySeats: ReadonlyArray<number> };

function awayStatesOf(listener: RoomListener): ReadonlyArray<AwayState> {
  return listener.received.flatMap((message) => {
    const parsed = v.safeParse(AWAY_VIEW_SCHEMA, message);
    return parsed.success
      ? [
          {
            stateVersion: parsed.output.view.stateVersion,
            awaySeats: parsed.output.view.tribes
              .filter(({ isAway }) => isAway)
              .map(({ seat }) => seat),
          },
        ]
      : [];
  });
}

async function seatOf(room: string, account: AccountId): Promise<number> {
  const seats = await env.ROOMS.getByName(room).startMatch([ANN, BOB]);
  return seats.find((seat) => seat.account === account)?.seat ?? 0;
}

describe("Room away players", () => {
  it("shows every player who is not connected, without a new state version", async () => {
    const bobSeat = await seatOf("away-marks", BOB);
    const ann = await listenAs("away-marks", ANN);
    const bob = await listenAs("away-marks", BOB);

    bob.close();

    await vi.waitFor(() => {
      expect(awayStatesOf(ann)).toHaveLength(3);
    });
    expect(awayStatesOf(ann)).toEqual([
      { stateVersion: 1, awaySeats: [bobSeat] },
      { stateVersion: 1, awaySeats: [] },
      { stateVersion: 1, awaySeats: [bobSeat] },
    ]);
  });

  it("moves a player to the tab they opened last without showing them away", async () => {
    await seatOf("away-second-tab", BOB);
    const bob = await listenAs("away-second-tab", BOB);
    const first = await listenAs("away-second-tab", ANN);
    const second = await listenAs("away-second-tab", ANN);

    expect(await first.closed).toBe(4004);
    first.close();
    await expect
      .poll(async () => env.ROOMS.getByName("away-second-tab").connectedAccounts())
      .toHaveLength(2);
    second.send({ type: "resync" });

    await vi.waitFor(() => {
      expect(awayStatesOf(second)).toHaveLength(2);
    });
    expect(awayStatesOf(second).map(({ awaySeats }) => awaySeats)).toEqual([[], []]);
    expect(awayStatesOf(bob).map(({ awaySeats }) => awaySeats.length)).toEqual([1, 0]);
  });

  it("shows a player whose login ended as away at once", async () => {
    const bobSeat = await seatOf("away-logged-out", BOB);
    const ann = await listenAs("away-logged-out", ANN);
    await listenAs("away-logged-out", BOB);

    await env.ROOMS.getByName("away-logged-out").endLogin(BOB, tokenOf(BOB));

    await vi.waitFor(() => {
      expect(awayStatesOf(ann)).toHaveLength(3);
    });
    expect(awayStatesOf(ann).at(-1)).toEqual({ stateVersion: 1, awaySeats: [bobSeat] });
    expect(await env.ROOMS.getByName("away-logged-out").connectedAccounts()).toEqual([ANN]);
  });
});
