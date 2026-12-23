export type AccountPage =
  | { readonly kind: "sign_up" }
  | { readonly kind: "log_in" }
  | { readonly kind: "forgotten_password" }
  | { readonly kind: "email_confirmed" }
  | { readonly kind: "confirm_email"; readonly linkToken: string }
  | { readonly kind: "set_password"; readonly linkToken: string };
