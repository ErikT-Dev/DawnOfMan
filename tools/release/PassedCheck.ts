export type PassedCheck =
  | { readonly kind: "found"; readonly commit: string }
  | { readonly kind: "none" }
  | { readonly kind: "no_answer" };
