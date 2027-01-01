import type { OwnPiece } from "../../src/shared/OwnPiece.ts";

export type MessageSender = {
  readonly token: string;
  readonly actionId: string;
  readonly stateVersion: number;
  readonly pieces: ReadonlyArray<OwnPiece>;
};
