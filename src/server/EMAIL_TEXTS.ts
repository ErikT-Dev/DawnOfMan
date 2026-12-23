import type { EmailKind } from "./EmailKind";

type EmailText = {
  readonly subject: string;
  readonly beforeLink: string;
  readonly afterLink: string;
};

export const EMAIL_TEXTS: Readonly<Record<EmailKind, EmailText>> = {
  confirm: {
    subject: "Confirm your email address for Dawn of Man",
    beforeLink:
      "This address was entered for an account on Dawn of Man. Open this link to confirm that it is yours:",
    afterLink:
      "The link works once, for 24 hours. If you did not enter this address, ignore this email.",
  },
  in_use: {
    subject: "Your email address is already in use on Dawn of Man",
    beforeLink:
      "This address was entered for an account on Dawn of Man, but another account has already confirmed it. If that account is yours, log in to it here:",
    afterLink: "If you did not enter this address, ignore this email. Nothing has changed.",
  },
  reset: {
    subject: "Set a new password for Dawn of Man",
    beforeLink:
      "Someone asked for a new password for your account on Dawn of Man. Open this link to choose one:",
    afterLink:
      "The link works once, for 1 hour. If you did not ask for it, ignore this email. Your password stays as it is.",
  },
};
