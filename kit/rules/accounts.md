# Accounts (module: accounts)

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

### AC-01 Identity is an unguessable token
Every account, guest or registered, is identified by a random, unguessable session token (128+
bits from `crypto.getRandomValues`) stored client-side and sent on connect. A guest's token is
their only way back into their account. A registered user gets a new token at every login, and
logging out invalidates it. Room codes and links are for joining only and are never proof of
identity.
**Why:** a guessable or leaked token lets anyone take over another player's account and seat.
**Enforced by:** review · forged-token scenario.

### AC-02 Passwords are stored only as a slow, salted hash
Use a slow key-derivation function available in the runtime (PBKDF2 through Web Crypto on
Workers) with a per-user salt, and compare in constant time.
**Why:** a leaked table of fast hashes is a leaked table of passwords.
**Enforced by:** review · route tests.

### AC-03 Never log secrets or personal data
Never log tokens, passwords or email addresses, nor send them to a client that is not their
owner.
**Why:** logs are read by more people and tools than the database, and are kept longer.
**Enforced by:** route tests on the account routes · review.

### AC-04 Account routes are hostile-client tested
Every account route is tested with a missing, forged, expired and someone else's token, and with
malformed input. Each gets an exact answer and leaves the database unchanged.
**Why:** account routes are the most attacked part of any site.
**Enforced by:** route tests.
