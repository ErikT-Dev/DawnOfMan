export type InvariantStatus = {
  readonly id: string;
  readonly name: string;
  readonly isRequired: boolean;
  readonly status: "holds" | "broken" | "no check yet";
  readonly problems: ReadonlyArray<string>;
};
