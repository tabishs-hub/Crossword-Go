# Phase 13 — Verified Competitive Progression

## Included
- Repairs the leaderboard API contract: the browser requests `get_public_leaderboard`, now backed by a bounded public projection of account display names and aggregate verified scores.
- Adds a dedicated `daily-quests` Edge Function for server-derived quest progress and claims.
- Daily quests: First Victory (1 verified puzzle), Double Down (2 verified puzzles), and Sharp Mind (1 verified puzzle without hints).
- Rewards are claimed atomically through a service-role-only database function and recorded in the existing currency ledger.
- A unique user/date/quest key prevents duplicate claims.
- Quest claim records are not exposed to browser roles; only the Edge Function service role can access them.
- All quest progress is based on verified puzzle attempts, not local browser state.

## Deployment order
1. Apply `supabase/migrations/202612190002_phase_13_competitive_quests.sql`.
2. Deploy `supabase/functions/daily-quests/index.ts` with JWT verification enabled.
3. Deploy the updated static site.
4. Test signed-in quest progress, duplicate claim rejection, reward ledger entries, and public leaderboard reads.

## Verification limits
This branch contains the implementation only. The migration and Edge Function are not applied/deployed by this phase commit. A signed-in browser test is still required after deployment.
