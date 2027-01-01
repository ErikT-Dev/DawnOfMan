export type ChangeOrderIntent = {
  readonly type: "change_order";
  readonly order: ReadonlyArray<number>;
};
