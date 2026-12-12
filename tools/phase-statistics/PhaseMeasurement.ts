export type PhaseMeasurement = {
  readonly activeMinutes: number;
  readonly helpers: number;
  readonly tokens: number;
  readonly cacheReadTokens: number;
  readonly outputTokens: number;
  readonly tokensByModel: Readonly<Record<string, number>>;
  readonly lastActivity: number;
};
