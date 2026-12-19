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
    if (/puzzle complete|verified completion|all words|level completed|boss defeated|world restored/i.test(value)) return "complete";
    if (/hint:/i.test(value)) return "hint";
    if (mood === "oops" || /wrong|need fixing|rejected/i.test(value)) return "wrong";
    if (/combo x([3-9]|[1-9]\d)/i.test(value)) return "streak";
    if (/solved .*!|word check looks clean|all checked letters match|revealed and completed/i.test(value)) return "solved";
    return "";
  }
  function install() {
    ensurePanel();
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