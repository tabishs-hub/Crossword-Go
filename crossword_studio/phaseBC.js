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
  let cloudHydrated = false;
  let cloudSyncApplying = false;
  let cloudSyncTimer = null;
  let cloudSyncBusy = false;
  if (supaConfig.url && supaConfig.anonKey && window.supabase?.createClient) {
    supabaseClient = window.supabase.createClient(supaConfig.url, supaConfig.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage: window.localStorage } });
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
    addPanel("cg-cloud-account", `<div class="panel-head"><h2>Account & Cloud Save</h2><span class="pill-badge" id="cg-cloud-status">Checking…</span></div>
      <div id="cg-auth-entry">
        <p class="muted-copy">Create an account or sign in. Email accounts must confirm their address before cloud rewards are enabled.</p>
        <label class="field-label" for="cg-email">Email address</label><input class="text-input" id="cg-email" type="email" placeholder="you@example.com" autocomplete="email" required>
        <label class="field-label" for="cg-password">Password</label><input class="text-input" id="cg-password" type="password" placeholder="At least 8 characters" autocomplete="current-password">
        <div class="cg-inline-actions"><button id="cg-signup" class="primary" type="button">Create account</button><button id="cg-login" class="cg-secondary" type="button">Sign in</button></div>
        <div class="cg-inline-actions"><button id="cg-resend" class="cg-secondary" type="button">Resend confirmation</button><button id="cg-reset" class="cg-secondary" type="button">Forgot password?</button></div>
        <div class="cg-inline-actions"><button id="cg-magic-link" class="cg-secondary" type="button">Email magic link</button><button id="cg-google" class="cg-secondary" type="button">Continue with Google</button></div>
        <button id="cg-guest" class="cg-secondary" type="button">Continue as guest</button>
      </div>
      <div id="cg-auth-session" hidden>
        <p class="muted-copy">Currently signed in as <strong id="cg-current-account"></strong>.</p>
        <div class="cg-inline-actions"><button id="cg-signout" class="cg-secondary" type="button">Sign out</button><button id="cg-switch-account" class="primary" type="button">Sign in with another account</button></div>
      </div>
      <div id="cg-recovery-panel" hidden><label class="field-label" for="cg-new-password">New password</label><input class="text-input" id="cg-new-password" type="password" autocomplete="new-password" placeholder="At least 8 characters"><button id="cg-save-password" class="primary" type="button">Save new password</button></div>
      <p id="cg-auth-feedback" class="feedback-note" aria-live="polite" role="status"></p>
      <small class="muted-copy">Your sign-in session is saved in this browser. Guest progress stays on this device; cloud rewards require a confirmed account.</small>`, "main");
    const status=$("cg-cloud-status"), feedback=$("cg-auth-feedback");
    const email=()=> $("cg-email").value.trim().toLowerCase();
    const password=()=> $("cg-password").value;
    const recovery=$("cg-recovery-panel");
    const setBusy=(ids,busy)=>ids.forEach(id=>{const b=$(id);if(b){b.disabled=busy;b.dataset.busy=busy?"1":"";}});
    const run=async(ids,action)=>{
      setBusy(ids,true);
      try { await action(); }
      catch(e){ feedback.textContent=e?.message||"Something went wrong. Please try again."; }
      finally { setBusy(ids,false); }
    };
    const showAuth=async(message)=>{
      const {data,error}=await supabaseClient.auth.getSession();
      if(error) throw error;
      const session=data?.session;
      if(!session){
        status.textContent="Signed out";
        $("cg-auth-entry").hidden=false;
        $("cg-auth-session").hidden=true;
        if(message) feedback.textContent=message;
        return;
      }
      const user=session.user;
      const confirmed=!!(user.email_confirmed_at||user.confirmed_at||user.app_metadata?.provider==="google");
      status.textContent=confirmed?"Signed in · verified":"Signed in · verify email";
      $("cg-auth-entry").hidden=true;
      $("cg-auth-session").hidden=false;
      $("cg-current-account").textContent=user.email||user.user_metadata?.full_name||"Connected account";
      feedback.textContent=confirmed?("Signed in as "+(user.email||"your account")+". Session saved in this browser."):("Signed in, but email confirmation is still required for cloud rewards. Check your inbox or resend confirmation.");
      if(confirmed) await syncCloud();
    };
    if(!supabaseClient){status.textContent="Connection unavailable";feedback.textContent="Supabase did not load. Refresh the page and try again.";return;}
    run([],()=>showAuth(""));

    supabaseClient.auth.onAuthStateChange((event,session)=>{
      if(event==="PASSWORD_RECOVERY"){recovery.hidden=false;feedback.textContent="Choose a new password, then save it.";}
      if(session){status.textContent="Signed in";$("cg-signout").hidden=false;}
      else {status.textContent="Signed out";$("cg-signout").hidden=true;}
      if(event==="SIGNED_IN"||event==="TOKEN_REFRESHED") window.setTimeout(()=>showAuth().catch(e=>{feedback.textContent=e.message;}),0);
    });

    $("cg-guest").onclick=()=>{feedback.textContent="Guest mode is active. Your existing local progress remains on this device.";};
    $("cg-signup").onclick=()=>run(["cg-signup","cg-login"],async()=>{
      if(!email()||password().length<8){feedback.textContent="Enter a valid email and a password with at least 8 characters.";return;}
      const {data,error}=await supabaseClient.auth.signUp({email:email(),password:password(),options:{emailRedirectTo:location.origin+"/login.html"}});
      if(error) throw error;
      feedback.textContent=data.session?"Account created and signed in.":"Account created. Check your inbox and confirm your email before signing in.";
      await showAuth(feedback.textContent);
    });
    $("cg-login").onclick=()=>run(["cg-signup","cg-login"],async()=>{
      if(!email()||!password()){feedback.textContent="Enter your email and password.";return;}
      const {data,error}=await supabaseClient.auth.signInWithPassword({email:email(),password:password()});
      if(error) throw error;
      if(!data.session) throw new Error("Sign-in returned no session. Try again.");
      await showAuth("Signed in. Your session is saved in this browser.");
    });
    $("cg-resend").onclick=()=>run(["cg-resend"],async()=>{
      if(!email()){feedback.textContent="Enter the email address you registered with.";return;}
      const {error}=await supabaseClient.auth.resend({type:"signup",email:email(),options:{emailRedirectTo:location.origin+"/login.html"}});
      if(error) throw error;
      feedback.textContent="If the account needs confirmation, a new email has been sent. Check spam too.";
    });
    $("cg-reset").onclick=()=>run(["cg-reset"],async()=>{
      if(!email()){feedback.textContent="Enter your account email first.";return;}
      const {error}=await supabaseClient.auth.resetPasswordForEmail(email(),{redirectTo:location.origin+"/login.html"});
      if(error) throw error;
      feedback.textContent="If an account exists for that address, a password-reset email has been sent. Open it on this device.";
    });
    $("cg-magic-link").onclick=()=>run(["cg-magic-link"],async()=>{
      if(!email()){feedback.textContent="Enter your email address.";return;}
      const {error}=await supabaseClient.auth.signInWithOtp({email:email(),options:{emailRedirectTo:location.origin+"/login.html"}});
      if(error) throw error;
      feedback.textContent="If the address is eligible, a sign-in link has been sent. Open it on this device.";
    });
    $("cg-google").onclick=()=>run(["cg-google"],async()=>{
      const {data,error}=await supabaseClient.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/login.html",queryParams:{access_type:"offline",prompt:"select_account"}}});
      if(error){
        if(/missing OAuth secret|unsupported provider/i.test(error.message||"")) throw new Error("Google sign-in is not configured on the Supabase server yet. Add the Google OAuth Client ID and Client Secret in Supabase → Authentication → Sign In / Providers → Google, then retry.");
        throw error;
      }
      if(data?.url) location.assign(data.url);
    });
    $("cg-save-password").onclick=()=>run(["cg-save-password"],async()=>{
      const next=$("cg-new-password").value;
      if(next.length<8){feedback.textContent="Choose a password with at least 8 characters.";return;}
      const {error}=await supabaseClient.auth.updateUser({password:next});
      if(error) throw error;
      recovery.hidden=true; $("cg-new-password").value="";
      feedback.textContent="Password updated successfully. You are signed in.";
      await showAuth();
    });
    const leaveAccount=async(message)=>{
      const {error}=await supabaseClient.auth.signOut({scope:"local"});
      if(error) throw error;
      $("cg-email").value="";
      $("cg-password").value="";
      await showAuth(message);
    };
    $("cg-signout").onclick=()=>run(["cg-signout","cg-switch-account"],async()=>{
      await leaveAccount("You are signed out. Your local game progress has not been deleted.");
    });
    $("cg-switch-account").onclick=()=>run(["cg-signout","cg-switch-account"],async()=>{
      await leaveAccount("Previous account signed out. Enter the other account's details or choose Google to continue.");
      $("cg-email").focus();
    });
  }
  const mergeRecent = (remote, local, limit) => [...new Set([
    ...(Array.isArray(remote) ? remote : []), ...(Array.isArray(local) ? local : [])
  ].filter(value => typeof value === "string" && value.length <= 600))].slice(-limit);
  function cloudSavePayload() {
    const st = storeRef() || {};
    return {
      player_seed: String(st.playerSeed || "").slice(0, 100),
      generated_word_history: (Array.isArray(st.generatedWordHistory) ? st.generatedWordHistory : []).filter(v => typeof v === "string").slice(-90),
      generated_puzzle_history: (Array.isArray(st.generatedPuzzleHistory) ? st.generatedPuzzleHistory : []).filter(v => typeof v === "string").slice(-24),
      generated_count: Math.max(0, Math.min(1000000, Number(st.generatedCount) || 0)),
      selected_char_id: String(st.selectedCharId || "c01").slice(0, 40),
      companion_bond_xp: Math.max(0, Math.min(1000000, Number(addon.bond) || 0))
    };
  }
  async function syncCloud() {
    if (!supabaseClient || cloudSyncBusy) return;
    cloudSyncBusy = true;
    try {
      const st = storeRef();
      const {data:{user}} = await supabaseClient.auth.getUser();
      if (!user || !(user.email_confirmed_at || user.confirmed_at || user.app_metadata?.provider === "google")) return;
      const [{data:profile,error:pRead},{data:saveRow,error:sRead}] = await Promise.all([
        supabaseClient.from("profiles").select("id,display_name,avatar,bio").eq("id",user.id).maybeSingle(),
        supabaseClient.from("player_game_saves").select("save_data").eq("user_id",user.id).maybeSingle()
      ]);
      if (pRead) throw pRead;
      if (sRead) throw sRead;
      cloudSyncApplying = true;
      if (profile && st) {
        const localName = String(st.playerName || "");
        const localAvatar = String(st.playerAvatar || "");
        const localBio = String(st.playerBio || "");
        st.playerName = localName && localName !== "Puzzle Explorer" ? localName : (profile.display_name || "Puzzle Explorer");
        st.playerAvatar = localAvatar && localAvatar !== "🧩" ? localAvatar : (profile.avatar || "🧩");
        st.playerBio = localBio || profile.bio || "";
      }
      const remote = saveRow?.save_data || {};
      if (st) {
        st.playerSeed = String(remote.player_seed || st.playerSeed || "");
        st.generatedWordHistory = mergeRecent(remote.generated_word_history, st.generatedWordHistory, 90);
        st.generatedPuzzleHistory = mergeRecent(remote.generated_puzzle_history, st.generatedPuzzleHistory, 24);
        st.generatedCount = Math.max(Number(remote.generated_count)||0, Number(st.generatedCount)||0);
        if (remote.selected_char_id) st.selectedCharId = String(remote.selected_char_id).slice(0,40);
      }
      addon.bond = Math.max(Number(addon.bond)||0, Number(remote.companion_bond_xp)||0);
      write(addon);
      if (typeof window.saveStore === "function") window.saveStore();
      cloudHydrated = true;
      const current = storeRef() || {};
      const profileRow = {
        id:user.id,
        display_name:String(current.playerName || "Puzzle Explorer").trim().slice(0,18) || "Puzzle Explorer",
        avatar:String(current.playerAvatar || "🧩").slice(0,16),
        bio:String(current.playerBio || "").slice(0,160)
      };
      const [{error:pWrite},{error:sWrite}] = await Promise.all([
        supabaseClient.from("profiles").upsert(profileRow, {onConflict:"id"}),
        supabaseClient.from("player_game_saves").upsert({user_id:user.id,save_data:cloudSavePayload(),updated_at:new Date().toISOString()}, {onConflict:"user_id"})
      ]);
      if (pWrite) throw pWrite;
      if (sWrite) throw sWrite;
      const feedback = $("cg-auth-feedback");
      if (feedback) feedback.textContent = "Cloud save is synced. Your profile and AI crossword history are available on this account.";
      const storage = $("profile-cloud-storage");
      if (storage) storage.textContent = "Cloud synced";
      const note = $("profile-cloud-note");
      if (note) note.textContent = "Profile details and AI crossword history sync across devices. Local images remain on this device.";
      window.renderProfilePage?.();
    } catch (error) {
      console.warn("[Crossword Go cloud sync]", error);
      const feedback = $("cg-auth-feedback");
      if (feedback) feedback.textContent = "Cloud sync is temporarily unavailable. Your local progress is safe; it will retry after your next change.";
      const storage = $("profile-cloud-storage");
      if (storage) storage.textContent = "Sync paused";
    } finally {
      cloudSyncApplying = false;
      cloudSyncBusy = false;
    }
  }
  async function persistCloudSave() {
    if (!supabaseClient || !cloudHydrated || cloudSyncBusy) return;
    try {
      const {data:{user}} = await supabaseClient.auth.getUser();
      if (!user || !(user.email_confirmed_at || user.confirmed_at || user.app_metadata?.provider === "google")) return;
      const st = storeRef() || {};
      const [{error:pErr},{error:sErr}] = await Promise.all([
        supabaseClient.from("profiles").upsert({
          id:user.id,
          display_name:String(st.playerName || "Puzzle Explorer").trim().slice(0,18) || "Puzzle Explorer",
          avatar:String(st.playerAvatar || "🧩").slice(0,16),
          bio:String(st.playerBio || "").slice(0,160)
        }, {onConflict:"id"}),
        supabaseClient.from("player_game_saves").upsert({
          user_id:user.id, save_data:cloudSavePayload(), updated_at:new Date().toISOString()
        }, {onConflict:"user_id"})
      ]);
      if (pErr) throw pErr;
      if (sErr) throw sErr;
      const storage = $("profile-cloud-storage");
      if (storage) storage.textContent = "Cloud synced";
      const note = $("profile-cloud-note");
      if (note) note.textContent = "Profile details and AI crossword history are synced to your account.";
    } catch (error) {
      console.warn("[Crossword Go cloud save]", error);
      const storage = $("profile-cloud-storage");
      if (storage) storage.textContent = "Sync paused";
    }
  }
  function queueCloudSave() {
    if (!cloudHydrated || cloudSyncApplying) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(persistCloudSave, 1800);
  }
  const originalSaveStore = window.saveStore;
  if (typeof originalSaveStore === "function" && !originalSaveStore.__phase12CloudWrapped) {
    const wrappedSaveStore = function(...args) {
      const result = originalSaveStore.apply(this,args);
      queueCloudSave();
      return result;
    };
    wrappedSaveStore.__phase12CloudWrapped = true;
    window.saveStore = wrappedSaveStore;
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
      if (!session) { status.textContent = "Sign in on the Account page to view the global leaderboard."; return; }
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
  async function cloudQuestPanel() {
    const panel = addPanel("cg-cloud-quests", `
      <div class="panel-head"><h2>☁️ Verified Daily Quests</h2><span class="pill-badge">Server rewards</span></div>
      <p class="muted-copy">Complete published cloud crosswords to earn account-wide coins, XP and rank points. Progress resets at UTC midnight.</p>
      <p id="cg-cloud-quest-status" class="feedback-note" aria-live="polite">Checking account…</p>
      <div id="cg-cloud-quest-list" class="cg-cloud-quest-list"></div>
      <button id="cg-cloud-quest-refresh" class="cg-secondary" type="button">Refresh quests</button>`, "main");
    if (!panel || !supabaseClient) return;
    const status=$("cg-cloud-quest-status"), list=$("cg-cloud-quest-list");
    const load=async()=>{
      status.textContent="Loading verified quests…"; list.replaceChildren();
      const {data:{session}}=await supabaseClient.auth.getSession();
      if(!session){status.textContent="Sign in with a verified account to unlock server-backed quests. Your local practice quests remain available.";return;}
      const {data,error}=await supabaseClient.functions.invoke("daily-quests",{body:{action:"get_quests"}});
      if(error||data?.error){status.textContent="Cloud quests are temporarily unavailable.";return;}
      (data.quests||[]).forEach(q=>{
        const card=document.createElement("article"); card.className="cg-cloud-quest";
        const heading=document.createElement("h3"); heading.textContent=q.title;
        const desc=document.createElement("p"); desc.textContent=q.description;
        const track=document.createElement("div"); track.className="cg-cloud-quest-track";
        const fill=document.createElement("span"); fill.style.width=Math.min(100,(q.progress/q.target)*100)+"%"; track.append(fill);
        const meta=document.createElement("small"); meta.textContent=q.progress+"/"+q.target+" · "+q.coins+" coins · "+q.rank_points+" RP";
        const claim=document.createElement("button"); claim.type="button"; claim.className="primary";
        claim.textContent=q.claimed?"Claimed":q.progress>=q.target?"Claim reward":"In progress";
        claim.disabled=q.claimed||q.progress<q.target;
        claim.addEventListener("click",async()=>{
          claim.disabled=true; claim.textContent="Claiming…";
          const {data:result,error:claimError}=await supabaseClient.functions.invoke("daily-quests",{body:{action:"claim_quest",quest_id:q.id}});
          if(claimError||result?.error){status.textContent="Reward claim failed. Refresh and try again.";claim.disabled=false;claim.textContent="Claim reward";return;}
          status.textContent=result?.duplicate?"This reward was already claimed.":"Reward added to your cloud account.";
          await load();
        });
        card.append(heading,desc,track,meta,claim); list.append(card);
      });
      status.textContent="Verified progress · "+(data.date||"Today")+" (UTC). Rewards are stored on your account.";
    };
    $("cg-cloud-quest-refresh").addEventListener("click",load);
    await load();
    supabaseClient.auth.onAuthStateChange(()=>{load();});
  }

  async function verifiedAchievementsPanel() {
    const panel = addPanel("cg-verified-achievements", `
      <div class="profile-card-heading"><div><span class="eyebrow">ACCOUNT PROGRESSION</span><h2>Verified achievements</h2></div><span class="editor-icon">🏆</span></div>
      <p class="muted-copy">These milestones are calculated from completed, server-verified crosswords. They follow your account across devices.</p>
      <p id="cg-achievement-status" class="feedback-note" aria-live="polite">Checking account…</p>
      <div id="cg-verified-achievement-grid" class="achievement-grid"></div>
      <button id="cg-achievement-refresh" class="cg-secondary" type="button">Refresh achievements</button>`, "main");
    if (!panel) return;
    const status = $("cg-achievement-status");
    const grid = $("cg-verified-achievement-grid");
    const count = $("achievement-count");
    const load = async () => {
      grid.replaceChildren();
      if (!supabaseClient) { status.textContent = "Cloud connection is unavailable. Local achievements remain available."; return; }
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (!session) { status.textContent = "Sign in with a verified account to see achievements earned from cloud puzzles."; return; }
      status.textContent = "Loading verified achievements…";
      const { data, error } = await supabaseClient.functions.invoke("daily-quests", { body: { action: "get_achievements" } });
      if (error || data?.error || !Array.isArray(data?.achievements)) {
        status.textContent = "Verified achievements are temporarily unavailable. Refresh to try again.";
        return;
      }
      data.achievements.forEach((achievement) => {
        const card = document.createElement("article");
        card.className = "achievement-card " + (achievement.unlocked ? "earned" : "locked");
        const icon = document.createElement("div");
        icon.className = "achievement-icon";
        icon.textContent = achievement.unlocked ? achievement.icon : "🔒";
        const title = document.createElement("strong");
        title.textContent = achievement.title;
        const description = document.createElement("span");
        description.textContent = achievement.description;
        const progress = document.createElement("small");
        progress.textContent = Math.min(achievement.progress, achievement.target) + " / " + achievement.target;
        const state = document.createElement("small");
        state.textContent = achievement.unlocked ? "UNLOCKED · VERIFIED" : "LOCKED";
        card.append(icon, title, description, progress, state);
        grid.appendChild(card);
      });
      if (count) count.textContent = String(data.unlocked);
      status.textContent = data.unlocked + " of " + data.total + " account achievements unlocked.";
    };
    $("cg-achievement-refresh").addEventListener("click", load);
    await load();
    if (supabaseClient) supabaseClient.auth.onAuthStateChange(() => { load(); });
  }
  function init() {
    const path=location.pathname.split("/").pop();
    if(path==="index.html" || path==="") onboarding();
    if(path==="daily.html") { dailyExtras(); leaderboardPanel(); cloudQuestPanel(); }
    if(path==="profile.html") leaderboardPanel();
    if(path==="profile.html") companionPanel();
    if(path==="achievements.html") verifiedAchievementsPanel();
    if(path==="login.html") authPanel();
    if(path!=="login.html" && supabaseClient) {
      supabaseClient.auth.getSession().then(({data}) => {
        if(data?.session) syncCloud();
        else {
          const storage=$("profile-cloud-storage");
          if(storage) storage.textContent="On this device";
          const note=$("profile-cloud-note");
          if(note) note.textContent="Sign in to sync your player profile and AI crossword history across devices. Profile images stay on this device.";
        }
      }).catch(error=>console.warn("[Crossword Go auth session]",error));
      supabaseClient.auth.onAuthStateChange((event,session) => {
        if(session && (event==="SIGNED_IN" || event==="TOKEN_REFRESHED")) window.setTimeout(()=>syncCloud(),0);
        if(!session) {
          const storage=$("profile-cloud-storage");
          if(storage) storage.textContent="On this device";
        }
      });
    }
    bindCompletion();
    addEvent("install_or_visit",{page:path||"home"});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
  async function verifiedPuzzleAction(body) {
    if (!supabaseClient) throw new Error("Cloud authentication is not configured.");
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) throw new Error("Sign in with a verified account first.");
    const { data, error } = await supabaseClient.functions.invoke("submit-puzzle", { body });
    if (error) { const detail = error.context?.body?.error || error.message || "Puzzle verification request failed."; throw new Error(detail); }
    if (data?.error) throw new Error(data.error);
    return data;
  }
  const startVerifiedAttempt = (puzzleId) => verifiedPuzzleAction({action:"start",puzzle_id:puzzleId});
  const recordVerifiedHint = (attemptId) => verifiedPuzzleAction({action:"hint",attempt_id:attemptId});
  const submitVerifiedAttempt = (attemptId,answers) => verifiedPuzzleAction({action:"submit",attempt_id:attemptId,answers});
  const listPublishedPuzzles = async () => {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient.from("puzzles").select("id,slug,title,category,difficulty,grid").eq("published", true).order("created_at", {ascending:true});
    if (error) throw new Error(error.message || "Published puzzle catalogue unavailable.");
    return Array.isArray(data) ? data : [];
  };
  window.CrosswordGoCloud={
    get client(){return supabaseClient;},sync:syncCloud,track:addEvent,
    startVerifiedAttempt,recordVerifiedHint,submitVerifiedAttempt,listPublishedPuzzles
  };
})();
