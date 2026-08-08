---
title: 'Integrating the Daraja API: what the docs don''t tell you'
summary: Notes from building an STK Push payment flow against Safaricom's Daraja API — idempotency, callbacks, and sandbox quirks.
date: '2026-05-25'
tags:
  - Fintech
  - Django
  - M-Pesa
draft: false
---

Building an STK Push integration sounds simple on paper: call an endpoint,
customer gets a prompt, you get a callback. In practice, most of the real
work is in handling everything around that happy path.

## Callbacks can arrive more than once

Safaricom's callback delivery isn't exactly-once. Any handler for the
callback URL has to be idempotent — processing the same transaction
reference twice should never double-credit an account or send a duplicate
confirmation. Building the transaction state machine so that a repeated
callback is a no-op, rather than trying to prevent duplicates from arriving,
turned out to be far more robust.

## The sandbox lies a little

Sandbox responses are fast and clean in a way production traffic isn't.
Real STK Push prompts can time out, get dismissed by the customer, or arrive
with a delay long enough that your frontend's polling needs a sensible
timeout and a clear "still waiting" state — not just a spinner forever.

## Audit everything, not just the outcome

It's tempting to only store the final transaction status. In practice, every
callback payload and every state transition is worth logging, because when a
payment dispute comes in weeks later, "it says confirmed" isn't a good enough
answer — you want the full timeline.

None of this is Daraja-specific advice, really — it's the general shape of
building against any webhook-driven payment API. But it's the set of things
I wish had been explicit before I started.
