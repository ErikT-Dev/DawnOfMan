export type PathProtection =
  | { readonly kind: "free" }
  | { readonly kind: "deny"; readonly reason: string }
  | { readonly kind: "ask"; readonly reason: string };
