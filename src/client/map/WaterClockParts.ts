export type WaterClockParts = {
  readonly requestFrame: (step: (nowMs: number) => void) => number;
  readonly cancelFrame: (handle: number) => void;
  readonly isPageHidden: () => boolean;
  readonly onTick: (seconds: number) => void;
};
