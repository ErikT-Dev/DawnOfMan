# Phase NN: <name>

Status: approved

## Goal

One or two sentences: what exists after this phase that did not before.

## Covers

The spec rules this phase implements, by id (for example R3.1–R3.4, S2).

## Builds

1. <item>
2. <item>

## Required scenarios

The entries of `harness/required.yaml` with `phase: "NN"`: scenario files or scenarios,
invariants and budgets this phase makes pass.

## What the owner can try

What the owner can see or do on the live site after this phase, or "the harness report" when
nothing is visible.

## Known gaps

What a reachable screen does not do yet, and which later phase builds it.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- <phase-specific criterion>

## For the owner's approval

Each decision Claude made in this phase and each change to a protected file (WF-19), one line
each: what was decided, the options, why, and where it shows up; **hard to undo** first. Written
by the helper that made it; the owner approves them together before the phase deploys.

## Waiting for the owner

What only the owner can provide (a secret, an API key, an account, a dashboard setting), written
by the starter when the phase starts or by the helper that finds it: what is needed, where it
goes, the exact steps, how Claude checks it is in place, and "done (date)" once it is. None, if
nothing is needed.

## Progress

Written by the starter.

## Report

Written by the releaser.
