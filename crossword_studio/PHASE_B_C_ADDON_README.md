# Crossword Go! — Additive Phase B + C package

## UI preservation
This build starts from the supplied `crossword_go_premium_ui (2).zip`. Existing page layouts, colors, character artwork, navigation, game grid, and game rules were not redesigned. New panels are appended to existing pages only:
- Home: skippable 3-step first-run onboarding (welcome reward of 20 local coins)
- Daily: daily chest and streak-freeze inventory/purchase panel
- Profile: companion friendship progress and account/cloud-save panel

The companion's bond grows by 25 points when the existing completion counter increases. This uses the currently selected character; no artwork is replaced.

## Phase B additions
- First-run tutorial and welcome reward.
- Daily chest with randomized local rewards (35/50/65/80 coins).
- Streak-freeze item purchase (150 local coins). Inventory is tracked locally; automatic recovery of missed streaks is not enabled yet.
- Companion friendship levels, additive to existing companion UI.
- Reduced-motion-aware progress animation.

**Important:** Local rewards and inventory remain client-side and can be edited. They are not secure or server authoritative until the backend is configured and reward claims are moved to server functions.

## Phase C backend foundation
Added:
- `supabase-config.js` (public project URL and anon key placeholders)
- `supabase/schema.sql` (profiles, progress, puzzles, puzzle_attempts, daily_puzzles, daily_scores, quests, inventory, purchases, friends, events, leaderboard_views, currency_transactions, RLS)
- `supabase/functions/submit-puzzle/index.ts` (authenticated attempt verification and server-side reward example)
- Email magic link, Google OAuth, guest mode and cloud profile linking UI.
- Privacy-conscious event insert helper.
- Service worker cache version updated for new assets.

### Setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in SQL Editor.
3. Set `url` and `anonKey` in `supabase-config.js`. These are public browser credentials; never put the service-role key in the browser.
4. In Supabase Authentication, enable Email and Google providers and configure the allowed redirect URLs.
5. Deploy the function:
   `supabase functions deploy submit-puzzle`
6. Set Edge Function secrets through the Supabase CLI/dashboard. Supabase supplies `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in the function environment.
7. Serve the folder over HTTPS (or localhost) and sign in from Profile.

### What is not yet production-complete
- A Supabase project and OAuth credentials are not supplied, so live authentication/cloud sync cannot be verified from this ZIP.
- Guest-to-account merge needs a conflict-resolution policy before automatically merging local currency/progress. This build deliberately does not overwrite or merge local save values.
- Puzzle publishing and answer-hash generation/admin moderation are not implemented.
- The sample Edge Function expects published puzzle rows to have an `answer_hash` generated from the canonical JSON array of uppercase answers. It is a starter verification flow, not a complete anti-cheat system.
- Reward mutation should be moved into a single Postgres transaction/RPC with idempotency and row locking before production launch; the included function demonstrates the trust boundary but needs that hardening.
- Friends requests, challenge workflows, seasons, purchase receipt validation, analytics dashboards, and leaderboard UI still require implementation.
- No claim is made that the app is already online, global, or AI-powered.

## Test
1. Extract ZIP and run `python -m http.server 8000`.
2. Open `http://localhost:8000`.
3. Verify existing home/play/profile/character pages look the same.
4. On first home visit, complete or skip onboarding.
5. Open Daily and claim one chest; reload and confirm it cannot be claimed twice that day.
6. Buy a streak freeze if the local coin balance is at least 150.
7. Open Profile and verify companion bond panel and account panel appear.
8. Without Supabase configuration, the account panel should clearly say it is not configured; the existing local game must continue to work.
9. To test cloud features, configure Supabase, apply schema, enable auth providers, deploy the Edge Function, then test magic link and Google OAuth on the deployed HTTPS origin.
