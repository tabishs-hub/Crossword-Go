# Phase 15 — Smart, Coin-Priced Hints

## Delivered
- Replaced the fixed prewritten hint display with a fresh hint message on every purchase.
- Hint wording is tied to the selected clue and uses crossing-letter strategy; when the answer is available locally, some variants can also provide its first letter and exact length.
- Each hint costs 15 coins. The purchase is rejected when the player's current local coin balance is insufficient.
- The hint button displays its price, the coin balance refreshes after purchase, and clue changes clear the previous hint.
- Repeated purchases are charged separately and increment the hint-use statistic separately.

## Scope and verification
- JavaScript syntax checks passed for `app.js` and `premium.js`.
- This phase changes the existing client-side game wallet. It does not add a server-authoritative coin debit for published cloud puzzles; that requires a dedicated authenticated economy endpoint/RPC and must be completed before treating cloud hint purchases as tamper-proof.
- Browser interaction, coin persistence across devices, and hint quality across the full puzzle catalogue still require live QA.
