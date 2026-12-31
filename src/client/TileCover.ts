export type TileCover = {
  readonly isTileCovered: boolean;
  readonly uncoverTile: () => void;
  readonly uncoverTileUnlessChatIsOpen: () => void;
};
