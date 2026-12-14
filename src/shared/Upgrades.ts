import type { UpgradeKind } from "./UpgradeKind";

export type Upgrades = Readonly<Record<UpgradeKind, number>>;
