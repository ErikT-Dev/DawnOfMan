# Accounts

## 1. Accounts

- **AC1.1** Every player has an account with a unique username (AC2). There are two kinds:
  - A **guest user** has a username but no password, and plays only in the browser where the
    account was made.
  - A **registered user** has completed signup (AC1.3) and can log in from any browser.
- **AC1.2** A player who is not logged in is asked for a username when they first create or
  join a room. The field is prefilled with a randomly made name, such as "Swift River Hunter",
  that is free and at most 20 characters long, so it can be used as it is; the player can change
  it to any free username. This creates a guest user and needs the human check (AC1.12).
- **AC1.3** **Signing up:** a guest user can sign up at any time, also during a match. Signup
  asks for an email address and a password; the player keeps their username or changes it, and
  a change made here does not count toward AC2.4. The account becomes a registered user and
  keeps everything it has: its seat in a running match, its saved games (SV2) and its match
  history (HI2). A player who is not logged in can sign up directly, which makes a registered
  user at once, with a username as in AC1.2. Signup needs the human check.
  - An email address is at most 254 characters, with no spaces, exactly one "@", something
    before it, and a dot after it with something on both sides of the dot.
  - If the address is already confirmed on another account, signup looks exactly the same; only
    the email sent to the address says it is already in use. The address is kept on the new
    account as not confirmed.
- **AC1.4** **Confirming the email address:** after signup the player is sent a link to confirm
  their address. Until they confirm it they play and log in as normal, but cannot reset their
  password. They can ask for the link again without the human check. If an email cannot be sent,
  signup still succeeds. The notices after signup and after a password-reset request say to
  look in the spam folder too. The one after a reset request also says that the email comes only
  if an account has confirmed the address, and what to do when none comes.
- **AC1.5** **Logging in:** a registered user logs in with their username or email address and
  their password. An email address finds the account that confirmed it, or while none has, the
  account that entered it first. A failed login says only that the login failed, whether the
  account exists or not. A guest user who wants to log in to another account logs out first.
- **AC1.6** A password is 8 to 64 characters.
- **AC1.7** **Forgotten password:** a registered user with a confirmed address can ask for a reset
  link, with the human check. Every valid address gets the same answer, equally fast, whether an
  account has confirmed it or not; the email goes only to a confirmed one. The link sets a new password, ends every login of the account, clears
  its failed logins (AC1.13) and logs the player in in that browser.
- **AC1.8** An email address is used only to confirm it and to send password resets. Email
  addresses are never shown to other players.
- **AC1.9** **Email limits:** at most 3 emails a day are sent for each account and at most 3 a day
  to each address, counting every kind of email together, with addresses compared as in AC1.11.
  An action whose email would go over a limit is refused with `email_limit_reached` and changes
  nothing; the site-wide cap (RM7.5) is refused with `site_daily_cap`. An email that could not be
  sent does not count. A password-reset request over the limit of the account or address, or
  whose email could not be sent, sends nothing and gets the usual answer (AC1.7); the site-wide
  cap is told for every address. The count for an address stays when an account is deleted.
- **AC1.10** **Changing the email address:** a registered user can change their address, with the
  human check. The new address must be confirmed; until then the old one stays on the account. A
  newer change replaces a pending one. Changing to an address confirmed on another account looks
  the same, and the email says it is already in use. Changing to the address the account already
  confirmed changes nothing and sends nothing.
- **AC1.11** **One account per address:** the first account to confirm an address keeps it, and
  the address is removed from any other account that entered it. Two addresses are the same if
  they differ only in capital letters or in a part starting with "+" just before the "@";
  `googlemail.com` counts as `gmail.com`, and for those addresses dots before the "@" are
  ignored too.
- **AC1.12** **Human check:** a check that the player is a person (Cloudflare Turnstile) is shown
  when a guest user is made, when a room is created (RM1.2), on signup, email changes and
  password-reset requests, and after failed logins (AC1.13).
- **AC1.13** **Failed logins:** after 3 failed logins on an account within 15 minutes, every
  further login on it needs the human check until 15 minutes have passed since the latest failed
  one. An account is never locked. A successful login clears the failed logins. A login refused
  for a missing human check is not a failed login. A username or address no account has is
  counted the same way. A wrong password when deleting an account (AC1.15) is a failed login on
  that account, and deleting needs the human check whenever a login on it would.
- **AC1.14** **Staying logged in:** a login lasts until the player has not used the site for
  90 days in that browser, or logs out. The last use is noted at most once a day.
  - A registered user who logs out keeps their seats: it is as if their connection closed.
    Logging out ends the login only in that browser.
  - A guest user who logs out cannot log back in, and is warned of this first. Logging out leaves
    every match they are in, running or saved (SV4.5), and the room they are waiting in.
