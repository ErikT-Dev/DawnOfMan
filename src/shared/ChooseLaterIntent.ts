export type ChooseLaterIntent = {
  readonly type: "choose_later";
  readonly tech: string;
  readonly choice: string;
};
