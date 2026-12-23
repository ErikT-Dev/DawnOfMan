import type { OwnEmail } from "../shared/OwnEmail";

export function waitingEmailOf(email: OwnEmail | null): string | null {
  if (email === null) {
    return null;
  }
  return email.pending ?? (email.isConfirmed ? null : email.address);
}