- **AC1.15** **Deleting an account:** a registered user can delete their account, giving its
  password; a wrong one is refused with `password_wrong`, keeps the account and counts as a failed
  login (AC1.13). The email address
  and password are removed, the username becomes free, and match records show "Deleted player"
  (HI1.4). Deleting ends every login and every emailed link of the account, leaves every match
  the player is in, running or saved (SV4.5), and the room they are waiting in. A guest user
  cannot delete their account (`not_registered`).
- **AC1.16** A guest account that has not been used for 90 days is deleted as in AC1.15. Its last
  use is noted at most once a day and deleting runs once a day, so it is deleted up to two days
  after 90 days without use, never sooner.
- **AC1.17** **Emailed links:** a link works once. A confirmation link works for 24 hours, a
  reset link for 1 hour. A newer link of the same kind for the same account replaces the older
  one. A link that has expired, was replaced or used, or whose address another account has
  confirmed meanwhile, opens the "link expired" screen, reason `link_expired`.

## 2. Usernames and player icons

- **AC2.1** A username is 3 to 20 characters: the letters A–Z and a–z, digits, spaces,
  hyphens and underscores. It does not start or end with a space or hold two spaces in a row.
- **AC2.2** Usernames are unique, capital letters ignored. "Deleted player" is reserved.
- **AC2.3** A match shows each player under the username they had when they joined its room.
  Everywhere else, including match records (HI1.4), the current username shows.
- **AC2.4** **Changing the username:** any player can change their username to a free one, at most
  4 times in any 7 days. The name chosen when the account was made, or at signup, is not a
  change. A change is checked in this order: the name itself (AC2.1, AC2.2), the 4 changes in
  7 days (`username_change_too_soon`), then whether it is taken. A new name that differs only in
  capital letters is a change; the same name exactly changes nothing.
- **AC2.5** **Player icon:** every account has an icon: a picture from the folder `player-icons/`
  (animals from game-icons.net, CC BY 3.0, with the folder's licence file), drawn in a picture
  colour on a background colour. The two colours are any colours whose contrast with each other
  is at least 3:1. A new account gets a random picture and random colours that pass the check.
  The site shows the chosen colours slightly earthier, but never so much that their contrast falls
  under 3:1; the account keeps the colours as chosen. The 3:1 is that of the two colours
  themselves, before the light and shade of the stone that lies over the picture (Q192.1).
  The icon shows with the username in matches, the lobby, match records and match histories.
- **AC2.6** **Changing the icon:** any player can change their icon, at most 10 times in any
  24 hours. A change is checked in this order: the picture is in the folder (`unknown_icon`), the
  colours pass the contrast check (`icon_colors_too_alike`), then the 10 changes
  (`icon_change_too_soon`). A match shows the icon a player had when they joined its room, as
  for usernames (AC2.3).

## 3. Players online

- **AC3.1** Anyone on the site, logged in or not, sees the list of players online: every
  logged-in player who has the site open in any tab.
- **AC3.2** The list shows each player's icon and username, and their status: **in a match**
  while they are in a running match they have not left, **online** otherwise.

## 4. Privacy notice

- **AC4.1** The site has a privacy notice page, linked from signup and account settings and open
  to everyone. It says, in this order:
  - **Who runs Dawn of Man:** the person who runs the site, reachable at the contact address on
    the page.
  - **What is stored and why:** your username, player icon and account, to know who is playing;
    for registered users, your email address (and a new one waiting for confirmation), only to
    confirm it and send password resets, and a one-way hash of your password, never the password
    itself; a one-way code for each browser you are logged in in, with its last day of use; the
    times of failed logins and of changes of your username and icon, and today's counts of
    emails, actions and match starts, for the limits; your matches: their room chat and the
    players you muted there (RM5.6), their moves
    (for replays and saved games) and their match records.
  - **How long:** an account until it is deleted, a guest account until 90 days without use; a
    login until 90 days without use or logging out; failed logins for 15 minutes; the times
    of username and icon changes for 7 days; daily counts for 2 days; emailed links until they
    expire; a saved game until it is finished, or 60 days after it was last closed (SV2.3); room chat until the room is deleted; the moves of a
    finished match for 30 days (RM6.2); match records for good, showing "Deleted player" once
    the account is deleted. What has run out is removed once a day, so it can stay up to two days
    longer.
  - **Who else handles it:** Cloudflare runs the site and the human check, which sees your IP
    address; Dawn of Man does not store it. Cloudflare keeps request logs for at most 3 days.
    The email service sends the emails and sees your address.
  - **Picture credits:** the player icon pictures are by the artists of game-icons.net, under
    Creative Commons Attribution 3.0, as the folder's licence file lists them. They are shown with
    rough edges and in other colours.
  - **Your choices:** see and change your username, icon and email address in account settings,
    and delete your account there (AC1.15). For anything else, write to the contact address.
