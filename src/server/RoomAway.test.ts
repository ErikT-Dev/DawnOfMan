import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "./AccountId";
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
  socket.accept();
  return {
    received,
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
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

  it("sends no new view when a second window of a connected player opens or closes", async () => {
    await seatOf("away-second-window", BOB);
    const ann = await listenAs("away-second-window", ANN);
    const second = await listenAs("away-second-window", ANN);

    second.close();
    ann.send({ type: "resync" });

    await vi.waitFor(() => {
      expect(awayStatesOf(ann)).toHaveLength(2);
    });
    expect(awayStatesOf(second)).toHaveLength(1);
    expect(awayStatesOf(ann).map(({ awaySeats }) => awaySeats.length)).toEqual([1, 1]);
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
