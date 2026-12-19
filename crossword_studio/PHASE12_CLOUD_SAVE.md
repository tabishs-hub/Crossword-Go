# Phase 12 — Cloud Player Profiles

## Included
- Authenticated player profiles sync display name, avatar emoji, and bio.
- AI crossword personalization state syncs the player seed, recent generated answers, recent puzzle signatures, generation count, selected companion, and companion bond.
- Local and cloud crossword history is merged on sign-in so a fresh device does not immediately discard the account's stored history.
- Saves are debounced after local game-store changes.
- Guest play remains local and existing verified coins, XP, rank points, and server-side rewards are deliberately excluded from the browser cloud-save payload.

## Privacy and storage
- `player_game_saves` has Row Level Security enabled. Authenticated users can select, insert, and update only the row whose `user_id` matches `auth.uid()`.
- The profile bio is limited to 160 characters.
- Profile photo and cover-image data remain local to the browser; they are not uploaded in this phase.
- The database migration is in `supabase/migrations/202612190001_phase_12_cloud_player_saves.sql`.

## Verification limits
- The live database migration and RLS policies were checked after application.
- JavaScript syntax was checked.
- A real signed-in browser session and cross-device round-trip still need a manual test before treating the full user flow as end-to-end verified.
