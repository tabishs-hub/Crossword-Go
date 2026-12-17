/* Phase B + C additive layer. Existing page layouts and game rules are left intact. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const safe = (fn) => { try { fn(); } catch (e) { console.warn("[Crossword Go add-on]", e); } };
  const day = () => new Date().toISOString().slice(0,10);
  const read = () => { try { return JSON.parse(localStorage.getItem("cg_phasebc_v1") || "{}"); } catch { return {}; } };
  const write = (v) => localStorage.setItem("cg_phasebc_v1", JSON.stringify(v));
  let addon = read();
  addon.bond ??= 0; addon.chestDate ??= ""; addon.freezeCount ??= 0; addon.onboarded ??= false; addon.claimed ??= [];
  const storeRef = () => { try { return store; } catch (_) { return null; } };
  const addPanel = (id, html, selector = "main") => {
    if ($(id)) return $(id);
    const host = document.querySelector(selector);
    if (!host) return null;
    const el = document.createElement("section");
    el.id = id; el.className = "panel-card cg-addon-panel"; el.innerHTML = html;
    host.appendChild(el); return el;
  };
  const supaConfig = window.CROSSWORD_SUPABASE_CONFIG || {};
  let supabaseClient = null;
  if (supaConfig.url && supaConfig.anonKey && window.supabase?.createClient) {
    supabaseClient = window.supabase.createClient(supaConfig.url, supaConfig.anonKey);
  }

  function onboarding() {
    if (addon.onboarded || sessionStorage.getItem("cg_onboarding_skipped")) return;
    const steps = [
      ["Welcome to Crossword Go!", "Solve clues, connect crossing letters and build your rank."],
      ["Meet your companion", "Your companion reacts to progress. Every completed puzzle builds friendship."],
      ["Use hints wisely", "Hints help when you're stuck, but keep an eye on your coin balance."]
    ];
    let n = 0;
    const overlay = document.createElement("div");
    overlay.className = "cg-modal-backdrop";
    overlay.innerHTML = `<div class="cg-modal" role="dialog" aria-modal="true" aria-labelledby="cg-onboard-title"><span class="cg-kicker">QUICK START · <b id="cg-step">1/3</b></span><h2 id="cg-onboard-title"></h2><p id="cg-onboard-copy"></p><div class="cg-modal-actions"><button id="cg-skip" class="cg-secondary">Skip</button><button id="cg-next" class="primary">Next</button></div></div>`;
    document.body.appendChild(overlay);
    const render = () => { $("cg-step").textContent = `${n+1}/3`; $("cg-onboard-title").textContent = steps[n][0]; $("cg-onboard-copy").textContent = steps[n][1]; $("cg-next").textContent = n === 2 ? "Let's play" : "Next"; };
    const close = (complete) => {
      overlay.remove(); sessionStorage.setItem("cg_onboarding_skipped","1");
      if (complete && !addon.onboarded) { addon.onboarded = true; const st=storeRef(); if (st) { st.coins = (st.coins||0)+20; window.saveStore?.(); } }
      write(addon);
    };
    $("cg-next").onclick = () => { if (++n >= steps.length) close(true); else render(); };
    $("cg-skip").onclick = () => close(false); render();
  }

  function dailyExtras() {
    addPanel("cg-daily-extras", `<div class="panel-head"><h2>Daily Rewards</h2><span class="pill-badge">Bonus track</span></div>
      <p class="muted-copy">Claim one daily chest and protect your streak with a freeze item.</p>
      <div class="cg-reward-row"><div><strong>🎁 Daily chest</strong><small id="cg-chest-status">A reward is waiting</small></div><button id="cg-chest" class="primary">Open chest</button></div>
      <div class="cg-reward-row"><div><strong>🧊 Streak freeze × <span id="cg-freeze-count">0</span></strong><small>Costs 150 coins · protects one missed day when applied.</small></div><button id="cg-buy-freeze">Buy · 150</button></div>
      <p id="cg-reward-feedback" class="feedback-note" aria-live="polite"></p>`, "main");
    const chest = $("cg-chest"), status = $("cg-chest-status"), freeze = $("cg-freeze-count"), feedback = $("cg-reward-feedback");
    const claimed = addon.chestDate === day();
    if (claimed) { chest.disabled = true; chest.textContent = "Claimed"; status.textContent = "Come back tomorrow"; }
    freeze.textContent = addon.freezeCount;
    chest.onclick = () => {
      if (addon.chestDate === day()) return;
      const rewards = [35,50,65,80], reward = rewards[Math.floor(Math.random()*rewards.length)];
      if (window.store) { window.store.coins = (window.store.coins||0)+reward; window.recordCoinEarning?.(reward); window.saveStore?.(); window.syncHeaderUI?.(); }
      addon.chestDate = day(); write(addon); chest.disabled = true; chest.textContent = "Claimed";
      status.textContent = `+${reward} coins collected`; feedback.textContent = `You received ${reward} coins.`;
    };
    $("cg-buy-freeze").onclick = () => {
      const st=storeRef(); if (!st || st.coins < 150) { feedback.textContent = "You need 150 coins to buy a streak freeze."; return; }
      st.coins -= 150; addon.freezeCount++; write(addon); window.saveStore?.(); window.syncHeaderUI?.(); freeze.textContent = addon.freezeCount; feedback.textContent = "Streak freeze added to your inventory.";
    };
  }

  function companionPanel() {
    addPanel("cg-companion-bond", `<div class="panel-head"><h2>Companion Friendship</h2><span class="pill-badge">New</span></div>
      <p class="muted-copy">Every completed puzzle strengthens your bond. Your selected character and artwork stay unchanged.</p>
      <div class="cg-bond-track"><span id="cg-bond-fill"></span></div><div class="cg-bond-meta"><strong id="cg-bond-level">Bond Level 1</strong><span id="cg-bond-xp">0 / 100</span></div>
      <p id="cg-bond-message" class="feedback-note">Your companion is ready for the next puzzle.</p>`, "main");
    renderBond();
  }
  function renderBond() {
    const level = 1 + Math.floor(addon.bond/100), part = addon.bond%100;
    if ($("cg-bond-fill")) $("cg-bond-fill").style.width = `${part}%`;
    if ($("cg-bond-level")) $("cg-bond-level").textContent = `Bond Level ${level}`;
    if ($("cg-bond-xp")) $("cg-bond-xp").textContent = `${part} / 100`;
    if ($("cg-bond-message")) $("cg-bond-message").textContent = level > 1 ? "Your companion is getting closer to you!" : "Complete puzzles to grow your friendship.";
  }
  function authPanel() {
    addPanel("cg-cloud-account", `<div class="panel-head"><h2>Account & Cloud Save</h2><span class="pill-badge" id="cg-cloud-status">Local mode</span></div>
      <p class="muted-copy">Sign in to sync your profile and progress across devices. Your current local save remains available.</p>
      <label class="field-label" for="cg-email">Email address</label><input class="text-input" id="cg-email" type="email" placeholder="you@example.com" autocomplete="email">
      <div class="cg-inline-actions"><button id="cg-magic-link" class="primary">Email magic link</button><button id="cg-google">Continue with Google</button></div>
      <button id="cg-guest" class="cg-secondary">Continue as guest</button>
      <p id="cg-auth-feedback" class="feedback-note" aria-live="polite"></p>
      <small class="muted-copy">Cloud features activate only after you configure your own Supabase project and run the supplied SQL. Guest mode keeps progress on this device.</small>`, "main");
    const status=$("cg-cloud-status"), feedback=$("cg-auth-feedback");
    if (!supabaseClient) {
      status.textContent = "Not configured";
      feedback.textContent = "Add your Supabase URL and anon key to supabase-config.js to enable authentication.";
    } else {
      status.textContent = "Connected";
      supabaseClient.auth.getSession().then(({data}) => {
        if (data.session) { status.textContent = "Signed in"; feedback.textContent = `Connected as ${data.session.user.email || "your account"}.`; syncCloud(); }
      });
    }
    $("cg-guest").onclick = () => { feedback.textContent = "Guest mode is active. Progress stays on this device until you link an account."; };
    $("cg-magic-link").onclick = async () => {
      if (!supabaseClient) return feedback.textContent = "Configure Supabase first.";
      const email=$("cg-email").value.trim(); if (!email) return feedback.textContent="Enter your email address.";
      const {error}=await supabaseClient.auth.signInWithOtp({email,options:{emailRedirectTo:location.href}});
      feedback.textContent=error ? error.message : "Magic link sent. Check your inbox.";
    };
    $("cg-google").onclick = async () => {
      if (!supabaseClient) return feedback.textContent = "Configure Supabase first.";
      const {error}=await supabaseClient.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.href}});
      if(error) feedback.textContent=error.message;
    };
  }
  async function syncCloud() {
    const st=storeRef(); if (!supabaseClient || !st) return;
    const {data:{user}}=await supabaseClient.auth.getUser(); if(!user) return;
    const profile={id:user.id,display_name:st.playerName||"Puzzle Explorer",avatar:st.playerAvatar||"🧩"};
    const {error:pErr}=await supabaseClient.from("profiles").upsert(profile);
    if(pErr) { console.warn(pErr); return; }
    // Client may only read its own progress. Reward writes are exclusively server-side.
    const {data:cloud}=await supabaseClient.from("progress").select("*").eq("user_id",user.id).maybeSingle();
    if (!cloud) $("cg-auth-feedback").textContent="Account linked. Your cloud progress row is initializing; local progress is preserved.";
    else $("cg-auth-feedback").textContent="Cloud profile linked. Server-authoritative rewards will sync after Edge Functions are deployed.";
  }
  function addEvent(name, properties={}) {
    if (!supabaseClient) return;
    supabaseClient.auth.getUser().then(({data}) => supabaseClient.from("events").insert({user_id:data.user?.id||null,event_name:name,properties}));
  }
  function bindCompletion() {
    if (typeof window.checkLevelCompletionUI !== "function" || window.checkLevelCompletionUI.__cgWrapped) return;
    const original=window.checkLevelCompletionUI;
    const wrapped=function(...args) {
      const st=storeRef(); const before=st?.playerStats?.puzzlesCompleted||0;
      const result=original.apply(this,args);
      const after=st?.playerStats?.puzzlesCompleted||0;
      if(after>before) { addon.bond+=25; write(addon); renderBond(); addEvent("puzzle_complete",{bond_xp:25}); }
      return result;
    };
    wrapped.__cgWrapped=true; window.checkLevelCompletionUI=wrapped;
  }
  async function leaderboardPanel() {
    const panel = addPanel("cg-global-leaderboard", `
      <div class="panel-head"><h2>🏆 Global Leaderboard</h2><span class="pill-badge">Verified ranks</span></div>
      <p class="muted-copy">Players are ranked by server-verified rank points. Local practice points do not affect this board.</p>
      <div id="cg-leaderboard-status" class="feedback-note" aria-live="polite">Loading leaderboard…</div>
      <ol id="cg-leaderboard-list" class="cg-leaderboard-list"></ol>
      <button id="cg-leaderboard-refresh" class="cg-secondary" type="button">Refresh</button>`, "main");
    if (!panel || !supabaseClient) {
      const status = $("cg-leaderboard-status");
      if (status) status.textContent = "Cloud connection is not configured. Local ranks still work on this device.";
      return;
    }
    const status = $("cg-leaderboard-status"), list = $("cg-leaderboard-list"), refresh = $("cg-leaderboard-refresh");
    const load = async () => {
      status.textContent = "Loading verified rankings…";
      list.replaceChildren();
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (!session) { status.textContent = "Sign in on your Profile page to view the global leaderboard."; return; }
      const { data, error } = await supabaseClient.rpc("get_public_leaderboard", { p_limit: 50 });
      if (error) { status.textContent = "Leaderboard is temporarily unavailable. " + error.message; return; }
      if (!data?.length) { status.textContent = "No verified scores yet. Complete a published cloud puzzle to appear here."; return; }
      data.forEach((entry) => {
        const item = document.createElement("li");
        item.className = "cg-leaderboard-row";
        const rank = document.createElement("strong"); rank.textContent = "#" + entry.rank_position;
        const name = document.createElement("span"); name.textContent = entry.display_name || entry.username || "Puzzle Explorer";
        const points = document.createElement("b"); points.textContent = (Number(entry.rank_points) || 0) + " RP";
        item.append(rank, name, points); list.appendChild(item);
      });
      status.textContent = "Top " + data.length + " players · updates after verified cloud puzzle completions.";
    };
    refresh.onclick = load;
    await load();
  }
  function init() {
    const path=location.pathname.split("/").pop();
    if(path==="index.html" || path==="") onboarding();
    if(path==="daily.html") { dailyExtras(); leaderboardPanel(); }
    if(path==="profile.html") leaderboardPanel();
    if(path==="profile.html") { companionPanel(); authPanel(); }
    bindCompletion();
    addEvent("install_or_visit",{page:path||"home"});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
  window.CrosswordGoCloud={get client(){return supabaseClient;},sync:syncCloud,track:addEvent};
})();
