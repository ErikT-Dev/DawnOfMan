import type { UpkeepPayment } from "./UpkeepPayment";

export type UpkeepCost = Readonly<Record<UpkeepPayment, number>>;
