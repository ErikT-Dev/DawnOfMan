export type TechPicks = {
  readonly picked: ReadonlyArray<string>;
  readonly choices: Readonly<Record<string, string>>;
  readonly toggle: (tech: string) => void;
  readonly choose: (tech: string, option: string) => void;
  readonly clear: () => void;
};
