export type BudgetStatus = {
  readonly id: string;
  readonly name: string;
  readonly limit: string;
  readonly isRequired: boolean;
  readonly measured: number | undefined;
  readonly measuredLimit: number | undefined;
  readonly status: "met" | "over" | "no check yet" | "checked elsewhere";
};
