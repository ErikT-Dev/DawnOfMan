export type TechPicks = {
  readonly picked: string | null;
  readonly option: string | undefined;
  readonly pick: (tech: string) => void;
  readonly choose: (option: string) => void;
  readonly clear: () => void;
};
