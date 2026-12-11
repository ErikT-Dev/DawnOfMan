import type { GameHostBench } from "./GameHostBench";

export type GameHostContractCase = {
  readonly name: string;
  readonly check: (bench: GameHostBench) => void;
};
