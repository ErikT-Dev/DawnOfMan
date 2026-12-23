import { render } from "@testing-library/react";
import { vi } from "vitest";
import type { PlayerIcon } from "../../shared/PlayerIcon";
import { GameScreen } from "../GameScreen";
import { ANN_TOKEN } from "./FakeSite";
import { FakeGameRooms } from "./FakeGameRooms";

const GAME_SCREEN_PLAYERS = ["Ann", "Bob"];

const GAME_SCREEN_ICONS: ReadonlyArray<PlayerIcon> = [
  { picture: "owl", color: "#ffffff", background: "#1a1a1a" },
  { picture: "frog", color: "#102010", background: "#90ee90" },
];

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
      playerIcons={GAME_SCREEN_ICONS}
      parts={rooms.parts}
      logins={{ endLogin: vi.fn(), checkLogin: vi.fn() }}
      onReload={reload}
    />,
  );
}
