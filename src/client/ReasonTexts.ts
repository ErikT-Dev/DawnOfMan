import type { RefusalReason } from "../shared/RefusalReason";

export type ReasonTexts = Readonly<Partial<Record<RefusalReason, string>>>;
