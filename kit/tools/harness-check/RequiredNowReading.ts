import type { RequiredNow } from "./RequiredNow.ts";

export type RequiredNowReading =
  | { readonly isOk: true; readonly value: RequiredNow }
  | { readonly isOk: false; readonly error: ReadonlyArray<string> };
