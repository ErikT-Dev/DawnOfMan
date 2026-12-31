import type { CSSProperties } from "react";

export type EventColours = CSSProperties &
  Readonly<Record<"--event-colour" | "--event-text-colour", string>>;
