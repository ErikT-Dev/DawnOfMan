import type { Tribe } from "./Tribe";

export type TribePieces = Pick<Tribe, "units" | "settlements" | "pieceOrder" | "nextPieceId">;
