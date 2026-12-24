import { render } from "@testing-library/react";
import { vi } from "vitest";
import type { PlayerIcon } from "../../shared/PlayerIcon";
import type { RoomPlayerView } from "../../shared/RoomPlayerView";
import { FakeGameRooms } from "./FakeGameRooms";
import { GameScreenInRoom } from "./GameScreenInRoom";

const GAME_SCREEN_PLAYERS = ["Ann", "Bob"];

const GAME_SCREEN_ICONS: ReadonlyArray<PlayerIcon> = [
  { picture: "owl", color: "#ffffff", background: "#1a1a1a" },
  { picture: "frog", color: "#102010", background: "#90ee90" },
];

export function openGameScreen(
  rooms = new FakeGameRooms(),
  reload = vi.fn(),
  chatPlayers: ReadonlyArray<RoomPlayerView> = [],
): ReturnType<typeof render> {
  return render(
    <GameScreenInRoom
      isGuest
      players={GAME_SCREEN_PLAYERS}
      playerIcons={GAME_SCREEN_ICONS}
      chatPlayers={chatPlayers}
      parts={rooms.parts}
      onReload={reload}
    />,
  );
}
