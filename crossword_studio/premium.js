/* Crossword Go! — Premium UI layer. Loads after app.js. Does not change game rules. */
(function () {
  const I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
    quests: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z"/></svg>',
    heroes: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.2-6.5 8-6.5s7 2 8 6.5"/></svg>',
    profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5c1.2-2.4 3.1-3.5 5.5-3.5s4.3 1.1 5.5 3.5"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/></svg>',
    coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffc83d"/><circle cx="12" cy="12" r="7.2" fill="none" stroke="#d99a00" stroke-width="1.6"/><path d="M12 7.5v9M9.7 10c.4-1 1.4-1.4 2.3-1.4 1.3 0 2.3.6 2.3 1.6 0 2.2-4.8 1.1-4.8 3.4 0 1 1 1.7 2.4 1.7 1 0 2-.4 2.5-1.4" fill="none" stroke="#b07700" stroke-width="1.3" stroke-linecap="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 5.5 5 10.5A5 5 0 017 12.5c0-2 1-3 2-4 .3 1.4 1 2 1.8 2.2C10.5 8 11 5 12 2z" fill="#ff7a2f"/><path d="M12 22a3.5 3.5 0 01-3.5-3.5c0-2 1.8-2.8 3.5-5 1.7 2.200 3.5 3 3.5 5A3.5 3.5 0 0112 22z" fill="#ffd24a"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path class="s" d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8z" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg>'
  };
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const $ = (s, r) => (r || document).querySelector(s);
  const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
  function toast(msg) { const t = el(`<div class="toast">${msg}</div>`); document.body.appendChild(t); setTimeout(() => t.remove(), 1800); }

  /* ---------- head: fonts, manifest, icon, description ---------- */
  (function head() {
    const h = document.head;
    const add = (tag, attrs) => { const e = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); h.appendChild(e); };
    add('link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' });
    add('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap' });
    add('link', { rel: 'manifest', href: 'manifest.webmanifest' });
    document.querySelectorAll('link[rel="icon"]').forEach(n => n.remove());
    add('link', { rel: 'icon', type: 'image/svg+xml', href: 'icon.svg' });
    add('link', { rel: 'apple-touch-icon', href: 'icon.svg' });
    if (!$('meta[name="description"]')) add('meta', { name: 'description', content: 'Crossword Go! — a playful daily crossword game with quests, ranks and a companion character.' });
    add('meta', { property: 'og:title', content: 'Crossword Go!' });
    add('meta', { property: 'og:description', content: 'Daily crosswords, quests, ranks and a companion that cheers you on.' });
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  })();

  /* ---------- unified bottom nav ---------- */
  (function nav() {
    document.querySelectorAll('.bottom-game-nav,.game-bottom-nav').forEach(n => n.remove());
    const items = [
      ['index.html', 'Home', I.home, ['index.html', '']],
      ['daily.html', 'Quests', I.quests, ['daily.html']],
      ['play.html', 'Play', I.play, ['play.html']],
      ['story.html', 'Story', I.flag, ['story.html']],
      ['roster.html', 'Heroes', I.heroes, ['roster.html']],
      ['achievements.html', 'Achievements', I.sparkle, ['achievements.html']]
    ];
    const n = document.createElement('nav'); n.className = 'pnav'; n.setAttribute('aria-label', 'Main');
    n.innerHTML = items.map(([href, label, icon, on]) => {
      const isPlay = href === 'play.html';
      const cls = (isPlay ? 'play ' : '') + (on.includes(page) ? 'on' : '');
      return `<a href="${href}" class="${cls.trim()}" ${on.includes(page) ? 'aria-current="page"' : ''}>${isPlay ? `<span class="fab">${icon}</span>` : icon}<span class="lbl">${label}</span></a>`;
    }).join('');
    document.body.appendChild(n);
  })();


  /* Global top-left account/navigation drawer */
  (function installMenuDrawer(){
    if(document.querySelector('.cg-menu-overlay'))return;
    const overlay=document.createElement('div');overlay.className='cg-menu-overlay';overlay.innerHTML='<button class="cg-menu-backdrop" data-menu-close aria-label="Close menu"></button><aside class="cg-menu-drawer" aria-label="Main menu"><div class="cg-menu-head"><strong>Crossword Go!</strong><button type="button" data-menu-close aria-label="Close menu">×</button></div><a href="index.html">⌂ <span>Home</span></a><a href="play.html">▶ <span>Play</span></a><a href="story.html">🗺️ <span>Story Mode</span></a><a href="daily.html">☑ <span>Daily quests</span></a><a href="achievements.html">✦ <span>Achievements</span></a><a href="roster.html">♙ <span>Heroes</span></a><a href="profile.html">◎ <span>Player profile</span></a><a href="settings.html">⚙ <span>Settings</span></a><div class="cg-menu-divider"></div><a class="cg-menu-account" href="login.html">Sign in / Create account ↗</a></aside>';
    document.body.appendChild(overlay);
    const close=()=>{overlay.classList.remove('open');document.body.classList.remove('cg-menu-open');};
    document.addEventListener('click',e=>{if(e.target.closest('[data-menu-toggle]')){overlay.classList.add('open');document.body.classList.add('cg-menu-open');}if(e.target.closest('[data-menu-close]'))close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  })();

  /* ---------- home chips ---------- */
  function updateChips() {
    try {
      const c = $('#chip-coins'), s = $('#chip-streak');
      if (c) c.textContent = store.coins;
      if (s) s.textContent = store.streak;
    } catch (e) {}
  }
  if ($('.home-main')) {
    const chips = el(`<div class="chips"><span class="chip">${I.coin}<b id="chip-coins">0</b></span><span class="chip">${I.flame}<b id="chip-streak">0</b><span style="font-weight:800;font-size:.75rem;color:var(--p-ink-soft)">day streak</span></span></div>`);
    $('.home-main').prepend(chips);
    document.querySelectorAll('.home-start,.home-daily').forEach(a => a.classList.add('press'));
  }
  const _sync = window.syncHeaderUI;
  if (typeof _sync === 'function') {
    window.syncHeaderUI = syncHeaderUI = function () {
      _sync.apply(this, arguments); updateChips();
      const sb = $('#sound-btn'); if (sb) sb.innerHTML = (store.soundOn ? I.soundOn : I.soundOff);
    };
    try { window.syncHeaderUI(); } catch (e) {}
  }

  /* Persistent companion dock and optional speech */
  const companionVoiceKey = 'cg_companion_voice_enabled';
  const companionSizeKey = 'cg_companion_size';
  const voiceChoicePrefix = 'cg_companion_voice_for_';
  const voiceOn = () => localStorage.getItem(companionVoiceKey) === 'true';
  function currentCompanion() {
    try { return typeof getChar === 'function' ? getChar() : null; } catch (_) { return null; }
  }
  function getCompanionGender() {
    return String(currentCompanion()?.gender || '').trim().toLowerCase() === 'female' ? 'female' : 'male';
  }
  const voiceGenderPatterns = {
    female: /\b(female|woman|zira|samantha|ava|allison|susan|jenny|aria|libby|sonia|natasha|moira|tessa|karen|victoria|fiona)\b/i,
    male: /\b(male|man|david|mark|guy|ryan|george|daniel|james|fred|tom|oliver|liam)\b/i
  };
  let availableCompanionVoices = [];
  function getCharacterVoiceIndex() {
    const chars = Array.isArray(CHARACTERS) ? CHARACTERS : [];
    const id = currentCompanion()?.id || (typeof store !== 'undefined' ? store.selectedCharId : null);
    const found = chars.findIndex(ch => ch.id === id);
    return found >= 0 ? found : 0;
  }
  function getCharacterVoiceKey() {
    return voiceChoicePrefix + String(currentCompanion()?.id || 'default');
  }
  function preferredVoicePool(voices) {
    const english = voices.filter(v => /^en([_-]|$)/i.test(v.lang || ''));
    return english.length ? english : voices;
  }
  function characterVoicePool(voices) {
    const pool = preferredVoicePool(voices);
    const gender = getCompanionGender();
    const pattern = voiceGenderPatterns[gender];
    const matched = pool.filter(v => pattern.test((v.name || '') + ' ' + (v.voiceURI || '')));
    // Some browsers expose no gender metadata. Keep those voices available and use
    // a character-specific pitch profile rather than falsely claiming a gender match.
    return matched.length ? matched : pool;
  }
  function selectedCompanionVoice() {
    const pool = characterVoicePool(availableCompanionVoices);
    if (!pool.length) return null;
    const saved = localStorage.getItem(getCharacterVoiceKey());
    if (saved) {
      const match = pool.find(v => v.voiceURI === saved);
      if (match) return match;
    }
    return pool[(getCharacterVoiceIndex() * 3) % pool.length] || pool[0] || null;
  }
  function refreshVoicePicker() {
    const picker = document.querySelector('[data-companion-voice-select]');
    if (!picker) return;
    const current = localStorage.getItem(getCharacterVoiceKey()) || '';
    const compatibleVoices = characterVoicePool(availableCompanionVoices);
    picker.replaceChildren();
    if (!compatibleVoices.length) {
      const option = document.createElement('option');
      option.value = ''; option.textContent = 'No system voices found';
      picker.appendChild(option); picker.disabled = true; return;
    }
    picker.disabled = false;
    const automatic = document.createElement('option');
    automatic.value = ''; automatic.textContent = 'Auto voice for character';
    picker.appendChild(automatic);
    compatibleVoices.forEach(voice => {
      const option = document.createElement('option');
      option.value = voice.voiceURI;
      option.textContent = voice.name + ' (' + voice.lang + ')';
      picker.appendChild(option);
    });
    picker.value = current;
    if (picker.value !== current) picker.value = '';
  }
  function speakCompanion(line) {
    if (!voiceOn() || !line || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    if (voices.length) availableCompanionVoices = voices;
    if (!availableCompanionVoices.length) {
      const retry = () => {
        availableCompanionVoices = synth.getVoices();
        if (!availableCompanionVoices.length) return;
        synth.removeEventListener('voiceschanged', retry);
        refreshVoicePicker();
        speakCompanion(line);
      };
      synth.addEventListener('voiceschanged', retry);
      return;
    }
    refreshVoicePicker();
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(String(line).slice(0, 220));
    const index = getCharacterVoiceIndex();
    const gender = getCompanionGender();
    const selectedVoice = selectedCompanionVoice();
    if (selectedVoice) utterance.voice = selectedVoice;
    const pitchProfiles = [1.34, 0.78, 1.48, 0.88, 1.22, 0.94, 1.42, 0.82, 1.52, 0.9, 1.28, 0.86, 1.16, 1.04, 1.46, 0.76, 1.38, 0.98, 1.18, 0.84];
    const rateProfiles = [1.12, 0.88, 1.2, 1.04, 0.92, 0.86, 1.16, 1.08, 0.9, 0.82, 1.22, 0.94, 0.88, 1.18, 1.1, 0.84, 1.14, 1.02, 0.9, 0.86];
    const genderPitch = gender === 'female' ? 1.08 : 0.92;
    utterance.pitch = Math.max(0.5, Math.min(2, pitchProfiles[index % pitchProfiles.length] * genderPitch));
    utterance.rate = rateProfiles[index % rateProfiles.length];
    utterance.volume = 1;
    const rig = document.querySelector('.page-play .character-rig');
    const dock = document.querySelector('.page-play .companion-dock');
    utterance.onstart = () => { rig?.classList.add('react-speaking'); dock?.classList.add('cg-ai-speaking'); };
    utterance.onend = utterance.onerror = () => { rig?.classList.remove('react-speaking'); dock?.classList.remove('cg-ai-speaking'); };
    synth.speak(utterance);
  }
  function installVoicePicker() {
    const picker = document.querySelector('[data-companion-voice-select]');
    if (!picker || picker.dataset.ready === 'true') return;
    picker.dataset.ready = 'true';
    picker.addEventListener('change', () => {
      if (picker.value) localStorage.setItem(getCharacterVoiceKey(), picker.value);
      else localStorage.removeItem(getCharacterVoiceKey());
      if (voiceOn()) speakCompanion('Voice updated.');
    });
    refreshVoicePicker();
  }
  if ('speechSynthesis' in window) {
    const loadVoices = () => {
      availableCompanionVoices = window.speechSynthesis.getVoices();
      refreshVoicePicker();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }
  function setVoice(enabled) {
    localStorage.setItem(companionVoiceKey, String(!!enabled));
    document.querySelectorAll('[data-companion-voice]').forEach(b => { b.setAttribute('aria-pressed', String(!!enabled)); b.textContent = enabled ? '🔊 Voice on' : '🔇 Voice off'; });
    if (!enabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }
  function setCompanionSize(size) {
    const safeSize = ['compact','large','xl'].includes(size) ? size : 'large';
    localStorage.setItem(companionSizeKey, safeSize); document.body.dataset.companionSize = safeSize;
    document.querySelectorAll('[data-companion-size]').forEach(s => s.value = safeSize);
  }
  if ($('.page-play .character-panel')) {
    const panel = $('.page-play .character-panel');
    const dock = document.createElement('aside'); dock.className = 'companion-dock'; dock.setAttribute('aria-label', 'Your crossword companion');
    const tools = document.createElement('div'); tools.className = 'companion-dock-tools';
    tools.innerHTML = '<span class="companion-live">YOUR COMPANION</span><button type="button" data-companion-voice aria-pressed="false">🔇 Voice off</button><label class="companion-voice-label">Character voice<select data-companion-voice-select aria-label="Choose this character voice"></select></label>';
    dock.appendChild(panel); dock.appendChild(tools); const workspace = document.querySelector('.page-play .workspace'); const board = workspace && workspace.querySelector(':scope > .board-card'); const clues = workspace && workspace.querySelector(':scope > .clues-panel'); if (workspace) { dock.classList.add('cg-companion-workspace-item'); if (board) board.insertAdjacentElement('afterend', dock); else if (clues) workspace.insertBefore(dock, clues); else workspace.appendChild(dock); workspace.classList.add('cg-workspace-ready'); }
    tools.querySelector('[data-companion-voice]').addEventListener('click', () => { const next = !voiceOn(); setVoice(next); if (next) speakCompanion('I am here. Let us solve this crossword together!'); });
    setVoice(voiceOn()); installVoicePicker(); setCompanionSize(localStorage.getItem(companionSizeKey) || 'large');
    const originalRefresh = window.refreshCharacterUI;
    if (typeof originalRefresh === 'function') window.refreshCharacterUI = refreshCharacterUI = function(line, mood) { const result = originalRefresh.apply(this, arguments); if (line) speakCompanion(line); return result; };
  }
  document.querySelectorAll('[data-companion-size]').forEach(s => { s.addEventListener('change', () => setCompanionSize(s.value)); s.value = localStorage.getItem(companionSizeKey) || 'large'; });
  /* AI companion chat — keeps the existing character and stage artwork intact. */
  function mountCompanionChat(dock) {
    if (!dock || dock.querySelector('.cg-ai-chat')) return;
    const panel = document.createElement('section');
    panel.className = 'cg-ai-chat';
    panel.innerHTML = '<button type="button" class="cg-ai-toggle" aria-expanded="false">💬 Chat with me</button><div class="cg-ai-body" hidden><div class="cg-ai-messages" aria-live="polite"><p class="cg-ai-welcome">Ask me for a hint, a word meaning, or a little strategy.</p></div><form class="cg-ai-form"><input class="cg-ai-input" maxlength="500" placeholder="Ask your companion…" aria-label="Message your companion"><button type="submit">Send</button></form><p class="cg-ai-status" aria-live="polite"></p></div>';
    dock.appendChild(panel);
    const toggle = panel.querySelector('.cg-ai-toggle');
    const body = panel.querySelector('.cg-ai-body');
    const messages = panel.querySelector('.cg-ai-messages');
    const form = panel.querySelector('.cg-ai-form');
    const input = panel.querySelector('.cg-ai-input');
    const status = panel.querySelector('.cg-ai-status');
    const history = [];
    const addMessage = (who, text) => {
      const item = document.createElement('p');
      item.className = 'cg-ai-message ' + who;
      item.textContent = text;
      messages.appendChild(item);
      messages.scrollTop = messages.scrollHeight;
    };
    toggle.addEventListener('click', () => {
      const open = body.hidden;
      body.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '✕ Close chat' : '💬 Chat with me';
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message) return;
      if (message.length > 500) return;
      const cloud = window.CrosswordGoCloud;
      const client = cloud && cloud.client;
      if (!client) { status.textContent = 'Cloud connection is still loading. Try again in a moment.'; return; }
      const { data: { session } } = await client.auth.getSession();
      if (!session) { status.textContent = 'Sign in from the Account page to chat with your AI companion.'; return; }
      input.value = '';
      addMessage('user', message);
      status.textContent = 'Thinking…';
      const rig = document.querySelector('.page-play .character-rig');
      rig?.classList.remove('react-happy','react-oops'); rig?.classList.add('react-think');
      const context = {
        character: (() => { try { return getChar()?.name || document.getElementById('char-name-label')?.textContent || 'your companion'; } catch (_) { return 'your companion'; } })(),
        personality: (() => {
          try {
            const ch = getChar();
            const personas = {
              Energetic: 'high-energy cheerleader; uses upbeat short phrases and celebrates momentum',
              Analytical: 'calm strategist; explains patterns and logical deductions step by step',
              Curious: 'inquisitive explorer; asks thoughtful questions and points out interesting word facts',
              Bold: 'fearless challenger; pushes the player toward difficult clues without being rude',
              Graceful: 'elegant and composed; speaks smoothly and values precision',
              Grounded: 'practical guide; gives clear, steady advice without hype',
              Bright: 'sunny optimist; uses cheerful language and light humor',
              Sharp: 'quick-witted decoder; spots concise clues and enjoys clever wordplay',
              Mystic: 'enigmatic storyteller; uses subtle mystery metaphors but keeps hints useful',
              Composed: 'measured tactician; plans ahead and avoids rushed guesses',
              Lively: 'playful competitor; keeps the pace lively and encouraging',
              Steady: 'patient builder; breaks hard clues into manageable steps',
              Poised: 'thoughtful mentor; calm, polished, and reassuring without empty praise',
              Driven: 'focused speed-runner; motivates efficient solving and smart streaks',
              Spirited: 'confident risk-taker; encourages bold but checked guesses',
              Methodical: 'precise teacher; uses systematic elimination and clear reasoning',
              Radiant: 'warm motivator; notices progress and celebrates small wins',
              Alert: 'observant scout; scans for crossing-letter patterns and overlooked details',
              Regal: 'confident commander; gives concise strategic direction',
              Veteran: 'experienced puzzle master; shares practical tactics and dry humor'
            };
            return personas[ch?.style] || 'friendly, concise crossword coach';
          } catch (_) { return 'friendly, concise crossword coach'; }
        })(),
        level: (() => { try { return getPlayerLevel(); } catch (_) { return 1; } })(),
        topic: (() => { try { return getActiveLevel()?.category || getActiveLevel()?.title || 'general'; } catch (_) { return 'general'; } })(),
        puzzleHint: document.getElementById('active-clue-text')?.textContent || 'No clue selected',
        clueNumberAndDirection: document.getElementById('active-clue-tag')?.textContent || '',
        visiblePattern: document.getElementById('active-pattern')?.textContent || '',
        progress: {
          letters: document.getElementById('progress-text')?.textContent || '',
          words: document.getElementById('words-text')?.textContent || '',
          combo: document.getElementById('combo-text')?.textContent || '',
          elapsed: document.getElementById('timer-text')?.textContent || ''
        },
        companionBond: (() => {
          try { return window.CrosswordGoCompanion?.getBond?.() || null; } catch (_) { return null; }
        })(),
        playerStats: (() => {
          try {
            const current = window.store || {};
            return {
              coins: Number(current.coins) || 0,
              streak: Number(current.streak) || 0,
              rank: current.rank || current.rankName || ''
            };
          } catch (_) { return {}; }
        })()
      };
      try {
        const { data, error } = await client.functions.invoke('companion-chat', {
          body: { message, history: history.slice(-12), context }
        });
        if (error) {
          let detail = error.message || 'AI request failed.';
          try { const payload = await error.context?.clone?.().json(); detail = payload?.error || detail; } catch (_) {}
          throw new Error(detail);
        }
        if (!data?.reply) throw new Error(data?.error || 'No reply received.');
        addMessage('companion', data.reply);
        history.push({ role: 'user', text: message }, { role: 'model', text: data.reply });
        if (history.length > 12) history.splice(0, history.length - 12);
        status.textContent = '';
        rig?.classList.remove('react-think','react-oops'); rig?.classList.add('react-happy');
        setTimeout(() => rig?.classList.remove('react-happy'), 1200);
        speakCompanion(data.reply);
        dock.classList.add('cg-ai-speaking');
        setTimeout(() => dock.classList.remove('cg-ai-speaking'), 900);
      } catch (err) {
        console.warn('[Crossword Go AI]', err);
        rig?.classList.remove('react-think','react-happy'); rig?.classList.add('react-oops');
        setTimeout(() => rig?.classList.remove('react-oops'), 900);
        let code = err?.context?.body?.error || err?.message || '';
        let httpStatus = err?.context?.status || err?.status || 0;
        try {
          const response = err?.context;
          if (response && typeof response.clone === 'function') {
            const payload = await response.clone().json();
            code = payload?.error || code;
          }
        } catch (_) {}
        status.textContent = /free_tier_not_confirmed/i.test(String(code)) ? 'AI chat is paused until the Gemini project is confirmed as Free Tier. This prevents accidental charges.' :
          /daily_companion_limit_reached/i.test(String(code)) ? 'You have reached today’s companion chat limit. Come back tomorrow.' :
          /429|quota|free_quota/i.test(String(code)) || httpStatus === 429 ? 'Free AI limit reached. Try again later.' :
          /503|ai_provider_unavailable|temporarily_unavailable/i.test(String(code)) || httpStatus === 503 || httpStatus === 502 ? 'The AI service is temporarily busy. Please try again in a minute.' :
          /ai_timeout|timeout/i.test(String(code)) || httpStatus === 504 ? 'The AI is taking too long to respond. Please try again.' :
          /gemini_access_denied|403/i.test(String(code)) ? 'Gemini rejected the API key or its permissions. Check the Gemini API key settings.' :
          /server_not_configured/i.test(String(code)) ? 'The AI server is missing a required secret. Check GEMINI_API_KEY in Supabase.' :
          /401|unauthorized/i.test(String(code)) || httpStatus === 401 ? 'Please sign in again.' :
          'AI request failed. Please try again.';
      }
    });
  }
  /* ---------- play page ---------- */
  if ($('.game-hud')) {
    const hud = $('.game-hud');
    const select = $('#level-select');
    const call = (fn) => () => { if (typeof window[fn] === 'function') window[fn](); };
    const mk = (cls, icon, label, fn) => { const b = document.createElement('button'); b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = icon; b.addEventListener('click', call(fn)); return b; };
    const dirLabel = $('#dir-label');
    hud.innerHTML = '';
    const back = document.createElement('a'); back.href = 'index.html'; back.className = 'hud-home'; back.setAttribute('aria-label', 'Home'); back.innerHTML = I.back;
    hud.appendChild(back);
    hud.appendChild(select);
    const timer = el('<div class="hud-timer"><small>TIME</small><b id="hud-time">00:00</b></div>'); timer.classList.add('hud-timer');
    hud.appendChild(timer);
    const snd = document.createElement('button'); snd.id = 'sound-btn'; snd.setAttribute('aria-label', 'Sound'); snd.innerHTML = I.soundOn; snd.addEventListener('click', call('toggleSound')); hud.appendChild(snd);
    const dir = mk('', I.swap, 'Switch direction', 'toggleDir');
    if (dirLabel) { dirLabel.style.display = 'none'; dir.appendChild(dirLabel); }
    hud.appendChild(dir);
    hud.appendChild(mk('hud-hint', I.bulb, 'Hint · 15 coins', 'showWordHint'));
    const more = document.createElement('button');
    more.className = 'hud-options';
    more.type = 'button';
    more.setAttribute('aria-label', 'Open puzzle options');
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('aria-controls', 'puzzle-options-menu');
    more.title = 'Puzzle options';
    more.innerHTML = I.more + '<span>Options</span>';
    hud.appendChild(more);
    const menu = document.createElement('div');
    menu.className = 'hud-menu';
    menu.id = 'puzzle-options-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Puzzle options');
    const closeMenu = () => {
      menu.classList.remove('open');
      more.setAttribute('aria-expanded', 'false');
    };
    const openMenu = () => {
      menu.classList.add('open');
      more.setAttribute('aria-expanded', 'true');
    };
    const mi = (icon, label, fn, confirmMsg) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitem');
      b.innerHTML = icon + '<span>' + label + '</span>';
      b.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (confirmMsg && !window.confirm(confirmMsg)) return;
        const action = window[fn];
        if (typeof action !== 'function') {
          toast(label + ' is unavailable right now.');
          return;
        }
        closeMenu();
        action();
      });
      return b;
    };
    menu.append(
      mi(I.sparkle, 'Reveal letter', 'revealLetter'),
      mi(I.check, 'Check word', 'checkWord'),
      mi(I.flag, 'Check whole puzzle', 'checkAll', 'Check the whole puzzle now?'),
      mi(I.trash, 'Clear grid', 'clearGrid', 'Clear every letter?')
    );
    hud.appendChild(menu);
    more.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      menu.classList.contains('open') ? closeMenu() : openMenu();
    });
    menu.addEventListener('click', event => event.stopPropagation());
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) && !more.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        more.focus();
      }
    });
    // timer mirror
    setInterval(() => { const t = $('#timer-text'), h = $('#hud-time'); if (t && h) h.textContent = t.textContent; }, 400);
    try { window.syncHeaderUI(); } catch (e) {}

    // fit the grid to the screen width
    function fitGrid() {
      const g = $('#grid'); if (!g || !g.children.length) return;
      const n = Math.round(Math.sqrt(g.children.length));
      const card = $('.board-card'); if (!card) return;
      const w = card.clientWidth - 16 - 8;
      const size = Math.max(18, Math.min(46, Math.floor((w - (n - 1)) / n)));
      document.documentElement.style.setProperty('--cell-size', size + 'px');
      document.documentElement.style.setProperty('--cell-font', Math.round(size * 0.52) + 'px');
    }
    const st = document.createElement('style');
    st.textContent = '.cell{font-size:var(--cell-font,18px)!important}.cell-num{font-size:calc(var(--cell-size)*.27)!important}';
    document.head.appendChild(st);
    const _render = window.renderPuzzle;
    if (typeof _render === 'function') {
      window.renderPuzzle = renderPuzzle = function () { const r = _render.apply(this, arguments); fitGrid(); return r; };
      try { fitGrid(); } catch (e) {}
    }
    window.addEventListener('resize', fitGrid);
    setTimeout(fitGrid, 150);

    /* ---------- completion celebration ---------- */
    let shownFor = null;
    const _complete = window.checkLevelCompletionUI;
    if (typeof _complete === 'function') {
      window.checkLevelCompletionUI = checkLevelCompletionUI = function () {
        let lvl, was;
        try { lvl = getActiveLevel(); was = store.claimedBonuses.includes(lvl.id); } catch (e) {}
        const r = _complete.apply(this, arguments);
        try {
          const now = store.claimedBonuses.includes(lvl.id);
          if (!was && now && shownFor !== lvl.id) { shownFor = lvl.id; setTimeout(() => showResult(lvl), 450); }
        } catch (e) {}
        return r;
      };
    }
    function fmt(s) { s = Math.max(0, s | 0); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
    function showResult(lvl) {
      const secs = (ensureLevelState(lvl).seconds) || 0;
      const words = lvl.words.length;
      const stars = secs <= words * 20 ? 3 : secs <= words * 45 ? 2 : 1;
      const m = el(`<div class="rmodal" role="dialog" aria-modal="true" aria-label="Puzzle complete">
        <div class="rcard">
          <h2>Puzzle Complete!</h2><p>${lvl.title}</p>
          <div class="stars">${[1, 2, 3].map(i => I.star.replace('class="s"', 'class="s' + (i <= stars ? ' on' : '') + '"')).join('')}</div>
          <div class="rstats">
            <div class="rstat"><small>TIME</small><b>${fmt(secs)}</b></div>
            <div class="rstat"><small>WORDS</small><b>${words}</b></div>
            <div class="rstat"><small>COINS</small><b>+${lvl.bonusCoins}</b></div>
            <div class="rstat"><small>XP · RP</small><b>+50 · +10</b></div>
          </div>
          <div class="rbtns">
            <button class="rbtn go" id="r-next">Next Level</button>
            <button class="rbtn share" id="r-share">Share Result</button>
            <button class="rbtn ghost" id="r-close">Keep viewing</button>
          </div></div></div>`);
      document.body.appendChild(m);
      $('#r-next', m).onclick = () => { m.remove(); if (typeof goNextLevel === 'function') goNextLevel(); };
      $('#r-share', m).onclick = () => { try { copyShareSummary(); toast('Result copied!'); } catch (e) { toast('Could not copy'); } };
      $('#r-close', m).onclick = () => m.remove();
      confetti();
    }
    function confetti() {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cols = ['#ffc83d', '#4d7cff', '#2fd36f', '#ff5a5f', '#b36bff', '#ff9a3d'];
      for (let i = 0; i < 70; i++) {
        const c = document.createElement('i'); c.className = 'confetti';
        c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
        c.style.animationDuration = 1.8 + Math.random() * 1.8 + 's'; c.style.animationDelay = Math.random() * .6 + 's';
        c.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        document.body.appendChild(c); setTimeout(() => c.remove(), 4800);
      }
    }
    const _kb = window.renderOnScreenKeyboard;
    if (typeof _kb === 'function') {
      window.renderOnScreenKeyboard = renderOnScreenKeyboard = function () {
        const r = _kb.apply(this, arguments);
        document.querySelectorAll('#onscreen-kb .kb-key').forEach(k => { if (k.textContent.trim() === '\u232b') k.classList.add('kb-del'); });
        return r;
      };
      try { window.renderOnScreenKeyboard(); } catch (e) {}
    }
    // Mount AI chat after the companion dock exists, even if other page scripts initialise late.
  function ensureCompanionChat() {
    const dock = document.querySelector('.page-play .companion-dock');
    if (dock) {
      mountCompanionChat(dock);
      return true;
    }
    return false;
  }
  if (!ensureCompanionChat()) {
    const observer = new MutationObserver(() => {
      if (ensureCompanionChat()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', ensureCompanionChat, { once: true });
    // A bounded retry also covers browsers restoring pages from the back-forward cache.
    let retries = 0;
    const retry = () => {
      if (ensureCompanionChat() || ++retries >= 20) return;
      setTimeout(retry, 150);
    };
    retry();
  }
  window.__cwShowResult = showResult; // for testing
  }
})();
