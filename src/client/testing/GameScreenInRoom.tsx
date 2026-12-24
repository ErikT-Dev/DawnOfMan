import type { ComponentProps, ReactElement } from "react";
import { vi } from "vitest";
import { GameScreen } from "../GameScreen";
import type { RoomWatch } from "../RoomWatch";
import { useOpenGameStore } from "../useOpenGameStore";
import { ANN_TOKEN } from "./FakeSite";
import { siteViewOf } from "./siteViewOf";

type Props = Omit<ComponentProps<typeof GameScreen>, "store">;

const { room: ROOM } = siteViewOf("Ann", {});

const IDLE_WATCH: RoomWatch = {
  endLogin: vi.fn(),
  checkLogin: vi.fn(),
  followRoom: vi.fn(),
  loseRoomConnection: vi.fn(),
  pauseRoom: vi.fn(),
  leaveRoom: vi.fn(),
};

export function GameScreenInRoom(props: Props): ReactElement {
  const store = useOpenGameStore(props.parts.openGameHost, ROOM, ANN_TOKEN, IDLE_WATCH);
  return <GameScreen store={store} {...props} />;
}
