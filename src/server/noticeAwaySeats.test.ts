import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { createRoomMatch } from "./createRoomMatch";
import { noticeAwaySeats } from "./noticeAwaySeats";
import type { RoomMatch } from "./RoomMatch";

const SERVER_TIME = 5_000;

function newRoom(): RoomMatch {
  return createRoomMatch(createMatch(2, 1, 0).state, [
    { seat: 1, account: v.parse(ACCOUNT_ID_SCHEMA, "ann") },
    { seat: 2, account: v.parse(ACCOUNT_ID_SCHEMA, "bob") },
  ]);
}

describe("noticeAwaySeats", () => {
  it("starts a match with no seat away until the room counts its connections", () => {
    expect(newRoom().awaySeats).toEqual([]);
  });

  it("sends every player a view that marks the away tribes, with the same state versions", () => {
    const room = newRoom();
    const { room: noticed, views } = noticeAwaySeats(room, [2], SERVER_TIME);

    expect(noticed.awaySeats).toEqual([2]);
    expect(noticed.players).toEqual(room.players);
    expect(noticed.state).toBe(room.state);
    expect(
      views.map(({ seat, message }) => [
        seat,
        message.serverTime,
        message.view.stateVersion,
        message.view.tribes.map((tribe) => [tribe.seat, tribe.isAway]),
      ]),
    ).toEqual([
      [
        1,
        SERVER_TIME,
        1,
        [
          [1, false],
          [2, true],
        ],
      ],
      [
        2,
        SERVER_TIME,
        1,
        [
          [1, false],
          [2, true],
        ],
      ],
    ]);
  });

  it("sends nothing when the same seats are away in another order", () => {
    const room = { ...newRoom(), awaySeats: [2, 1] as const };

    expect(noticeAwaySeats(room, [1, 2], SERVER_TIME)).toEqual({ room, views: [] });
  });
});
