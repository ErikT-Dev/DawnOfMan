# TypeScript

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

### TS-01 Strict compiler
`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`,
`noImplicitOverride`, `noFallthroughCasesInSwitch`, `noPropertyAccessFromIndexSignature`,
`verbatimModuleSyntax`.
**Why:** the compiler is the cheapest reviewer the project has.
**Enforced by:** `kit/tsconfig.base.json`.

### TS-02 No escape hatches
No `any`, no non-null assertion `!`, no `as` casts except `as const` and at schema-validated
boundaries. Use `unknown` and narrow.
**Why:** each cast is a place where the type system stops checking.
**Enforced by:** `@typescript-eslint/no-explicit-any`, `no-non-null-assertion`,
`consistent-type-assertions`.

### TS-03 No comments
Do not write code comments, including JSDoc, TODOs and commented-out code. If code needs a
comment, rename or restructure it until it does not. Rationale belongs in the spec, the rules
files or the commit message.
**Why:** comments drift from the code and nobody reads the code here to notice.
**Enforced by:** ESLint `no-warning-comments` + `no-inline-comments` + the kit's `no-comments`
rule.

### TS-04 Model states with discriminated unions
Represent phases, actions, messages and rejections as discriminated unions on a `type` or `kind`
field. Every `switch` over a union is exhaustive with a `never` check.
**Why:** adding a new action or phase becomes a compile error everywhere it must be handled.
**Enforced by:** `@typescript-eslint/switch-exhaustiveness-check`.

### TS-05 Expected failures are values
Illegal actions, validation failures and not-found cases return `Result<T, E>` with a typed reason
code. `throw` only for programmer errors and broken invariants.
**Why:** an illegal action is normal use, not an exception; typed reasons are testable.
**Enforced by:** review · scenario tests assert reason codes.

### TS-06 Immutable data
State and views are `readonly` (`Readonly<>`, `ReadonlyArray<>`). Transitions return new objects.
No mutation of function arguments.
**Why:** shared mutable state causes bugs that only appear under timing.
**Enforced by:** `@typescript-eslint/prefer-readonly-parameter-types` where a module enables it ·
`functional/immutable-data`.

### TS-07 Nullability is honest
Make a property optional or nullable only when the value can genuinely be absent in a valid
state, never because it is new or convenient. Prefer a union (`{ kind: 'waiting' } | { kind:
'playing'; turn: PlayerId }`) over a cluster of optional fields.
**Why:** a field that is "always set in practice" but typed optional spreads null checks everywhere.
**Enforced by:** review.

### TS-08 Branded ids
Ids made at run time (players, rooms, tokens) are branded types (`PlayerId`, `RoomId`), never bare
`string`/`number`.
**Why:** passing a room id where a player id belongs should not compile.
**Enforced by:** types · review.

### TS-09 Ids from fixed lists are literal unions
Names from a fixed list (pieces, card names, kinds, seats) are literal unions of the allowed
values, not brands. In code checked by `prefer-readonly-parameter-types`, use arrays and records,
never `Map` or `Set`.
**Why:** `prefer-readonly-parameter-types` reports branded strings, `Map` and `Set` as writable.
Literal unions are stricter than brands.
**Enforced by:** `@typescript-eslint/prefer-readonly-parameter-types` · types.

### TS-10 Naming
Names are descriptive and specific: `discardDownToHandLimit`, not `handle` or `process`; no
abbreviations except well-known ones (`id`, `url`). Types and components `PascalCase`, functions
and variables `camelCase`, constants `SCREAMING_SNAKE_CASE`, files named after their main export.
Booleans read as questions (`isMyTurn`, `hasDrawn`).
**Why:** without comments, names are the documentation.
**Enforced by:** `@typescript-eslint/naming-convention`.

### TS-11 File structure
One exported type, class, component or main function per file, named after the file. Small
private helpers used only by that file may live in it. Never nest one type definition inside
another; each type gets its own file.
**Why:** finding things by filename is how agents (and people) navigate; large mixed files grow.
**Enforced by:** ESLint `max-lines` · review.

### TS-12 Size limits
Max 60 lines per function, 300 lines per file, 6 parameters (use an options object beyond that),
cyclomatic complexity ≤ 14, cognitive complexity ≤ 15, nesting depth ≤ 3.
**Why:** small units are easier to test, replace and reason about.
**Enforced by:** ESLint `max-lines-per-function`, `max-lines`, `max-params`, `complexity`,
`max-depth`, `sonarjs/cognitive-complexity`.

### TS-13 Style
Named exports only, no default exports. `function` declarations for top-level functions, arrow
functions for callbacks. `async`/`await` over `.then`; no floating promises. `===` only. Prefer
`const`.
**Why:** one style makes the codebase look like one author wrote it.
**Enforced by:** ESLint `import-x/no-default-export`, `@typescript-eslint/no-floating-promises`,
`eqeqeq`, `prefer-const` · Prettier.

### TS-14 Time
Timestamps are UTC epoch milliseconds (`number`, branded `EpochMs`). Convert to local time only
for display. In code checked by `prefer-readonly-parameter-types`, timestamps are plain
`number`s, branded when they leave it.
**Why:** mixed time zones produce timer bugs that are hard to reproduce, and
`prefer-readonly-parameter-types` reports branded numbers as writable, like branded strings.
**Enforced by:** types · review.
