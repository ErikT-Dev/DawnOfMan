import type { ReasonCode } from "../shared/ReasonCode";
import { DAY_MS } from "./DAY_MS";
import type { ProfileChangeKind } from "./ProfileChangeKind";

type ProfileChangeLimit = {
  readonly most: number;
  readonly withinMs: number;
  readonly reason: ReasonCode;
};

export const PROFILE_CHANGE_LIMITS: Readonly<Record<ProfileChangeKind, ProfileChangeLimit>> = {
  username: { most: 4, withinMs: 7 * DAY_MS, reason: "username_change_too_soon" },
  icon: { most: 10, withinMs: DAY_MS, reason: "icon_change_too_soon" },
};
