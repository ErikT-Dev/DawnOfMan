export type FindPanelMemory = {
  readonly isClosed: () => boolean;
  readonly keepClosed: (isClosed: boolean) => void;
};
