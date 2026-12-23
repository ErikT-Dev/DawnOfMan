export type HumanCheckAnswer =
  | { readonly kind: "passed"; readonly token: string }
  | { readonly kind: "failed" }
  | { readonly kind: "cancelled" };
