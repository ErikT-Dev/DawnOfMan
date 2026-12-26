import type { Colour } from "./Colour";

export type SlateText = {
  readonly text: string;
  readonly colour: Colour;
  readonly layersOnSlate: ReadonlyArray<Colour>;
};
