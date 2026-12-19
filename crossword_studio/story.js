/* Phase 6 — Story bosses and encounter HUD. Keeps the existing hero artwork untouched. */
(() => {
  "use strict";
  const KEY = "cg_story_v1";
  const worlds = [
    { id:"sky", name:"Skybound Isles", subtitle:"The lost star map", icon:"☁️", scene:"sky", topic:"space", intro:"Restore the constellations before the islands drift apart.", boss:"The Storm Warden", bossIcon:"⚡", bossLine:"The Warden guards the final star map." },
    { id:"wild", name:"Whispering Wilds", subtitle:"The forest awakens", icon:"🌿", scene:"wild", topic:"nature", intro:"Decode the ancient signs hidden among the roots.", boss:"The Thorn Guardian", bossIcon:"🌳", bossLine:"The Guardian has sealed the forest's heart." },
    { id:"forge", name:"Emberforge", subtitle:"The sleeping forge", icon:"🔥", scene:"forge", topic:"fantasy", intro:"Relight the forge and uncover the maker's secret.", boss:"The Ash Colossus", bossIcon:"🗿", bossLine:"The Colossus protects the last living ember." },
    { id:"tide", name:"Sunken Kingdom", subtitle:"Echoes below", icon:"🌊", scene:"tide", topic:"music", intro:"Follow the melodies through the drowned halls.", boss:"The Abyss Siren", bossIcon:"🧜", bossLine:"The Siren's riddle keeps the kingdom asleep." },
    { id:"eclipse", name:"Eclipse Citadel", subtitle:"The final signal", icon:"🌌", scene:"eclipse", topic:"technology", intro:"Break the final cipher and face the Eclipse Keeper.", boss:"The Eclipse Keeper", bossIcon:"👁️", bossLine:"The Keeper stands between you and the Lost Lexicon." }
  ];
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(_){return {};}};
  let progress=read(); progress.completed ||= []; progress.levelIds ||= {}; progress.worldRewards ||= []; progress.levelRewards ||= [];
  const write=()=>localStorage.setItem(KEY,JSON.stringify(progress));
  const keyFor=(w,l)=>worlds[w].id+"-"+l;
  const done=(w,l)=>progress.completed.includes(keyFor(w,l));
  const worldDone=w=>Array.from({length:10},(_,i)=>done(w,i+1)).every(Boolean);
  const unlocked=(w,l)=>w===0&&l===1||(l>1&&done(w,l-1))||(l===1&&w>0&&worldDone(w-1));
  const $=id=>document.getElementById(id);
  const bossForKey=key=>{const m=/^(sky|wild|forge|tide|eclipse)-10$/.exec(key||"");return m?worlds.find(x=>x.id===m[1]):null;};

  function renderMap(){
    const host=$("story-worlds"); if(!host)return; host.innerHTML="";
    $("story-progress").textContent=progress.completed.length+" / 50 levels";
    $("story-progress-fill").style.width=(progress.completed.length/50*100)+"%";
    worlds.forEach((world,w)=>{
      const open=w===0||worldDone(w-1),count=Array.from({length:10},(_,i)=>done(w,i+1)).filter(Boolean).length;
      const section=document.createElement("section");
      section.className="story-world "+world.scene+(open?"":" world-locked");
      section.innerHTML=`<div class="story-world-art"><span class="world-orb"></span><span class="world-icon">${world.icon}</span><span class="world-landmark">${["🏝️","🌳","🏰","🗿","🏯"][w]}</span><span class="world-stars">✦ · ✧ · ✦</span></div>
      <div class="story-world-info"><div class="story-world-kicker">WORLD 0${w+1} · ${open?"AVAILABLE":"LOCKED"}</div><h2>${world.name}</h2><p>${world.subtitle}</p><small>${world.intro}</small><div class="story-world-progress"><span style="width:${count*10}%"></span></div><b>${count}/10 complete</b></div><div class="story-levels" aria-label="${world.name} levels"></div>`;
      const levels=section.querySelector(".story-levels");
      for(let l=1;l<=10;l++){
        const can=unlocked(w,l),isDone=done(w,l),btn=document.createElement("button");
        btn.type="button";btn.className="story-level "+(isDone?"completed":can?"available":"locked")+(l===10?" boss-level":"");
        btn.disabled=!can;btn.setAttribute("aria-label",world.name+" "+(l===10?"boss ":"")+"level "+l+(isDone?", completed":can?", available":", locked"));
        btn.innerHTML=isDone?"✓":l===10?"👑":can?String(l):"🔒";
        if(can)btn.addEventListener("click",()=>startLevel(w,l));levels.appendChild(btn);
      }
      host.appendChild(section);
    });
  }
  function startLevel(w,l){
    const key=keyFor(w,l);
    let level=progress.levelIds[key]&&store.customPuzzles.find(x=>x.id===progress.levelIds[key]);
    if(!level){
      level=buildFreshGeneratedLevel(worlds[w].topic,l<=3?"easy":l<=7?"medium":"hard");
      level.title="Story · "+worlds[w].name+" · "+(l===10?"BOSS":"Level "+l);
      progress.levelIds[key]=level.id;write();
    }
    store.activeLevelId=level.id;saveStore();location.href="play.html?story="+encodeURIComponent(key);
  }
  function bossMarkup(world){
    const card=document.createElement("section");card.className="boss-encounter";
    card.innerHTML=`<div class="boss-art" aria-hidden="true"><span class="boss-aura"></span><span class="boss-avatar">${world.bossIcon}</span></div><div class="boss-copy"><div class="boss-kicker">WORLD BOSS · FINAL ENCOUNTER</div><h2>${world.boss}</h2><p>${world.bossLine} Solve the clues to break its shield.</p><div class="boss-health-label"><span>Boss shield</span><strong class="boss-health-value">100%</strong></div><div class="boss-health-track"><span class="boss-health-fill"></span></div><small class="boss-hint">Each completed clue deals one hit.</small></div>`;
    return card;
  }
  function updateBoss(){
    const key=new URLSearchParams(location.search).get("story"),world=bossForKey(key);
    if(!world)return;
    const level=typeof getActiveLevel==="function"?getActiveLevel():null;
    if(!level||!Array.isArray(level.words)||!level.words.length)return;
    let card=$(".boss-encounter");
    if(!card){
      const board=$(".board-card");if(!board)return;
      card=bossMarkup(world);const banner=$("complete-banner");board.insertBefore(card,banner||board.firstChild);
    }
    const total=level.words.length,solved=level.words.filter(word=>typeof isClueComplete==="function"&&isClueComplete(word)).length;
    const hp=Math.max(0,Math.round((total-solved)/total*100));
    const fill=card.querySelector(".boss-health-fill"),value=card.querySelector(".boss-health-value");
    if(fill)fill.style.width=hp+"%";if(value)value.textContent=hp+"%";
    const previous=card.dataset.lastHp;
    if(previous!==undefined&&hp<Number(previous)){
      card.classList.remove("boss-hit");void card.offsetWidth;card.classList.add("boss-hit");
      const avatar=card.querySelector(".boss-avatar");
      if(avatar){avatar.classList.remove("boss-flinch");void avatar.offsetWidth;avatar.classList.add("boss-flinch");}
      const burst=document.createElement("span");burst.className="boss-damage-pop";burst.textContent=hp===0?"SHIELD BROKEN!":"−"+(Number(previous)-hp)+"%";
      card.querySelector(".boss-art")?.appendChild(burst);window.setTimeout(()=>burst.remove(),850);
      window.setTimeout(()=>card.classList.remove("boss-hit"),420);
    }
    card.dataset.lastHp=String(hp);
    card.classList.toggle("boss-defeated",hp===0);
    const hint=card.querySelector(".boss-hint");if(hint)hint.textContent=hp===0?"Shield broken — the world is saved!":"Each completed clue deals one hit · "+solved+"/"+total+" hits";
  }
  function installCompletionHook(){
    if(typeof window.checkLevelCompletionUI!=="function"||window.checkLevelCompletionUI.__storyWrapped)return;
    const original=window.checkLevelCompletionUI;
    const wrapped=function(...args){
      const result=original.apply(this,args);
      const key=new URLSearchParams(location.search).get("story");
      updateBoss();
      if(!key||progress.completed.includes(key))return result;
      const level=typeof getActiveLevel==="function"?getActiveLevel():null;
      if(!level||!Array.isArray(level.words)||!level.words.length||!level.words.every(word=>typeof isClueComplete==="function"&&isClueComplete(word)))return result;
      progress.completed.push(key);
      const w=worlds.findIndex(item=>key.startsWith(item.id+"-"));
      if(w>=0&&worldDone(w)&&!progress.worldRewards.includes(worlds[w].id)){
        progress.worldRewards.push(worlds[w].id);store.coins=(store.coins||0)+250;store.rankPoints=(store.rankPoints||0)+25;store.xp=(store.xp||0)+100;
        if(typeof window.syncHeaderUI==="function")window.syncHeaderUI();
        window.setTimeout(()=>alert("WORLD CLEARED! +250 coins · +25 rank points · +100 XP"),100);
      }else{
        window.setTimeout(()=>{const n=document.createElement("div");n.className="story-toast";n.textContent=key.endsWith("-10")?"BOSS DEFEATED! World restored.":"Story level complete! Next stage unlocked.";document.body.appendChild(n);setTimeout(()=>n.remove(),2600);},100);
      }
      const levelIndex=Number(key.split('-').pop());
      let rewardText='';
      if(!progress.levelRewards.includes(key)){
        progress.levelRewards.push(key);
        const coins=20+levelIndex*5, xp=10+levelIndex*2, rank=2;
        store.coins=(store.coins||0)+coins; store.xp=(store.xp||0)+xp; store.rankPoints=(store.rankPoints||0)+rank;
        rewardText=' +'+coins+' coins · +'+xp+' XP · +'+rank+' rank';
      }
      write();saveStore();
      if(typeof syncHeaderUI==='function')syncHeaderUI();
      renderMap();
      const toast=document.createElement('div');toast.className='story-toast';
      toast.textContent=(key.endsWith('-10')?'BOSS DEFEATED! World restored.':'Story level complete! Next stage unlocked.')+rewardText;
      document.body.appendChild(toast);window.setTimeout(()=>toast.remove(),3200);
      return result;
    };
    wrapped.__storyWrapped=true;window.checkLevelCompletionUI=wrapped;
  }
  if($("story-worlds"))renderMap();
  if(location.pathname.endsWith("play.html")){installCompletionHook();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",updateBoss);else updateBoss();}
  window.CrosswordGoStory={worlds,renderMap,updateBoss};
})();