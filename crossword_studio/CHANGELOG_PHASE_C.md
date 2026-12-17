# Phase C hardening changelog

- Added an atomic, idempotent reward RPC with row locking and a single transaction for attempt, balances, and ledger entries.
- Reworked the submit-puzzle Edge Function to validate authenticated callers and input, verify the canonical answer digest, and delegate reward writes to the RPC.
- Pinned the Edge Function Supabase JS dependency.
- Kept JWT verification enabled and added exact-origin configuration for CORS.
- Added explicit grants, corrected public leaderboard view to use invoker security, and tightened profile/event/leaderboard policies.
- Added production setup and verification instructions; clearly documented features requiring a connected project or additional product decisions.
