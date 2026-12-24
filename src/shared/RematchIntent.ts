export type RematchIntent =
  | { readonly type: "ask_rematch" }
  | { readonly type: "answer_rematch"; readonly answer: "yes" | "no" };
