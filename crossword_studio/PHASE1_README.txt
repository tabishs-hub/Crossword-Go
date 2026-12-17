CROSSWORD STUDIO — PHASE 1 UPDATE

What's new:
- New Player Profile page (profile.html)
- Editable local display name and avatar
- XP and player levels
- Achievement milestones
- Player statistics: words, puzzles, hints, reveals, coins earned, streak, best time
- Inventory view for characters and stage themes
- Profile navigation on all pages
- Removed the unlimited demo coin button
- Word rewards are now claimed only once per word per puzzle, preventing easy local reward farming

Run:
1. Extract the ZIP.
2. Open crossword_studio/index.html in a modern browser.
3. Use the Profile link in the navigation to view progression.

Important:
This build still uses browser localStorage. Profiles and progress are stored on the current browser/device only.
There is no online authentication, cloud synchronization, server-side economy, or multiplayer backend yet.
Those require the next backend phase and should not be represented as live features.

Compatibility:
Existing crossword_studio_multi_v1 saves are retained and migrated with default values for the new profile fields.
Older puzzle history is not guessed or backfilled into the new statistics.


Navigation update:
- Puzzle: index.html
- Characters: roster.html
- Daily Challenge: daily.html
- Puzzle Builder: builder.html
- Profile: profile.html
Each main menu option now opens its own page.
