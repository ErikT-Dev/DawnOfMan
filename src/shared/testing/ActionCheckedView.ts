import type { OwnView } from "../OwnView";
import type { PlayerView } from "../PlayerView";

export type ActionCheckedView = Pick<PlayerView, "seat" | "tribes" | "cardRow"> & {
  readonly own: Pick<OwnView, "stealPrices" | "tileChoices">;
};
