# Phase 11: Accounts

Status: approved

## Goal

Players have accounts as the spec says: guests and registered users, signup with a confirmed
email address, login and logout, forgotten passwords, usernames and player icons, the list of
players online, and the privacy notice.

## Covers

- `accounts.md`: AC1.1–AC1.17 (finishing AC1.1 and AC1.2 from 02), AC2.1–AC2.6, AC3.1–AC3.2,
  AC4.1.

## Builds

1. Guest accounts in full, signup, confirming the address, login with a new token each time,
   logout, staying logged in, failed-login lockout, forgotten password and reset, changing the
   address, one account per address, deleting an account, and the 90-day cleanup of unused guests
   (AC1), with passwords hashed by PBKDF2 (AC-02) and every route tested with missing, forged,
   expired and someone else's token (AC-04).
2. The human check with Cloudflare Turnstile where AC1.12 asks for it.
3. Emails through the email service: confirmation, reset and "address in use", with the limits
   of AC1.9 and the links of AC1.17.
4. Usernames and player icons (AC2): the pictures of `player-icons/`, drawn for this phase as
   simple vector pictures, the colours and their contrast check, and the change limits.
5. Players online (AC3) and the privacy notice page (AC4).
6. The screens, designed by Claude as they are built (D12) in the game's look of 08: signup,
   login, forgotten password, account settings, the privacy notice, and the players online and
   the player's own name and icon in the lobby.

## Required scenarios

- `harness/scenarios/accounts.yaml`: every scenario (AC1).
- `harness/scenarios/usernames-and-icons.yaml`: every scenario (AC2).
- `harness/scenarios/players-online.yaml`: every scenario (AC3, AC4).
- `harness/scenarios/screens.yaml`: the account screens and the expired link (UI3.1).

**Measured from this phase:** budget `emails-per-day` (the per-account and per-address limits;
the site-wide cap comes in 14).

## What the owner can try

On the live site: sign up from a guest account, confirm the address from the email, log out and
in again, reset a forgotten password, change the username and the icon, see the players online,
and delete the account.

## Known gaps

- Deleting an account does not yet count as leaving its matches (SV4.5): leaving comes in 13.
- The site-wide email cap (RM7.5) comes in 14.

## Waiting for the owner

Needed before item 2 and item 3 can go live; the rest of the phase goes on without them:

- A Cloudflare Turnstile site for the live domain, with its site key and secret key.
- An account with an email service whose free tier covers 90 emails a day, with its key and a
  sending address.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- No log line, response or view holds a token, password or email address other than to its owner
  (AC-03), checked by the route tests.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
