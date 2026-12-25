import { render } from "@testing-library/react";
import { vi } from "vitest";
import { sampleRoom } from "../../hosts/testing/sampleRoom";
import type { PublicRoomPlayerView } from "../../shared/PublicRoomPlayerView";
import type { RoomPlayerView } from "../../shared/RoomPlayerView";
import { accountIdFor } from "../../shared/testing/accountIdFor";
import { FakeGameRooms } from "./FakeGameRooms";
import { GameScreenInRoom } from "./GameScreenInRoom";

const GAME_SCREEN_PLAYERS: ReadonlyArray<PublicRoomPlayerView> = [
  {
    account: accountIdFor("Ann"),
    username: "Ann",
    icon: { picture: "owl", color: "#ffffff", background: "#1a1a1a" },
  },
  {
    account: accountIdFor("Bob"),
    username: "Bob",
    icon: { picture: "frog", color: "#102010", background: "#90ee90" },
  },
];

export function openGameScreen(
  rooms = new FakeGameRooms(),
  reload = vi.fn(),
  players: ReadonlyArray<RoomPlayerView> = [],
): ReturnType<typeof render> {
  return render(
    <GameScreenInRoom
      isGuest
      room={{ ...sampleRoom("running"), players, matchPlayers: GAME_SCREEN_PLAYERS }}
      steps={{
        isSending: false,
        leaveRoom: vi.fn(),
        leaveMatch: vi.fn(),
        callCloseVote: vi.fn(),
        answerCloseVote: vi.fn(),
      }}
      parts={rooms.parts}
      matchRecord={null}
      onReload={reload}
    />,
  );
}
