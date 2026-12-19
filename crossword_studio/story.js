/* Phase 5 — Story Mode. Additive layer; keeps existing characters and puzzle UI intact. */
(() => {
  "use strict";
  const KEY = "cg_story_v1";
  const worlds = [
    { id:"sky", name:"Skybound Isles", subtitle:"The lost star map", icon:"☁️", scene:"sky", topic:"space", intro:"Restore the constellations before the islands drift apart." },
    { id:"wild", name:"Whispering Wilds", subtitle:"The forest awakens", icon:"🌿", scene:"wild", topic:"nature", intro:"Decode the ancient signs hidden among the roots." },
    { id:"forge", name:"Emberforge", subtitle:"The sleeping forge", icon:"🔥", scene:"forge", topic:"fantasy", intro:"Relight the forge and uncover the maker's secret." },
    { id:"tide", name:"Sunken Kingdom", subtitle:"Echoes below", icon:"🌊", scene:"tide", topic:"music", intro:"Follow the melodies through the drowned halls." },
    { id:"eclipse", name:"Eclipse Citadel", subtitle:"The final signal", icon:"🌌", scene:"eclipse", topic:"technology", intro:"Break the final cipher and face the Eclipse Keeper." }
  ];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } };
  let progress = read();
  progress.completed ||= [];
  progress.levelIds ||= {};
  progress.worldRewards ||= [];
  const write = () => localStorage.setItem(KEY, JSON.stringify(progress));
  const keyFor = (w,l) => worlds[w].id + "-" + l;
  const done = (w,l) => progress.completed.includes(keyFor(w,l));
  const worldDone = w => Array.from({length:10},(_,i)=>done(w,i+1)).every(Boolean);
  const unlocked = (w,l) => w===0 && l===1 || (l>1 && done(w,l-1)) || (l===1 && w>0 && worldDone(w-1));
  const $ = id => document.getElementById(id);

  function renderMap() {
    const host = $("story-worlds");
    if (!host) return;
    host.innerHTML = "";
    const completedCount = progress.completed.length;
    $("story-progress").textContent = completedCount + " / 50 levels";
    $("story-progress-fill").style.width = (completedCount/50*100) + "%";
    worlds.forEach((world,w) => {
      const open = w===0 || worldDone(w-1);
      const count = Array.from({length:10},(_,i)=>done(w,i+1)).filter(Boolean).length;
      const section = document.createElement("section");
      section.className = "story-world " + world.scene + (open ? "" : " world-locked");
      section.innerHTML = `
        <div class="story-world-art"><span class="world-orb"></span><span class="world-icon">${world.icon}</span><span class="world-landmark">${["🏝️","🌳","🏰","🗿","🏯"][w]}</span><span class="world-stars">✦ · ✧ · ✦</span></div>
        <div class="story-world-info"><div class="story-world-kicker">WORLD 0${w+1} · ${open ? "AVAILABLE" : "LOCKED"}</div><h2>${world.name}</h2><p>${world.subtitle}</p><small>${world.intro}</small><div class="story-world-progress"><span style="width:${count*10}%"></span></div><b>${count}/10 complete</b></div>
        <div class="story-levels" aria-label="${world.name} levels"></div>`;
      const levels = section.querySelector(".story-levels");
      for(let l=1;l<=10;l++){
        const canOpen=unlocked(w,l), isDone=done(w,l), btn=document.createElement("button");
        btn.type="button"; btn.className="story-level "+(isDone?"completed":canOpen?"available":"locked");
        btn.disabled=!canOpen; btn.setAttribute("aria-label",world.name+" level "+l+(isDone?", completed":canOpen?", available":", locked"));
        btn.innerHTML=isDone?"✓":canOpen?String(l):"🔒";
        if(canOpen) btn.addEventListener("click",()=>startLevel(w,l));
        levels.appendChild(btn);
      }
      host.appendChild(section);
    });
  }
  function startLevel(w,l) {
    const key=keyFor(w,l);
    let level=progress.levelIds[key] && store.customPuzzles.find(x=>x.id===progress.levelIds[key]);
    if(!level){
      const difficulty=l<=3?"easy":l<=7?"medium":"hard";
      level=buildFreshGeneratedLevel(worlds[w].topic,difficulty);
      level.title="Story · "+worlds[w].name+" · Level "+l;
      progress.levelIds[key]=level.id;
      write();
    }
    store.activeLevelId=level.id;
    saveStore();
    localStorage.setItem("cg_story_current",key);
    location.href="play.html?story="+encodeURIComponent(key);
  }
  function installCompletionHook() {
    if(typeof window.checkLevelCompletionUI!=="function" || window.checkLevelCompletionUI.__storyWrapped) return;
    const original=window.checkLevelCompletionUI;
    const wrapped=function(...args){
      const result=original.apply(this,args);
      const params=new URLSearchParams(location.search);
      const key=params.get("story") || localStorage.getItem("cg_story_current");
      if(!key || progress.completed.includes(key)) return result;
      const level=typeof getActiveLevel==="function"?getActiveLevel():null;
      if(!level || !Array.isArray(level.words) || !level.words.length || !level.words.every(word=>typeof isClueComplete==="function" && isClueComplete(word))) return result;
      progress.completed.push(key);
      const [worldId]=key.split("-");
      const w=worlds.findIndex(item=>item.id===worldId);
      if(w>=0 && worldDone(w) && !progress.worldRewards.includes(worldId)){
        progress.worldRewards.push(worldId);
        store.coins=(store.coins||0)+250;
        store.rankPoints=(store.rankPoints||0)+25;
        store.xp=(store.xp||0)+100;
        if(typeof window.syncHeaderUI==="function") window.syncHeaderUI();
        window.setTimeout(()=>alert("WORLD CLEARED! +250 coins · +25 rank points · +100 XP"),100);
      } else {
        window.setTimeout(()=>{const n=document.createElement("div");n.className="story-toast";n.textContent="Story level complete! Next stage unlocked.";document.body.appendChild(n);setTimeout(()=>n.remove(),2600);},100);
      }
      write(); saveStore();
      return result;
    };
    wrapped.__storyWrapped=true;
    window.checkLevelCompletionUI=wrapped;
  }
  if($("story-worlds")) renderMap();
  if(location.pathname.endsWith("play.html")) installCompletionHook();
  window.CrosswordGoStory={worlds,renderMap};
})();