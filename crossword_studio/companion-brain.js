/* Phase 9 — adaptive companion reactions. Preserves all existing character artwork. */
(() => {
  "use strict";
  const KEY = "cg_companion_bond_v2";
  const $ = (selector) => document.querySelector(selector);
  const load = () => {
    try { return Object.assign({ xp: 0, moments: 0, bestCombo: 0, level: 1 }, JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch (_) { return { xp: 0, moments: 0, bestCombo: 0, level: 1 }; }
  };
  const state = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const lines = {
    solved: ["Nice solve! Keep that momentum going.", "One more clue conquered. You're building a pattern.", "Great connection — the crossings are working."],
    hint: ["Let's reason it out together. Look at the crossing letters.", "A hint is a tool, not a failure. Try the clue again.", "Take your time. The pattern will reveal itself."],
    wrong: ["That guess missed, but now we know what to check.", "No panic. Recheck the crossing letters and try again.", "A wrong letter is useful feedback. Keep going."],
    streak: ["You're on a roll! Protect that streak.", "Excellent rhythm. Keep the combo alive.", "Your focus is paying off!"],
    complete: ["We did it! Another puzzle cleared together.", "Brilliant work. That grid is completely solved.", "Victory! Ready for the next challenge?"]
  };
  let reactionIndex = 0;
  let lastEvent = "";
  function choose(kind) {
    const pool = lines[kind] || lines.solved;
    const value = pool[reactionIndex % pool.length];
    reactionIndex += 1;
    return value;
  }
  function ensurePanel() {
    const bubble = $(".speech-bubble");
    if (!bubble || $("#cg-companion-bond-mini")) return;
    const panel = document.createElement("div");
    panel.id = "cg-companion-bond-mini";
    panel.className = "cg-companion-bond-mini";
    panel.innerHTML = '<div class="cg-companion-bond-top"><span data-cg-bond-level>Bond Lv. 1</span><span data-cg-bond-xp>0 / 100</span></div><div class="cg-companion-bond-track"><span data-cg-bond-fill></span></div><p data-cg-reaction aria-live="polite">Your companion is ready to help.</p>';
    bubble.appendChild(panel);
    render();
  }
  function render() {
    const level = Math.floor(state.xp / 100) + 1;
    const progress = state.xp % 100;
    state.level = level;
    const levelEl = $("[data-cg-bond-level]");
    const xpEl = $("[data-cg-bond-xp]");
    const fill = $("[data-cg-bond-fill]");
    if (levelEl) levelEl.textContent = "Bond Lv. " + level;
    if (xpEl) xpEl.textContent = progress + " / 100";
    if (fill) fill.style.width = progress + "%";
  }
  function react(kind, mood, award) {
    ensurePanel();
    const oldLevel = state.level;
    if (award > 0) { state.xp += award; state.moments += 1; }
    const nextLevel = Math.floor(state.xp / 100) + 1;
    state.level = nextLevel;
    save();
    render();
    const text = $("[data-cg-reaction]");
    if (text) text.textContent = choose(kind);
    const dock = $(".companion-dock");
    if (dock) {
      dock.dataset.companionMood = mood;
      dock.classList.remove("cg-bond-up", "cg-companion-react");
      void dock.offsetWidth;
      dock.classList.add("cg-companion-react");
      if (nextLevel > oldLevel) dock.classList.add("cg-bond-up");
      window.setTimeout(() => dock.classList.remove("cg-companion-react", "cg-bond-up"), 700);
    }
    if (nextLevel > oldLevel) {
      const name = $("#char-name-label")?.textContent || "Your companion";
      const toast = document.createElement("div");
      toast.className = "cg-companion-level-toast";
      toast.textContent = name + " reached Bond Level " + nextLevel + "!";
      document.body.appendChild(toast);
      window.setTimeout(() => toast.remove(), 2600);
    }
  }
  function classify(line, mood) {
    const value = String(line || "");
    if (/answers were verified/i.test(value)) return "complete";
    if (/hint:/i.test(value)) return "hint";
    if (mood === "oops" || /wrong|need fixing|rejected/i.test(value)) return "wrong";
    if (/combo x([3-9]|[1-9]\d)/i.test(value)) return "streak";
    if (/solved .*!|word check looks clean|all checked letters match|revealed and completed/i.test(value)) return "solved";
    return "";
  }

  // Persona-specific idle dialogue. These lines are local and do not consume AI quota.
  const idleLines = {
    Energetic: ["Come on, let's keep this momentum alive!", "That grid isn't going to solve itself. Ready for another clue?", "I can feel a winning streak coming on!", "Quick challenge: spot the easiest crossing first."],
    Analytical: ["Try solving the most constrained crossing first.", "A single confirmed letter can eliminate several possibilities.", "Let's compare the clue's definition with its grammatical form.", "Look for intersections that reduce the candidate words."],
    Curious: ["I wonder what unusual word is hiding in this grid.", "Have you noticed how one crossing can change the whole clue?", "What's the most interesting word we've found so far?", "Let's explore a clue from a different angle."],
    Bold: ["Pick the toughest clue. Let's take it down.", "Don't guess blindly—make a bold move backed by crossings.", "This puzzle needs a challenger. I'm ready.", "Let's attack the clue you've been avoiding."],
    Graceful: ["A careful choice is often the strongest choice.", "Take a breath and let the crossing letters guide you.", "Precision makes even a difficult grid feel simple.", "Let's make the next answer a confident one."],
    Grounded: ["Start with the letters you know. Build from there.", "One clue at a time. No need to rush.", "Check the crossings before locking in a word.", "A simple, steady approach works."],
    Bright: ["A fresh clue, a fresh chance to shine!", "Little wins add up. Let's find the next one.", "Keep that bright thinking going!", "Ready to turn another blank into a word?"],
    Sharp: ["Look for the shortest route to a confirmed crossing.", "A clever synonym might crack that clue.", "Let's trim the possibilities and land the answer.", "The grid is giving clues. Catch the pattern."],
    Mystic: ["Every crossing leaves a little trace. Follow it.", "The next answer is hiding in the pattern.", "Listen to the clue; its meaning points the way.", "A new path through the grid is waiting."],
    Composed: ["Prioritise the clue with the fewest unknown letters.", "Stay measured. Accuracy beats hurried guesses.", "Let's plan the next two crossings before entering.", "The board rewards patience and structure."],
    Lively: ["Who's ready for another round of word hunting?", "Let's keep the energy up and the guesses smart!", "I bet the next clue is a fun one.", "Come on, let's make this grid lively."],
    Steady: ["Break the clue into its simplest meaning.", "Keep going at your own pace; the pattern will build.", "Let's confirm one letter, then the next.", "A steady solve is a strong solve."],
    Poised: ["Notice the wording before choosing a synonym.", "A composed mind sees the useful detail.", "Let's narrow the answer with care.", "Every accurate crossing brings clarity."],
    Driven: ["Set a target: solve one more word now.", "Keep the pace, but protect your accuracy.", "Let's turn this momentum into a clean finish.", "Choose the next clue and move decisively."],
    Spirited: ["Take a confident shot, then verify the crossings!", "Let's make this grid regret challenging us.", "A little courage and a careful check—go!", "Ready for a daring but smart answer?"],
    Methodical: ["Eliminate options that conflict with confirmed letters.", "Check the word length before testing synonyms.", "Let's work from known intersections to unknown ones.", "A repeatable method beats random guessing."],
    Radiant: ["You're making progress, one bright little step at a time.", "Let's celebrate the next clue we unlock.", "Keep your focus glowing!", "There's always another way into a tricky clue."],
    Alert: ["Scan the crossing cells; one may be easy to miss.", "Watch for a letter pattern that narrows the field.", "Check whether the clue is asking for a noun or verb.", "Stay observant—the smallest detail matters."],
    Regal: ["Take command of the grid. Start with the strongest clue.", "A clear strategy makes the board yours.", "Choose your next move with confidence.", "Let's bring order to these remaining squares."],
    Veteran: ["Old puzzle rule: crossings tell the truth.", "Don't force a word that doesn't fit every letter.", "I've seen tricky grids. This one has a pattern too.", "Work the easy entries; the hard ones will open up."]
  };
  let lastIdleLine = "";
  let idleTimer = 0;
  function idleChatter() {
    if (!document.querySelector(".page-play") || document.hidden) return;
    if (document.querySelector(".cg-ai-input:focus") || document.querySelector(".cg-ai-status")?.textContent.trim()) return;
    if (document.querySelector(".cg-ai-body:not([hidden])")) return;
    const style = (() => { try { return window.getChar?.()?.style || "Grounded"; } catch (_) { return "Grounded"; } })();
    const pool = idleLines[style] || idleLines.Grounded;
    const choices = pool.filter(line => line !== lastIdleLine);
    const line = choices[Math.floor(Math.random() * choices.length)] || pool[0];
    lastIdleLine = line;
    if (typeof window.refreshCharacterUI === "function") window.refreshCharacterUI(line, "happy");
  }
  function startIdleChatter() {
    if (idleTimer) return;
    idleTimer = window.setInterval(idleChatter, 55000);
  }

  function install() {
    ensurePanel();
    startIdleChatter();
    if (typeof window.refreshCharacterUI === "function" && !window.refreshCharacterUI.__cgAdaptive) {
      const original = window.refreshCharacterUI;
      const wrapped = function(line, mood) {
        const result = original.apply(this, arguments);
        const kind = classify(line, mood);
        if (kind && kind !== lastEvent) {
          const reward = kind === "solved" ? 8 : kind === "streak" ? 12 : kind === "complete" ? 30 : 0;
          react(kind, kind === "wrong" ? "oops" : kind === "hint" ? "think" : "happy", reward);
          lastEvent = kind;
        } else if (!kind) {
          lastEvent = "";
          ensurePanel();
          render();
        }
        return result;
      };
      wrapped.__cgAdaptive = true;
      window.refreshCharacterUI = wrapped;
    }
    if (typeof window.checkLevelCompletionUI === "function" && !window.checkLevelCompletionUI.__cgAdaptive) {
      const original = window.checkLevelCompletionUI;
      const wrapped = function() {
        const banner = $("#complete-banner");
        const wasVisible = !!banner?.classList.contains("show");
        const result = original.apply(this, arguments);
        const isVisible = !!banner?.classList.contains("show");
        if (!wasVisible && isVisible) {
          lastEvent = "complete";
          react("complete", "happy", 30);
        }
        return result;
      };
      wrapped.__cgAdaptive = true;
      window.checkLevelCompletionUI = wrapped;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
  window.CrosswordGoCompanion = {
    getBond: () => ({ level: state.level, xp: state.xp, moments: state.moments, bestCombo: state.bestCombo }),
    react: (kind) => { if (lines[kind]) react(kind, kind === "wrong" ? "oops" : kind === "hint" ? "think" : "happy", 0); }
  };
})();