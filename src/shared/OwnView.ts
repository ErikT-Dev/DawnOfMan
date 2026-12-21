import type { OwnHexView } from "./OwnHexView";

export type OwnView = {
  readonly domesticationRange: number;
  readonly hexes: ReadonlyArray<OwnHexView>;
};
