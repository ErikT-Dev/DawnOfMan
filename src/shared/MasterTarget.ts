export type MasterTarget =
  | { readonly kind: "tech"; readonly tech: string }
  | { readonly kind: "card"; readonly card: number }
  | { readonly kind: "age"; readonly age: number };
