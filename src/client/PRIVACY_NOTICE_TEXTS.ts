export const PRIVACY_NOTICE_TEXTS = {
  stored: [
    ["Your username, player icon and account", "to know who is playing."],
    [
      "Your email address, and a new one that waits to be confirmed",
      "for registered users, only to confirm it and to send password resets.",
    ],
    [
      "A one-way hash of your password",
      "for registered users, to check it when you log in. Never the password itself.",
    ],
    [
      "A one-way code for each browser you are logged in in, with its last day of use",
      "to keep you logged in.",
    ],
    [
      "The times of failed logins and of changes of your username and icon, and today's counts of emails, actions and match starts",
      "for the limits that protect the site.",
    ],
    [
      "Your matches",
      "their room chat and the players you muted there, their moves, for replays and saved games, and their match records.",
    ],
  ],
  keptFor: [
    ["An account", "until it is deleted. A guest account until 90 days without use."],
    ["A login", "until 90 days without use, or until you log out."],
    ["Failed logins", "15 minutes."],
    ["The times of username and icon changes", "7 days."],
    ["Daily counts", "2 days."],
    ["Emailed links", "until they expire."],
    ["A saved game", "until it is finished, or 60 days after it was last closed."],
    ["Room chat", "until the room is deleted."],
    ["The moves of a finished match", "30 days."],
    ["Match records", 'for good. They show "Deleted player" once the account is deleted.'],
  ],
  handledBy: [
    [
      "Cloudflare",
      "runs the site and the human check, which sees your IP address. Dawn of Man does not store it. Cloudflare keeps request logs for at most 3 days.",
    ],
    ["The email service", "sends the emails and sees your address."],
  ],
} as const;
