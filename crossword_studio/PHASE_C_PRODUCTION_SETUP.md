# Crossword Go! — Phase C backend package

This package hardens the original Phase C starter without changing the Premium UI.

## Included in this update

- Hardened SQL migration: least-privilege grants, corrected leaderboard view (`security_invoker`), owner-scoped event writes, idempotent attempt key, and atomic reward RPC.
- `submit-puzzle` Edge Function: verifies the caller JWT, validates payloads, checks the submitted answer digest against a published puzzle, and calls the atomic reward RPC.
- Function JWT verification stays enabled. Service-role credentials are read only from the Edge Function environment.
- Existing email magic-link and Google OAuth UI remains in place; the browser key remains a publishable/anon key only.

## Important: live deployment is not done

No Supabase project was connected to this ChatGPT workspace when this package was prepared. Therefore no database migration, OAuth provider, Edge Function, or live test could be run against your account. This is deployable project code, not a claim that the game is already online.

## Setup

1. Create/select a Supabase project in your own Supabase organization.
2. In SQL Editor, run `supabase/schema.sql` from the supplied package once, then run `supabase/migrations/202612170001_harden_phase_c.sql`.
3. Put the project's Project URL and publishable key in `supabase-config.js`. Never use a secret/service-role key in the browser.
4. In Authentication → URL Configuration, set the deployed app URL and add exact redirect URLs for local development and production.
5. Enable Email provider. Configure Google OAuth client ID/secret in Authentication → Providers → Google and add Supabase's callback URL to Google Cloud Console.
6. Install the Supabase CLI and link this folder to your project. Set function secret `APP_ORIGIN` to the exact deployed origin (for local testing, use the local origin).
7. Deploy: `supabase functions deploy submit-puzzle`.
8. Confirm the function is deployed with JWT verification enabled.

## Puzzle publishing contract

The server does not trust answer data sent by the browser. Each published puzzle row must contain an `answer_hash` equal to SHA-256 of `JSON.stringify(canonicalAnswers)`, where `canonicalAnswers` is the ordered array of trimmed uppercase answer strings. Do not publish puzzle answers or hashes from untrusted clients. A trusted content-publishing/admin process must create these records.

## Verification checklist

- Sign in with a test email magic link.
- Sign in with Google after configuring the provider.
- Confirm a new auth user receives a profile and progress row from the signup trigger.
- Confirm a user cannot directly insert/update `progress`, `puzzle_attempts`, `inventory`, `purchases`, or `currency_transactions` through the Data API.
- Submit a valid published puzzle from an authenticated session; confirm one attempt and three ledger rows are written and balances increase once.
- Repeat the same idempotency key; confirm no duplicate rewards.
- Submit wrong answers; expect HTTP 422 and no reward rows.
- Submit without a JWT; expect HTTP 401.
- Run Supabase Security Advisors and resolve all critical/high findings before public launch.

## Not included / still needs a production decision

- No project credentials, Google OAuth credentials, or deployed domain were provided.
- Puzzle publishing/admin moderation UI and canonical answer-hash generation are not yet built.
- Guest-to-account progress migration needs an explicit anti-cheat policy; client-local currency must never be merged into server balances as trusted currency.
- Friends/challenges, realtime multiplayer, seasonal resets, purchase receipt validation, subscription billing, and the analytics/admin dashboard require their own implementation and tests.
- A browser-only static app cannot safely host admin secrets or perform privileged admin actions.

## Security notes

The `award_verified_puzzle` function is executable only by `service_role`, uses a fixed search path, and applies the attempt, balance update, and ledger writes in one database transaction. Never grant it to `anon` or `authenticated`. Never ship the service-role key to the browser. Supabase Auth/RLS docs: https://supabase.com/docs/guides/database/secure-data and https://supabase.com/docs/guides/functions/auth.

## Connected Supabase project (2026-12-17)

The `Crossword Go` Supabase project has been provisioned in `eu-west-1`.
The base schema and security/atomic-reward migrations have been applied, and
`submit-puzzle` Edge Function version 2 is deployed with JWT verification enabled.
The browser config file in this package is populated with the project URL and
publishable key (safe for browser use). No service-role secret is included.

Before public launch, set the Edge Function `APP_ORIGIN` secret to the exact
HTTPS origin where this game is hosted. Until that is set, the function uses
wildcard CORS for development. Configure Supabase Auth URL configuration and
Google OAuth credentials if Google sign-in is desired. Email magic-link auth
also requires the correct redirect URL and email provider settings.

Important: this connects the auth/profile/progress scaffolding and the verified
puzzle submission endpoint, but the existing game still needs its gameplay
completion handler wired to call `submit-puzzle`, plus a puzzle publishing
pipeline that generates the canonical answer hash. No puzzles are seeded yet.
Do not treat this as a fully launch-ready multiplayer or monetized game.
