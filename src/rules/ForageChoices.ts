import type { ForageIntent } from "../shared/ForageIntent";

export type ForageChoices = Pick<ForageIntent, "makeRoom" | "choice">;
