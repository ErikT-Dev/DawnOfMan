import type { ComponentType } from "react";
import type { GameHost } from "../shared/GameHost";
import type { SessionToken } from "../shared/SessionToken";
import type { FindPanelMemory } from "./FindPanelMemory";
import type { GameMapProps } from "./GameMapProps";

export type GameScreenParts = {
  readonly openGameHost: (roomCode: string, token: SessionToken) => GameHost;
  readonly GameMap: ComponentType<GameMapProps>;
  readonly findPanelMemory: FindPanelMemory;
};
