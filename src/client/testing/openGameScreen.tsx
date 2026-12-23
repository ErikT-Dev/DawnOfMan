import { render } from "@testing-library/react";
import { vi } from "vitest";
import { GameScreen } from "../GameScreen";
import { ANN_TOKEN } from "./FakeSite";
import { FakeGameRooms } from "./FakeGameRooms";

const GAME_SCREEN_PLAYERS = ["Ann", "Bob"];

export function openGameScreen(
  rooms = new FakeGameRooms(),
  reload = vi.fn(),
): ReturnType<typeof render> {
  return render(
    <GameScreen
      roomCode="ABCDEF"
      token={ANN_TOKEN}
      isGuest
      players={GAME_SCREEN_PLAYERS}
      parts={rooms.parts}
      onReload={reload}
    />,
  );
}
