import type { Colour } from "./Colour";

export type PanelText = {
  readonly text: string;
  readonly colour: Colour;
  readonly layersOnPanel: ReadonlyArray<Colour>;
};
