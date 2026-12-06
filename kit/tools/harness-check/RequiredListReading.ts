import type { RequiredList } from "./RequiredList.ts";

export type RequiredListReading =
  | { readonly isOk: true; readonly value: RequiredList }
  | { readonly isOk: false; readonly error: ReadonlyArray<string> };
