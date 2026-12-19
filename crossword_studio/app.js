// Upgraded Crossword Studio: 20 Male & Female characters, perks, streak & daily tracking,
// smart cursor/clue navigation, touch keyboard, audio SFX, and player progression.
const CHARACTERS = [
  { id: "c01", name: "Elena",    gender: "Female", style: "Energetic",  cost: 0,   perk: "+5 bonus coins per solved word",        bonusPerWord: 5,  streakStep: 2,  anim: "anim-bounce", longHair: true,  acc: "✨", emblem: "⚡", skin: "#fde68a", hair: "#be185d", shirt: "linear-gradient(180deg,#38bdf8,#0284c7)", collar: "#fbbf24", greet: "Let's light up this grid!" },
  { id: "c02", name: "Marcus",   gender: "Male",   style: "Analytical", cost: 0,   perk: "+3 streak bonus per word in a row",      bonusPerWord: 2,  streakStep: 4,  anim: "anim-steady", longHair: false, acc: "👓", emblem: "📐", skin: "#f3c69f", hair: "#1e293b", shirt: "linear-gradient(180deg,#475569,#1e293b)", collar: "#38bdf8", greet: "Steady logic wins every puzzle." },
  { id: "c03", name: "Clara",    gender: "Female", style: "Curious",    cost: 60,  perk: "+6 bonus coins per solved word",        bonusPerWord: 6,  streakStep: 2,  anim: "anim-sway",   longHair: true,  acc: "🌸", emblem: "🔎", skin: "#fed7aa", hair: "#7c3aed", shirt: "linear-gradient(180deg,#a855f7,#6d28d9)", collar: "#f472b6", greet: "Ooh, what clue is hiding next?" },
  { id: "c04", name: "Victor",   gender: "Male",   style: "Bold",       cost: 80,  perk: "+5 streak bonus per word in a row",      bonusPerWord: 3,  streakStep: 5,  anim: "anim-pulse",  longHair: false, acc: "⚔️", emblem: "🛡️", skin: "#e0ac69", hair: "#451a03", shirt: "linear-gradient(180deg,#ef4444,#991b1b)", collar: "#fbbf24", greet: "Straight into the toughest clues!" },
  { id: "c05", name: "Sophia",   gender: "Female", style: "Graceful",   cost: 100, perk: "+8 bonus coins per solved word",        bonusPerWord: 8,  streakStep: 3,  anim: "anim-sway",   longHair: true,  acc: "👑", emblem: "💎", skin: "#fde68a", hair: "#d97706", shirt: "linear-gradient(180deg,#ec4899,#9d174d)", collar: "#fde047", greet: "Elegance and accuracy go hand in hand." },
  { id: "c06", name: "Daniel",   gender: "Male",   style: "Grounded",   cost: 120, perk: "+6 streak bonus per word in a row",      bonusPerWord: 4,  streakStep: 6,  anim: "anim-steady", longHair: false, acc: "🧭", emblem: "🗺️", skin: "#c68642", hair: "#0f172a", shirt: "linear-gradient(180deg,#10b981,#047857)", collar: "#fef08a", greet: "Every crossing letter is a compass." },
  { id: "c07", name: "Hannah",   gender: "Female", style: "Bright",     cost: 140, perk: "+10 bonus coins per solved word",       bonusPerWord: 10, streakStep: 3,  anim: "anim-bounce", longHair: true,  acc: "☀️", emblem: "🌻", skin: "#fed7aa", hair: "#ea580c", shirt: "linear-gradient(180deg,#f59e0b,#b45309)", collar: "#fef3c7", greet: "Sunny vibes and sharp answers!" },
  { id: "c08", name: "Lucas",    gender: "Male",   style: "Sharp",      cost: 160, perk: "+7 streak bonus per word in a row",      bonusPerWord: 5,  streakStep: 7,  anim: "anim-pulse",  longHair: false, acc: "🎧", emblem: "🎛️", skin: "#f1c27d", hair: "#334155", shirt: "linear-gradient(180deg,#06b6d4,#0e7490)", collar: "#67e8f9", greet: "Tuned in and ready to decode." },
  { id: "c09", name: "Maya",     gender: "Female", style: "Mystic",     cost: 180, perk: "+12 bonus coins per solved word",       bonusPerWord: 12, streakStep: 4,  anim: "anim-sway",   longHair: true,  acc: "🌙", emblem: "🔮", skin: "#d99b66", hair: "#312e81", shirt: "linear-gradient(180deg,#6366f1,#3730a3)", collar: "#c4b5fd", greet: "The answer often echoes across words." },
  { id: "c10", name: "Julian",   gender: "Male",   style: "Composed",   cost: 200, perk: "+8 streak bonus per word in a row",      bonusPerWord: 6,  streakStep: 8,  anim: "anim-steady", longHair: false, acc: "🎩", emblem: "♟️", skin: "#fde68a", hair: "#1f2937", shirt: "linear-gradient(180deg,#334155,#0f172a)", collar: "#e2e8f0", greet: "Plan two intersections ahead." },
  { id: "c11", name: "Chloe",    gender: "Female", style: "Lively",     cost: 220, perk: "+14 bonus coins per solved word",       bonusPerWord: 14, streakStep: 4,  anim: "anim-bounce", longHair: true,  acc: "🎀", emblem: "⭐", skin: "#fed7aa", hair: "#db2777", shirt: "linear-gradient(180deg,#fb7185,#be123c)", collar: "#fde047", greet: "Let's knock out across and down!" },
  { id: "c12", name: "Ethan",    gender: "Male",   style: "Steady",     cost: 240, perk: "+9 streak bonus per word in a row",      bonusPerWord: 7,  streakStep: 9,  anim: "anim-steady", longHair: false, acc: "⚙️", emblem: "🔧", skin: "#e0ac69", hair: "#292524", shirt: "linear-gradient(180deg,#f97316,#9a3412)", collar: "#fed7aa", greet: "Built piece by piece, letter by letter." },
  { id: "c13", name: "Grace",    gender: "Female", style: "Poised",     cost: 260, perk: "+16 bonus coins per solved word",       bonusPerWord: 16, streakStep: 5,  anim: "anim-sway",   longHair: true,  acc: "🦋", emblem: "🌿", skin: "#f3c69f", hair: "#581c87", shirt: "linear-gradient(180deg,#14b8a6,#0f766e)", collar: "#99f6e4", greet: "Calm focus unlocks tricky clues." },
  { id: "c14", name: "Noah",     gender: "Male",   style: "Driven",     cost: 280, perk: "+10 streak bonus per word in a row",     bonusPerWord: 8,  streakStep: 10, anim: "anim-pulse",  longHair: false, acc: "🔥", emblem: "🚀", skin: "#c68642", hair: "#111827", shirt: "linear-gradient(180deg,#eab308,#854d0e)", collar: "#fef08a", greet: "Full speed toward completion!" },
  { id: "c15", name: "Isabella", gender: "Female", style: "Spirited",   cost: 300, perk: "+18 bonus coins per solved word",       bonusPerWord: 18, streakStep: 5,  anim: "anim-bounce", longHair: true,  acc: "🌹", emblem: "🔥", skin: "#e0ac69", hair: "#450a0a", shirt: "linear-gradient(180deg,#dc2626,#7f1d1d)", collar: "#fca5a5", greet: "Bold guesses and smart checks!" },
  { id: "c16", name: "Owen",     gender: "Male",   style: "Methodical", cost: 320, perk: "+11 streak bonus per word in a row",     bonusPerWord: 9,  streakStep: 11, anim: "anim-steady", longHair: false, acc: "📘", emblem: "🔬", skin: "#fed7aa", hair: "#475569", shirt: "linear-gradient(180deg,#3b82f6,#1d4ed8)", collar: "#bfdbfe", greet: "Every clue has a clear pattern." },
  { id: "c17", name: "Amelia",   gender: "Female", style: "Radiant",    cost: 340, perk: "+20 bonus coins per solved word",       bonusPerWord: 20, streakStep: 6,  anim: "anim-bounce", longHair: true,  acc: "✨", emblem: "🌟", skin: "#fde68a", hair: "#92400e", shirt: "linear-gradient(180deg,#c084fc,#7e22ce)", collar: "#f3e8ff", greet: "Shining through every row and column!" },
  { id: "c18", name: "Liam",     gender: "Male",   style: "Alert",      cost: 360, perk: "+12 streak bonus per word in a row",     bonusPerWord: 10, streakStep: 12, anim: "anim-pulse",  longHair: false, acc: "📡", emblem: "🛰️", skin: "#f1c27d", hair: "#0f172a", shirt: "linear-gradient(180deg,#0ea5e9,#0369a1)", collar: "#bae6fd", greet: "Scanning every crossing clue." },
  { id: "c19", name: "Victoria", gender: "Female", style: "Regal",      cost: 380, perk: "+22 bonus coins per solved word",       bonusPerWord: 22, streakStep: 6,  anim: "anim-sway",   longHair: true,  acc: "👑", emblem: "⚜️", skin: "#f3c69f", hair: "#1e1b4b", shirt: "linear-gradient(180deg,#8b5cf6,#4c1d95)", collar: "#fde047", greet: "Command the entire grid with ease." },
  { id: "c20", name: "Arthur",   gender: "Male",   style: "Veteran",    cost: 400, perk: "+14 streak bonus per word in a row",     bonusPerWord: 12, streakStep: 14, anim: "anim-steady", longHair: false, acc: "🏅", emblem: "🛡️", skin: "#e0ac69", hair: "#64748b", shirt: "linear-gradient(180deg,#059669,#064e3b)", collar: "#fbbf24", greet: "Master-level grid? Bring it on." }
];

const BUILTIN_LEVELS = [
  {
    id: "lvl1",
    title: "Level 1 • Cosmos & Code (15×15)",
    bonusCoins: 100,
    size: 15,
    words: [
      { id: "A1",  num: 1,  dir: "across", r: 0,  c: 1,  word: "PLANET",  clue: "Large world orbiting a star", hint: "6 letters; Earth or Jupiter." },
      { id: "A2",  num: 2,  dir: "across", r: 0,  c: 9,  word: "PIXEL",   clue: "Single point in a raster image", hint: "5 letters; digital screen dot." },
      { id: "A3",  num: 3,  dir: "across", r: 2,  c: 1,  word: "SOLAR",   clue: "Driven by sunlight", hint: "5 letters; solar panels." },
      { id: "A4",  num: 4,  dir: "across", r: 2,  c: 8,  word: "MATRIX",  clue: "Grid of values in rows and columns", hint: "6 letters; array structure." },
      { id: "A5",  num: 5,  dir: "across", r: 5,  c: 1,  word: "LANTERN", clue: "Enclosed lamp for carrying light", hint: "7 letters; glowing lamp." },
      { id: "A6",  num: 6,  dir: "across", r: 5,  c: 9,  word: "PRISM",   clue: "Transparent shape that disperses light", hint: "5 letters; refracts colors." },
      { id: "A7",  num: 7,  dir: "across", r: 8,  c: 1,  word: "CIPHER",  clue: "Secret code or encryption key", hint: "6 letters; encodes messages." },
      { id: "A8",  num: 8,  dir: "across", r: 8,  c: 9,  word: "BEACON",  clue: "Warning or guiding light", hint: "6 letters; signal light." },
      { id: "A9",  num: 9,  dir: "across", r: 11, c: 1,  word: "CHRONO",  clue: "Prefix associated with time", hint: "6 letters; time root." },
      { id: "A10", num: 10, dir: "across", r: 11, c: 8,  word: "VECTOR",  clue: "Arrow or directed magnitude", hint: "6 letters; physics/UI vector." },
      { id: "A11", num: 11, dir: "across", r: 13, c: 2,  word: "HORIZON", clue: "Line where sky meets distant earth", hint: "7 letters; distant edge." },
      { id: "A12", num: 12, dir: "across", r: 13, c: 10, word: "ATLAS",   clue: "Bound collection of maps", hint: "5 letters; map book." },
      { id: "D13", num: 13, dir: "down", r: 1,  c: 0,  word: "SPARK",   clue: "Small glowing flash or burst", hint: "5 letters; tiny bright flash." },
      { id: "D14", num: 14, dir: "down", r: 1,  c: 7,  word: "ORBIT",   clue: "Curved path around a celestial body", hint: "5 letters; satellite path." },
      { id: "D15", num: 15, dir: "down", r: 1,  c: 14, word: "NODE",    clue: "Connected point in a network", hint: "4 letters; network junction." },
      { id: "D16", num: 16, dir: "down", r: 3,  c: 3,  word: "ECHO",    clue: "Repeated sound reflection", hint: "4 letters; bounced audio." },
      { id: "D17", num: 17, dir: "down", r: 3,  c: 11, word: "QUEST",   clue: "Long search or adventure task", hint: "5 letters; journey goal." },
      { id: "D18", num: 18, dir: "down", r: 6,  c: 0,  word: "EMBER",   clue: "Glowing piece of coal or wood", hint: "5 letters; warm ash piece." },
      { id: "D19", num: 19, dir: "down", r: 6,  c: 6,  word: "VAULT",   clue: "Arched chamber or secure storage", hint: "5 letters; locked room." },
      { id: "D20", num: 20, dir: "down", r: 6,  c: 13, word: "ZENITH",  clue: "Highest point directly overhead", hint: "6 letters; peak sky point." },
      { id: "D21", num: 21, dir: "down", r: 9,  c: 4,  word: "PULSE",   clue: "Regular beat or signal spike", hint: "5 letters; rhythmic throb." },
      { id: "D22", num: 22, dir: "down", r: 9,  c: 10, word: "CLOUD",   clue: "Remote servers or sky vapor", hint: "5 letters; float or compute." },
      { id: "D23", num: 23, dir: "down", r: 10, c: 1,  word: "DRIFT",   clue: "Slow movement off course", hint: "5 letters; gentle glide." },
      { id: "D24", num: 24, dir: "down", r: 10, c: 14, word: "RUNE",    clue: "Ancient symbolic character", hint: "4 letters; carved mark." }
    ]
  },
  {
    id: "lvl2",
    title: "Level 2 • Foundry & Lore (15×15)",
    bonusCoins: 150,
    size: 15,
    words: [
      { id: "A1",  num: 1,  dir: "across", r: 0,  c: 2,  word: "ANVIL",   clue: "Heavy iron block used by smiths", hint: "5 letters; struck with a hammer." },
      { id: "A2",  num: 2,  dir: "across", r: 0,  c: 9,  word: "RELIC",   clue: "Historical or sacred artifact", hint: "5 letters; old keepsake." },
      { id: "A3",  num: 3,  dir: "across", r: 2,  c: 1,  word: "FORGE",   clue: "Furnace or metalworking shop", hint: "5 letters; hot metal shop." },
      { id: "A4",  num: 4,  dir: "across", r: 2,  c: 8,  word: "SCROLL",  clue: "Rolled sheet of parchment", hint: "6 letters; ancient roll." },
      { id: "A5",  num: 5,  dir: "across", r: 5,  c: 2,  word: "BRONZE",  clue: "Alloy of copper and tin", hint: "6 letters; classic medal metal." },
      { id: "A6",  num: 6,  dir: "across", r: 5,  c: 9,  word: "ALTAR",   clue: "Raised stone or table in a shrine", hint: "5 letters; ceremonial stand." },
      { id: "A7",  num: 7,  dir: "across", r: 8,  c: 1,  word: "GLYPH",   clue: "Carved or painted symbolic figure", hint: "5 letters; symbolic sign." },
      { id: "A8",  num: 8,  dir: "across", r: 8,  c: 8,  word: "TEMPLE",  clue: "Building dedicated to worship or study", hint: "6 letters; sanctuary structure." },
      { id: "A9",  num: 9,  dir: "across", r: 11, c: 1,  word: "HAMMER",  clue: "Tool with a heavy head for striking", hint: "6 letters; smith's tool." },
      { id: "A10", num: 10, dir: "across", r: 11, c: 9,  word: "CODEX",   clue: "Ancient manuscript in book form", hint: "5 letters; early bound book." },
      { id: "A11", num: 11, dir: "across", r: 13, c: 2,  word: "CRUCIBLE",clue: "Vessel for melting metals at high heat", hint: "8 letters; high-heat pot." },
      { id: "A12", num: 12, dir: "across", r: 13, c: 11, word: "SIGIL",   clue: "Inscribed seal or emblem", hint: "5 letters; mystic mark." },
      { id: "D13", num: 13, dir: "down", r: 1,  c: 0,  word: "ALLOY",   clue: "Blend of two or more metals", hint: "5 letters; brass or bronze." },
      { id: "D14", num: 14, dir: "down", r: 1,  c: 7,  word: "CHANT",   clue: "Rhythmic repeated vocal phrase", hint: "5 letters; sung verse." },
      { id: "D15", num: 15, dir: "down", r: 1,  c: 14, word: "CREST",   clue: "Plume or top emblem of a shield", hint: "5 letters; heraldic top." },
      { id: "D16", num: 16, dir: "down", r: 3,  c: 4,  word: "SLAG",    clue: "Glass-like residue from smelting", hint: "4 letters; furnace leftover." },
      { id: "D17", num: 17, dir: "down", r: 3,  c: 12, word: "TOTEM",   clue: "Emblematic spirit figure or carving", hint: "5 letters; carved symbol." },
      { id: "D18", num: 18, dir: "down", r: 6,  c: 0,  word: "WROUGHT", clue: "Beaten and shaped by hand", hint: "7 letters; wrought iron." },
      { id: "D19", num: 19, dir: "down", r: 6,  c: 6,  word: "CHARM",   clue: "Small trinket or enchanting spell", hint: "5 letters; bracelet piece." },
      { id: "D20", num: 20, dir: "down", r: 6,  c: 13, word: "MONOLITH",clue: "Single massive standing stone", hint: "8 letters; giant single rock." },
      { id: "D21", num: 21, dir: "down", r: 9,  c: 3,  word: "TONGS",   clue: "Pincer tool for gripping hot pieces", hint: "5 letters; holds hot metal." },
      { id: "D22", num: 22, dir: "down", r: 9,  c: 10, word: "QUILL",   clue: "Feather pen used for writing", hint: "5 letters; bird-feather pen." },
      { id: "D23", num: 23, dir: "down", r: 10, c: 1,  word: "SMELT",   clue: "Extract metal by heating ore", hint: "5 letters; ore melting." },
      { id: "D24", num: 24, dir: "down", r: 10, c: 14, word: "LORE",    clue: "Traditional knowledge and stories", hint: "4 letters; legends & history." }
    ]
  },
  {
    id: "lvl3",
    title: "Level 3 • Master Grid (17×17)",
    bonusCoins: 200,
    size: 17,
    words: [
      { id: "A1",  num: 1,  dir: "across", r: 0,  c: 1,  word: "SYNAPSE",  clue: "Junction between two neurons", hint: "7 letters; brain signal gap." },
      { id: "A2",  num: 2,  dir: "across", r: 0,  c: 10, word: "QUANTUM",  clue: "Smallest discrete packet of energy", hint: "7 letters; quantum physics." },
      { id: "A3",  num: 3,  dir: "across", r: 2,  c: 2,  word: "PARALLAX", clue: "Apparent shift from a new viewpoint", hint: "8 letters; depth cue." },
      { id: "A4",  num: 4,  dir: "across", r: 2,  c: 11, word: "TURBINE",  clue: "Rotary engine driven by fluid flow", hint: "7 letters; wind or steam rotor." },
      { id: "A5",  num: 5,  dir: "across", r: 5,  c: 1,  word: "CATALYST", clue: "Substance that speeds a reaction", hint: "8 letters; reaction booster." },
      { id: "A6",  num: 6,  dir: "across", r: 5,  c: 10, word: "FRACTAL",  clue: "Self-similar geometric pattern", hint: "7 letters; repeating detail." },
      { id: "A7",  num: 7,  dir: "across", r: 8,  c: 2,  word: "MERIDIAN", clue: "Line of longitude on Earth", hint: "8 letters; prime meridian." },
      { id: "A8",  num: 8,  dir: "across", r: 8,  c: 11, word: "ISOTOPE",  clue: "Variant of an element with neutrons", hint: "7 letters; same protons." },
      { id: "A9",  num: 9,  dir: "across", r: 11, c: 1,  word: "SOLSTICE", clue: "Longest or shortest day of the year", hint: "8 letters; June or December." },
      { id: "A10", num: 10, dir: "across", r: 11, c: 10, word: "PENTAGON", clue: "Five-sided polygon", hint: "8 letters; 5 angles." },
      { id: "A11", num: 11, dir: "across", r: 14, c: 1,  word: "ECLIPSE",  clue: "Alignment that blocks light from a body", hint: "7 letters; solar or lunar." },
      { id: "A12", num: 12, dir: "across", r: 14, c: 10, word: "HARMONIC", clue: "Integer multiple of a base frequency", hint: "8 letters; sound overtone." },
      { id: "A13", num: 13, dir: "across", r: 16, c: 4,  word: "AXIOM",    clue: "Statement accepted as self-evident", hint: "5 letters; starting truth." },
      { id: "D14", num: 14, dir: "down", r: 1,  c: 0,  word: "NEBULA",   clue: "Giant cloud of interstellar gas", hint: "6 letters; star nursery." },
      { id: "D15", num: 15, dir: "down", r: 1,  c: 9,  word: "MAGNET",   clue: "Object with north and south poles", hint: "6 letters; attracts iron." },
      { id: "D16", num: 16, dir: "down", r: 1,  c: 16, word: "VERTEX",   clue: "Corner point where edges meet", hint: "6 letters; polygon corner." },
      { id: "D17", num: 17, dir: "down", r: 3,  c: 5,  word: "LATTICE",  clue: "Regular repeating 3D arrangement", hint: "7 letters; crystal grid." },
      { id: "D18", num: 18, dir: "down", r: 3,  c: 13, word: "SPECTRUM", clue: "Continuous band of wavelengths", hint: "8 letters; light band." },
      { id: "D19", num: 19, dir: "down", r: 6,  c: 0,  word: "VORTEX",   clue: "Whirling mass of fluid or air", hint: "6 letters; spinning swirl." },
      { id: "D20", num: 20, dir: "down", r: 6,  c: 8,  word: "PENDULUM", clue: "Swinging weight on a pivot", hint: "8 letters; clock swing." },
      { id: "D21", num: 21, dir: "down", r: 6,  c: 15, word: "ZENITH",   clue: "Point directly overhead", hint: "6 letters; top of sky." },
      { id: "D22", num: 22, dir: "down", r: 9,  c: 3,  word: "EQUINOX",  clue: "Equal day and night date", hint: "7 letters; spring/autumn." },
      { id: "D23", num: 23, dir: "down", r: 9,  c: 12, word: "PHOTON",   clue: "Elementary particle of light", hint: "6 letters; light packet." },
      { id: "D24", num: 24, dir: "down", r: 12, c: 6,  word: "HELIX",    clue: "Spiral curve like DNA", hint: "5 letters; coiled shape." },
      { id: "D25", num: 25, dir: "down", r: 12, c: 14, word: "PRISM",    clue: "Splits white light into colors", hint: "5 letters; glass triangle." },
      { id: "D26", num: 26, dir: "down", r: 12, c: 16, word: "OCTAVE",   clue: "Eight-note musical interval", hint: "6 letters; 8 semitones." }
    ]
  }
];

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function parseDateKey(key) {
  const [y, m, day] = String(key || "").split("-").map(Number);
  if (!y || !m || !day) return null;
  return new Date(Date.UTC(y, m - 1, day));
}

function dayDiffUTC(prevKey, currKey) {
  const a = parseDateKey(prevKey);
  const b = parseDateKey(currKey);
  if (!a || !b) return null;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

const WORD_BANK = [
 ["AURORA","Natural light display near Earth's poles"],["COMPASS","Navigation tool that points north"],["CIPHER","Secret method of encoding a message"],["SOLAR","Related to the sun"],["PRISM","Glass shape that splits light"],["ORBIT","Path followed around a planet or star"],["PIXEL","Smallest unit of a digital image"],["ECHO","Sound reflected back to its source"],["ATLAS","Collection of maps"],["DRIFT","Slow movement away from a course"],
 ["GALAXY","Huge system of stars and dust"],["COMET","Icy body that grows a tail near the sun"],["METEOR","Space rock glowing in the atmosphere"],["NEBULA","Cloud of gas and dust in space"],["ROCKET","Vehicle launched beyond the atmosphere"],["PLANET","Large body orbiting a star"],["SATURN","Ringed planet in our solar system"],["LUNAR","Relating to the moon"],["COSMOS","The universe as an ordered whole"],["ECLIPSE","Event where one celestial body blocks light"],
 ["PUZZLE","Game that tests problem solving"],["RIDDLE","Question with a clever hidden answer"],["ENIGMA","Something difficult to understand"],["MYSTERY","Something not yet explained"],["CLUE","Hint that helps solve a problem"],["LOGIC","Reasoning based on valid principles"],["RHYME","Words with matching ending sounds"],["VERSE","Line or section of a poem"],["NOVEL","Long work of fictional prose"],["AUTHOR","Person who writes a book"],
 ["CASTLE","Fortified home of a ruler"],["KNIGHT","Armored warrior of medieval times"],["DRAGON","Mythical fire breathing creature"],["WIZARD","Person skilled in magic"],["SWORD","Bladed weapon with a handle"],["SHIELD","Protective piece of armor"],["CROWN","Headwear worn by a monarch"],["LEGEND","Traditional story from the past"],["RELIC","Object from an earlier time"],["QUEST","Journey to achieve a goal"],
 ["OCEAN","Vast body of salt water"],["CORAL","Marine animal that builds reefs"],["RIVER","Natural flowing watercourse"],["ISLAND","Land surrounded by water"],["FOREST","Large area covered with trees"],["DESERT","Dry region with little rainfall"],["VALLEY","Low land between hills"],["GLACIER","Slow moving mass of ice"],["VOLCANO","Mountain that can release lava"],["CANYON","Deep valley with steep sides"],
 ["GUITAR","String instrument played by strumming"],["PIANO","Keyboard instrument with hammers"],["MELODY","Sequence of musical notes"],["RHYTHM","Pattern of beats in music"],["TEMPO","Speed of a musical piece"],["CHORUS","Repeated section of a song"],["HARMONY","Combination of pleasing musical notes"],["DRUMS","Percussion instruments played by striking"],["FLUTE","Woodwind instrument with a clear tone"],["OPERA","Dramatic performance set to music"],
 ["PYTHON","Popular programming language named after a snake"],["BINARY","Number system using zero and one"],["SERVER","Computer that provides services to others"],["ROUTER","Device that directs network traffic"],["CLOUD","Remote network of computing resources"],["DATA","Facts collected for analysis"],["ALGORITHM","Step by step method for solving a task"],["VARIABLE","Named storage location in a program"],["MATRIX","Rectangular arrangement of values"],["VECTOR","Quantity with magnitude and direction"],
 ["ORCHID","Flower known for unusual shapes"],["TULIP","Cup shaped spring flower"],["MAPLE","Tree known for colorful autumn leaves"],["BAMBOO","Fast growing woody grass"],["BADGER","Burrowing mammal with a striped face"],["FALCON","Fast flying bird of prey"],["OTTER","Playful mammal that swims"],["PANDA","Black and white bear from China"],["KOALA","Tree dwelling Australian marsupial"],["TIGER","Large striped wild cat"],
 ["QUASAR","Extremely bright object powered by a distant black hole","space"],
 ["PULSAR","Rotating neutron star that sends regular signals","space"],
 ["ASTEROID","Rocky object orbiting the sun","space"],
 ["CRATER","Bowl shaped hole made by an impact","space"],
 ["COSMIC","Relating to the universe","space"],
 ["ZENITH","Highest point in the sky","space"],
 ["APOLLO","NASA program that sent humans to the moon","space"],
 ["VOYAGER","Space probe that explored the outer planets","space"],
 ["TITAN","Largest moon of Saturn","space"],
 ["MARS","Red planet next to Earth","space"],
 ["VENUS","Hottest planet in our solar system","space"],
 ["PLUTO","Dwarf planet beyond Neptune","space"],
 ["BADGER","Burrowing mammal with a striped face","nature"],
 ["OTTER","Playful mammal that swims","nature"],
 ["PANDA","Black and white bear from China","nature"],
 ["KOALA","Tree dwelling Australian marsupial","nature"],
 ["TIGER","Large striped wild cat","nature"],
 ["FALCON","Fast flying bird of prey","nature"],
 ["MAPLE","Tree known for colorful autumn leaves","nature"],
 ["BAMBOO","Fast growing woody grass","nature"],
 ["ORCHID","Flower known for unusual shapes","nature"],
 ["TULIP","Cup shaped spring flower","nature"],
 ["CEDAR","Aromatic evergreen tree","nature"],
 ["LOTUS","Water flower with broad floating leaves","nature"],
 ["REEF","Underwater ridge built by coral","nature"],
 ["MOSS","Small green plant growing in damp places","nature"],
 ["HERON","Long legged bird often found near water","nature"],
 ["CASTLE","Fortified home of a ruler","fantasy"],
 ["KNIGHT","Armored warrior of medieval times","fantasy"],
 ["DRAGON","Mythical fire breathing creature","fantasy"],
 ["WIZARD","Person skilled in magic","fantasy"],
 ["SWORD","Bladed weapon with a handle","fantasy"],
 ["SHIELD","Protective piece of armor","fantasy"],
 ["CROWN","Headwear worn by a monarch","fantasy"],
 ["LEGEND","Traditional story from the past","fantasy"],
 ["RELIC","Object from an earlier time","fantasy"],
 ["QUEST","Journey to achieve a goal","fantasy"],
 ["RUNE","Ancient symbolic character","fantasy"],
 ["ELIXIR","Magical or medicinal liquid","fantasy"],
 ["PYTHON","Popular programming language named after a snake","technology"],
 ["BINARY","Number system using zero and one","technology"],
 ["SERVER","Computer that provides services to others","technology"],
 ["ROUTER","Device that directs network traffic","technology"],
 ["CLOUD","Remote network of computing resources","technology"],
 ["DATA","Facts collected for analysis","technology"],
 ["MATRIX","Rectangular arrangement of values","technology"],
 ["VECTOR","Quantity with magnitude and direction","technology"],
 ["PIXEL","Smallest unit of a digital image","technology"],
 ["MODEM","Device that connects to an internet service","technology"],
 ["CACHE","Fast storage for frequently used data","technology"],
 ["SCRIPT","Small program used to automate a task","technology"],
 ["TOKEN","Unit of text processed by a language model","technology"],
 ["DEBUG","Find and fix errors in software","technology"],
 ["ATOM","Smallest unit of an element","science"],
 ["GENE","Unit of heredity in living things","science"],
 ["CELL","Basic structural unit of life","science"],
 ["LASER","Focused beam of amplified light","science"],
 ["FUSION","Joining atomic nuclei to release energy","science"],
 ["ENZYME","Protein that speeds up a reaction","science"],
 ["NEURON","Cell that carries nerve signals","science"],
 ["PROTON","Positively charged particle in an atom","science"],
 ["OPTIC","Related to sight or light","science"],
 ["PLASMA","State of matter found in stars","science"],
 ["DELTA","Change between two values","science"],
 ["SCALE","Tool or system for measuring size","science"],
 ["RIVER","Natural flowing watercourse","geography"],
 ["ISLAND","Land surrounded by water","geography"],
 ["DESERT","Dry region with little rainfall","geography"],
 ["VALLEY","Low land between hills","geography"],
 ["GLACIER","Slow moving mass of ice","geography"],
 ["CANYON","Deep valley with steep sides","geography"],
 ["DELTA","Landform at a river mouth","geography"],
 ["STRAIT","Narrow water passage between lands","geography"],
 ["PLATEAU","High flat area of land","geography"],
 ["BAY","Coastal inlet partly enclosed by land","geography"],
 ["NILE","Major river flowing through northeast Africa","geography"],
 ["ALPS","Mountain range in central Europe","geography"],
 ["LAHORE","Pakistani city known for gardens and historic sites","pakistan"],
 ["KARACHI","Pakistan's largest city and major seaport","pakistan"],
 ["ISLAMABAD","Capital city of Pakistan","pakistan"],
 ["INDUS","River central to the history of Pakistan","pakistan"],
 ["KARAKORAM","Mountain range containing K2","pakistan"],
 ["HUNZA","Mountain valley in Gilgit Baltistan","pakistan"],
 ["TAXILA","Ancient archaeological site near Islamabad","pakistan"],
 ["MOHENJO","First part of the name of an Indus Valley city","pakistan"],
 ["K2","Second highest mountain in the world","pakistan"],
 ["URDU","National language of Pakistan","pakistan"],
 ["PESHAWAR","Historic city near the Khyber Pass","pakistan"],
 ["QUETTA","Capital of Balochistan","pakistan"],
 ["MULTAN","Pakistani city known as the City of Saints","pakistan"],
 ["SINDH","Province in southeastern Pakistan","pakistan"],
 ["GUITAR","String instrument played by strumming","music"],
 ["PIANO","Keyboard instrument with hammers","music"],
 ["MELODY","Sequence of musical notes","music"],
 ["RHYTHM","Pattern of beats in music","music"],
 ["TEMPO","Speed of a musical piece","music"],
 ["CHORUS","Repeated section of a song","music"],
 ["HARMONY","Combination of pleasing musical notes","music"],
 ["DRUMS","Percussion instruments played by striking","music"],
 ["FLUTE","Woodwind instrument with a clear tone","music"],
 ["OPERA","Dramatic performance set to music","music"],
 ["LYRIC","Words of a song","music"],
 ["BASS","Low range of musical sound","music"],
 ["ACTOR","Person who performs a role","movies"],
 ["SCENE","A section of a film or play","movies"],
 ["SCRIPT","Written text for a film","movies"],
 ["CINEMA","Place where films are shown","movies"],
 ["COMEDY","Genre intended to make people laugh","movies"],
 ["DRAMA","Genre focused on emotional stories","movies"],
 ["TRAILER","Short preview of an upcoming film","movies"],
 ["CAMERA","Device used to record a film","movies"],
 ["DIRECTOR","Person who guides a film production","movies"],
 ["STUDIO","Company or place where films are made","movies"],
 ["CRICKET","Bat and ball sport popular in Pakistan","sports"],
 ["HOCKEY","Team sport played with curved sticks","sports"],
 ["TENNIS","Racket sport played over a net","sports"],
 ["SOCCER","Football game played mainly with the feet","sports"],
 ["BOXING","Combat sport fought with padded gloves","sports"],
 ["RUGBY","Team sport played with an oval ball","sports"],
 ["SPRINT","Short fast running race","sports"],
 ["GOAL","Score made by sending a ball into a target","sports"],
 ["UMPIRE","Official who enforces rules in a match","sports"],
 ["WICKET","Set of stumps and bails in cricket","sports"],
 ["BIRYANI","Spiced rice dish popular across South Asia","food"],
 ["SAMOSA","Fried pastry with a savory filling","food"],
 ["KEBAB","Seasoned meat cooked on a skewer or grill","food"],
 ["MANGO","Sweet tropical fruit with a large stone","food"],
 ["GUAVA","Tropical fruit with fragrant flesh","food"],
 ["LENTIL","Edible seed used in soups and daal","food"],
 ["NAAN","Soft flatbread baked in a hot oven","food"],
 ["SPICE","Aromatic ingredient used to flavor food","food"],
 ["HONEY","Sweet substance made by bees","food"],
 ["OLIVE","Small fruit used to make a cooking oil","food"],
 ["HISTORY","Study of events from the past","history"],
 ["EMPIRE","Group of lands ruled by one authority","history"],
 ["MOHENJO","Ancient city of the Indus Valley civilization","history"],
 ["PHARAOH","Ruler of ancient Egypt","history"],
 ["SULTAN","Muslim ruler or sovereign","history"],
 ["MUGHAL","Dynasty that ruled much of South Asia","history"],
 ["TREATY","Formal agreement between states","history"],
 ["ARCHIVE","Collection of historical records","history"],
 ["RELIC","Object preserved from the past","history"],
 ["DYNASTY","Series of rulers from one family","history"]
];
function getUniqueWordBank() {
  const unique = new Map();
  const localAIWords = typeof store !== "undefined" && Array.isArray(store.aiWordBank) ? store.aiWordBank : [];
  [...WORD_BANK, ...localAIWords].forEach(([word, clue, category]) => {
    const key = String(word || "").toUpperCase().replace(/[^A-Z]/g, "");
    const cleanClue = String(clue || "").trim().slice(0, 140);
    if (key.length < 3 || key.length > 11 || cleanClue.length < 6) return;
    const previous = unique.get(key);
    if (!previous || (!previous[2] && category) || (previous[2] === "general" && category && category !== "general")) {
      unique.set(key, [key, cleanClue, category || "general"]);
    }
  });
  return [...unique.values()];
}

function shuffledWordBank(seedText) {
  const arr = getUniqueWordBank();
  let seed = Array.from(String(seedText)).reduce((a,c)=>((a*31)+c.charCodeAt(0))>>>0, 2166136261);
  for (let i=arr.length-1;i>0;i--) { seed=(seed*1664525+1013904223)>>>0; const j=seed%(i+1); [arr[i],arr[j]]=[arr[j],arr[i]]; }
  return arr;
}
function buildDailyLevel() {
  const key = getTodayKey();
  const dailyWords = shuffledWordBank(`daily-${key}`).slice(0, 22);
  return autoBuildLevel(`daily_${key}`, `Daily Challenge (${key})`, 120, dailyWords);
}
function buildFreshGeneratedLevel(topic = "all", difficulty = "mixed") {
  const matchesDifficulty = word => {
    const length = String(word || "").length;
    return difficulty === "mixed" ||
      (difficulty === "easy" && length >= 3 && length <= 5) ||
      (difficulty === "medium" && length >= 5 && length <= 7) ||
      (difficulty === "hard" && length >= 7 && length <= 10);
  };
  if (!store.playerSeed) {
    store.playerSeed = `player_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
    saveStore();
  }
  const allWords = shuffledWordBank(`${store.playerSeed}-${Date.now()}-${Math.random()}-${topic}-${difficulty}`);
  const pool = allWords.filter(([word, clue, category]) =>
    (topic === "all" || category === topic || (topic === "nature" && category === "geography")) && matchesDifficulty(word)
  );
  const source = pool.length ? pool : allWords.filter(([word]) => matchesDifficulty(word));
  const recentWords = new Set(Array.isArray(store.generatedWordHistory) ? store.generatedWordHistory : []);
  const fresh = source.filter(([word]) => !recentWords.has(word));
  const selectedPool = fresh.length >= Math.min(8, source.length) ? fresh : source;
  const selected = selectedPool.slice(0, 22);
  const signature = selected.map(([word]) => word).sort().join("|");
  const priorSets = Array.isArray(store.generatedPuzzleHistory) ? store.generatedPuzzleHistory : [];
  if (priorSets.includes(signature) && selectedPool.length > selected.length) {
    const alternative = selectedPool.slice(1).concat(selectedPool.slice(0, 1)).slice(0, 22);
    if (alternative.map(([word]) => word).sort().join("|") !== signature) selected.splice(0, selected.length, ...alternative);
  }
  const id = `gen_${Date.now()}_${Math.floor(Math.random()*100000)}`;
  const categoryLabel = topic === "all" ? "Mixed Topics" : topic.charAt(0).toUpperCase() + topic.slice(1);
  const difficultyLabel = difficulty === "mixed" ? "Mixed" : difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  const level = autoBuildLevel(id, `${categoryLabel} • ${difficultyLabel} #${(store.generatedCount||0)+1}`, 90, selected);
  level.category = topic;
  level.difficulty = difficulty;
  level.bankSize = source.length;
  store.generatedWordHistory = [...(store.generatedWordHistory || []), ...selected.map(([word]) => word)].slice(-90);
  store.generatedPuzzleHistory = [...priorSets, selected.map(([word]) => word).sort().join("|")].slice(-24);
  store.generatedCount = (store.generatedCount || 0) + 1;
  store.customPuzzles.push(level);
  if (store.customPuzzles.length > 30) store.customPuzzles.splice(0, store.customPuzzles.length - 30);
  return level;
}

function autoBuildLevel(id, title, bonusCoins, wordPairs) {
  const seen = new Set();
  const cleaned = wordPairs
    .map(([w, clue]) => ({
      word: String(w || "").toUpperCase().replace(/[^A-Z]/g, ""),
      clue: String(clue || "Custom clue").trim()
    }))
    .filter(item => item.word.length >= 3 && item.word.length <= 11)
    .filter(item => {
      if (seen.has(item.word)) return false;
      seen.add(item.word);
      return true;
    });

  const size = 15;
  const center = Math.floor(size / 2);
  let best = null;

  function buildAttempt(attempt) {
    const grid = Array.from({ length: size }, () => Array(size).fill(null));
    const placed = [];

    function canPlace(word, r, c, dir) {
      const dr = dir === "down" ? 1 : 0;
      const dc = dir === "across" ? 1 : 0;
      const endR = r + dr * (word.length - 1);
      const endC = c + dc * (word.length - 1);
      if (r < 0 || c < 0 || endR >= size || endC >= size) return false;

      const beforeR = r - dr, beforeC = c - dc;
      const afterR = endR + dr, afterC = endC + dc;
      if (beforeR >= 0 && beforeC >= 0 && grid[beforeR][beforeC] !== null) return false;
      if (afterR < size && afterC < size && grid[afterR][afterC] !== null) return false;

      let intersections = 0;
      for (let i = 0; i < word.length; i++) {
        const cr = r + dr * i, cc = c + dc * i;
        const existing = grid[cr][cc];
        if (existing !== null && existing !== word[i]) return false;
        if (existing !== null) intersections++;
        else {
          const sideA = dir === "across" ? [cr - 1, cc] : [cr, cc - 1];
          const sideB = dir === "across" ? [cr + 1, cc] : [cr, cc + 1];
          for (const [sr, sc] of [sideA, sideB]) {
            if (sr >= 0 && sr < size && sc >= 0 && sc < size && grid[sr][sc] !== null) return false;
          }
        }
      }
      return intersections;
    }

    function place(word, clue, r, c, dir) {
      const dr = dir === "down" ? 1 : 0;
      const dc = dir === "across" ? 1 : 0;
      for (let i = 0; i < word.length; i++) grid[r + dr * i][c + dc * i] = word[i];
      placed.push({ word, clue, r, c, dir });
    }

    if (!cleaned.length) return { grid, placed, score: 0 };
    const shuffled = cleaned.slice().sort((a, b) =>
      (b.word.length - a.word.length) || (Math.random() - 0.5)
    );
    const seed = shuffled.shift();
    const seedC = Math.max(0, Math.min(size - seed.word.length, center - Math.floor(seed.word.length / 2)));
    place(seed.word, seed.clue, center, seedC, "across");

    for (const item of shuffled) {
      let bestSpot = null;
      let bestSpotScore = -Infinity;
      for (const existing of placed) {
        const dir = existing.dir === "across" ? "down" : "across";
        for (let a = 0; a < existing.word.length; a++) {
          for (let b = 0; b < item.word.length; b++) {
            if (existing.word[a] !== item.word[b]) continue;
            const crossR = existing.dir === "across" ? existing.r : existing.r + a;
            const crossC = existing.dir === "across" ? existing.c + a : existing.c;
            const r = dir === "down" ? crossR - b : crossR;
            const c = dir === "across" ? crossC - b : crossC;
            const intersections = canPlace(item.word, r, c, dir);
            if (!intersections) continue;
            const endR = r + (dir === "down" ? item.word.length - 1 : 0);
            const endC = c + (dir === "across" ? item.word.length - 1 : 0);
            const centerPenalty = Math.abs((r + endR) / 2 - center) + Math.abs((c + endC) / 2 - center);
            const score = intersections * 100 - centerPenalty + Math.random() * (attempt + 1);
            if (score > bestSpotScore) {
              bestSpotScore = score;
              bestSpot = { r, c, dir };
            }
          }
        }
      }
      if (bestSpot) place(item.word, item.clue, bestSpot.r, bestSpot.c, bestSpot.dir);
    }

    const intersections = placed.reduce((sum, p) => {
      let count = 0;
      for (let i = 0; i < p.word.length; i++) {
        const r = p.r + (p.dir === "down" ? i : 0);
        const c = p.c + (p.dir === "across" ? i : 0);
        const crossing = placed.some(other => other !== p &&
          (other.dir !== p.dir) &&
          (other.dir === "across"
            ? r === other.r && c >= other.c && c < other.c + other.word.length && other.word[c - other.c] === p.word[i]
            : c === other.c && r >= other.r && r < other.r + other.word.length && other.word[r - other.r] === p.word[i]));
        if (crossing) count++;
      }
      return sum + count;
    }, 0);
    const score = placed.length * 1000 + intersections * 12;
    return { grid, placed, score };
  }

  for (let attempt = 0; attempt < 36; attempt++) {
    const candidate = buildAttempt(attempt);
    if (!best || candidate.score > best.score) best = candidate;
  }

  const words = (best?.placed || []).map((item, idx) => ({
    id: `W${idx + 1}`,
    num: idx + 1,
    dir: item.dir,
    r: item.r,
    c: item.c,
    word: item.word,
    clue: item.clue,
    hint: `${item.word.length} letters; starts with "${item.word[0]}".`
  }));

  return { id, title, bonusCoins, size, words };
}

// Web Audio SFX Synthesizer
const SoundFX = (() => {
  let ctx = null;
  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }
  function tone(freq, dur, type = "sine", gainVal = 0.06, delay = 0) {
    if (!store.soundOn) return;
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur);
  }
  return {
    tap: () => tone(520, 0.045, "triangle", 0.05),
    wordSolved: () => {
      tone(523.25, 0.09, "sine", 0.07, 0);
      tone(659.25, 0.09, "sine", 0.07, 0.08);
      tone(783.99, 0.14, "sine", 0.08, 0.16);
    },
    wrong: () => tone(185, 0.14, "sawtooth", 0.05),
    unlock: () => {
      tone(587.33, 0.08, "triangle", 0.08, 0);
      tone(739.99, 0.08, "triangle", 0.08, 0.08);
      tone(880, 0.18, "triangle", 0.09, 0.16);
    }
  };
})();

const STORAGE_KEY = "crossword_studio_multi_v1";

const store = {
  coins: 100,
  streak: 0,
  lastStreakDate: null,
  comboCount: 0,
  soundOn: true,
  stageTheme: "theme-sky",
  unlockedIds: ["c01", "c02"],
  selectedCharId: "c01",
  heroProgress: {},
  heroMilestones: {},
  activeLevelId: "lvl1",
  cellPx: 36,
  customCharImages: {},
  customStageBg: null,
  claimedBonuses: [],
  customPuzzles: [],
  generatedWordHistory: [],
  generatedPuzzleHistory: [],
  generatedCount: 0,
  levelState: {},
  playerName: "Puzzle Explorer",
  playerAvatar: "🧩",
  playerBio: "",
  playerPhoto: "",
  playerCover: "",
  totalPlaySeconds: 0,
  xp: 0,
  playerStats: {
    wordsSolved: 0,
    puzzlesCompleted: 0,
    hintsUsed: 0,
    revealsUsed: 0,
    totalCoinsEarned: 0,
    bestTimeSeconds: 0
  },
  achievements: [],
  wordRewards: [],
  rankPoints: 0,
  dailyQuestDate: null,
  heroQuestDate: null,
  heroQuestProgress: 0,
  heroQuestClaimed: false,
  heroQuestHeroId: "c01",
  dailyQuestProgress: { words: 0, puzzle: 0, daily: 0 },
  dailyQuestClaims: []
};

try {
  const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (raw && typeof raw === "object") {
    Object.assign(store, raw);
    if (!Array.isArray(store.unlockedIds)) store.unlockedIds = ["c01", "c02"];
    if (!store.heroProgress || typeof store.heroProgress !== "object" || Array.isArray(store.heroProgress)) store.heroProgress = {};
    if (!store.heroMilestones || typeof store.heroMilestones !== "object" || Array.isArray(store.heroMilestones)) store.heroMilestones = {};
    if (!store.unlockedIds.includes("c01")) store.unlockedIds.push("c01");
    if (!store.unlockedIds.includes("c02")) store.unlockedIds.push("c02");
    if (!CHARACTERS.some(c => c.id === store.selectedCharId)) store.selectedCharId = "c01";
    if (!Array.isArray(store.claimedBonuses)) store.claimedBonuses = [];
    if (!Array.isArray(store.customPuzzles)) store.customPuzzles = [];
    if (!Array.isArray(store.generatedWordHistory)) store.generatedWordHistory = [];
    if (!Array.isArray(store.generatedPuzzleHistory)) store.generatedPuzzleHistory = [];
    if (!Number.isFinite(store.generatedCount)) store.generatedCount = 0;
    if (!store.customCharImages || typeof store.customCharImages !== "object") store.customCharImages = {};
    if (!store.levelState || typeof store.levelState !== "object") store.levelState = {};
    if (!store.playerStats || typeof store.playerStats !== "object") store.playerStats = {};
    store.playerStats = {
      wordsSolved: 0, puzzlesCompleted: 0, hintsUsed: 0, revealsUsed: 0,
      totalCoinsEarned: 0, bestTimeSeconds: 0, ...store.playerStats
    };
    if (!Array.isArray(store.achievements)) store.achievements = [];
    if (!Array.isArray(store.wordRewards)) store.wordRewards = [];
    if (!Number.isFinite(store.rankPoints)) store.rankPoints = 0;
    if (!store.dailyQuestProgress || typeof store.dailyQuestProgress !== "object") store.dailyQuestProgress = { words: 0, puzzle: 0, daily: 0 };
    if (!Array.isArray(store.dailyQuestClaims)) store.dailyQuestClaims = [];
    if (store.dailyQuestDate !== getTodayKey()) { store.dailyQuestDate = getTodayKey(); store.dailyQuestProgress = { words: 0, puzzle: 0, daily: 0 }; store.dailyQuestClaims = []; }
    if (typeof store.playerName !== "string" || !store.playerName.trim()) store.playerName = "Puzzle Explorer";
    if (typeof store.playerAvatar !== "string") store.playerAvatar = "🧩";
    if (typeof store.playerBio !== "string") store.playerBio = "";
    if (typeof store.playerPhoto !== "string") store.playerPhoto = "";
    if (typeof store.playerCover !== "string") store.playerCover = "";
    if (!Number.isFinite(store.totalPlaySeconds)) store.totalPlaySeconds = 0;
    if (!Number.isFinite(store.xp) || store.xp < 0) store.xp = 0;
    if (store.lastStreakDate && store.streak > 0) {
      const gap = dayDiffUTC(store.lastStreakDate, getTodayKey());
      if (gap !== null && gap > 1) {
        store.streak = 0;
      }
    }
  }
} catch (_) {}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (_) {}
}

let publishedCloudLevels = [];
let cloudAttemptId = null;
let cloudSubmitPending = false;
let cloudSubmitAttempted = false;
function getAllLevels() {
  return [...BUILTIN_LEVELS, ...store.customPuzzles, ...publishedCloudLevels, buildDailyLevel()];
}

function getActiveLevel() {
  const all = getAllLevels();
  return all.find(l => l.id === store.activeLevelId) || all[0];
}

function ensureLevelState(lvl) {
  if (!store.levelState[lvl.id]) {
    store.levelState[lvl.id] = {
      entries: Array.from({ length: lvl.size }, () => Array(lvl.size).fill("")),
      marks: Array.from({ length: lvl.size }, () => Array(lvl.size).fill("")),
      cursor: lvl.words[0] ? { r: lvl.words[0].r, c: lvl.words[0].c } : { r: 0, c: 0 },
      direction: "across",
      seconds: 0
    };
  }
  const st = store.levelState[lvl.id];
  if (!Array.isArray(st.entries) || st.entries.length !== lvl.size) {
    st.entries = Array.from({ length: lvl.size }, () => Array(lvl.size).fill(""));
  }
  if (!Array.isArray(st.marks) || st.marks.length !== lvl.size) {
    st.marks = Array.from({ length: lvl.size }, () => Array(lvl.size).fill(""));
  }
  if (!st.cursor || typeof st.cursor.r !== "number" || typeof st.cursor.c !== "number") {
    st.cursor = lvl.words[0] ? { r: lvl.words[0].r, c: lvl.words[0].c } : { r: 0, c: 0 };
  }
  if (st.direction !== "across" && st.direction !== "down") {
    st.direction = "across";
  }
  return st;
}

function getChar(id = store.selectedCharId) {
  return CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
}

function getHeroProgress(id = store.selectedCharId) {
  const saved = store.heroProgress[id];
  const xp = Math.min(900, Math.max(0, Number(saved?.xp) || 0));
  const level = Math.min(10, 1 + Math.floor(xp / 100));
  return { xp, level, next: level >= 10 ? 0 : xp % 100, totalForNext: level >= 10 ? 900 : level * 100 };
}

const HERO_MILESTONES = [
  { level: 3, coins: 25, title: "Rising Solver" },
  { level: 5, coins: 50, title: "Grid Specialist" },
  { level: 7, coins: 75, title: "Clue Veteran" },
  { level: 10, coins: 150, title: "Grid Legend" }
];

function getHeroTitle(level) {
  return [...HERO_MILESTONES].reverse().find(milestone => level >= milestone.level)?.title || "Newcomer";
}

function addHeroXP(id, amount) {
  const before = getHeroProgress(id);
  const current = store.heroProgress[id] || { xp: 0 };
  current.xp = Math.min(900, Math.max(0, Number(current.xp) || 0) + amount);
  store.heroProgress[id] = current;
  const after = getHeroProgress(id);
  if (!store.heroMilestones || typeof store.heroMilestones !== "object" || Array.isArray(store.heroMilestones)) store.heroMilestones = {};
  const claimed = Array.isArray(store.heroMilestones[id]) ? store.heroMilestones[id] : [];
  const earned = HERO_MILESTONES.filter(m => before.level < m.level && after.level >= m.level && !claimed.includes(m.level));
  earned.forEach(m => {
    store.coins += m.coins;
    claimed.push(m.level);
  });
  store.heroMilestones[id] = claimed;
  if (after.level > before.level && id === store.selectedCharId) {
    const rewardText = earned.length ? ` Milestone reward: +${earned.reduce((sum, m) => sum + m.coins, 0)} coins.` : "";
    refreshCharacterUI(`Hero level up! ${getChar(id).name} reached level ${after.level}.${rewardText}`, "happy");
    renderMiniRoster();
    SoundFX.unlock();
  }
  return after;
}

function getHeroAbility(ch) {
  const style = ch?.style || "";
  const groups = {
    "combo": ["Energetic", "Bright", "Lively", "Radiant", "Spirited"],
    "long": ["Analytical", "Sharp", "Composed", "Methodical", "Alert"],
    "first": ["Curious", "Mystic", "Graceful", "Poised", "Regal"],
    "streak": ["Bold", "Grounded", "Driven", "Steady", "Veteran"]
  };
  if (groups.combo.includes(style)) return { name: "Momentum", description: "+5 coins on every third combo word", bonus: (combo) => combo > 0 && combo % 3 === 0 ? 5 : 0 };
  if (groups.long.includes(style)) return { name: "Pattern Finder", description: "+5 coins for words with 6+ letters", bonus: (_combo, word) => (word?.word?.length || 0) >= 6 ? 5 : 0 };
  if (groups.first.includes(style)) return { name: "First Insight", description: "+5 coins for the first word in each puzzle", bonus: (_combo, _word, firstWord) => firstWord ? 5 : 0 };
  return { name: "Comeback Drive", description: "+5 coins when your combo reaches 3", bonus: (combo) => combo === 3 ? 5 : 0 };
}

function isUnlocked(id) {
  return store.unlockedIds.includes(id);
}

function syncHeaderUI() {
  document.body.classList.remove("theme-sky", "theme-lavender", "theme-mint", "theme-peach", "theme-ocean", "theme-midnight");
  document.body.classList.add(store.stageTheme || "theme-sky");
  const coinEl = document.getElementById("coin-balance");
  if (coinEl) coinEl.textContent = store.coins;
  const streakEl = document.getElementById("streak-count");
  if (streakEl) streakEl.textContent = store.streak;
  const soundBtn = document.getElementById("sound-btn");
  if (soundBtn) soundBtn.textContent = store.soundOn ? "🔊 SFX: On" : "🔇 SFX: Off";
}

function toggleSound() {
  store.soundOn = !store.soundOn;
  saveStore();
  syncHeaderUI();
}

function setStageTheme(themeName) {
  store.stageTheme = themeName;
  saveStore();
  syncHeaderUI();
  document.querySelectorAll("[data-theme]").forEach(btn => btn.classList.toggle("selected", btn.dataset.theme === themeName));
  const feedback = document.getElementById("settings-feedback");
  if (feedback) feedback.textContent = "Theme saved.";
}

const AVATAR_OPTIONS = ["🧩", "🦊", "🐼", "🐸", "🐯", "🐙", "🦉", "🐲", "👾", "🤖", "🧙", "🦄"];
const ACHIEVEMENT_DEFS = [
  { id: "first_word", title: "First Steps", icon: "✏️", description: "Solve your first word.", test: s => s.playerStats.wordsSolved >= 1 },
  { id: "wordsmith_25", title: "Wordsmith", icon: "📚", description: "Solve 25 words.", test: s => s.playerStats.wordsSolved >= 25 },
  { id: "wordsmith_100", title: "Word Master", icon: "🏅", description: "Solve 100 words.", test: s => s.playerStats.wordsSolved >= 100 },
  { id: "first_clear", title: "Clear the Board", icon: "🏁", description: "Complete your first puzzle.", test: s => s.playerStats.puzzlesCompleted >= 1 },
  { id: "puzzle_10", title: "Puzzle Veteran", icon: "🧠", description: "Complete 10 puzzles.", test: s => s.playerStats.puzzlesCompleted >= 10 },
  { id: "streak_3", title: "Three-Day Flame", icon: "🔥", description: "Reach a 3-day daily streak.", test: s => s.streak >= 3 },
  { id: "streak_7", title: "Unstoppable", icon: "🌟", description: "Reach a 7-day daily streak.", test: s => s.streak >= 7 },
  { id: "collector_5", title: "Character Collector", icon: "🎭", description: "Unlock 5 characters.", test: s => s.unlockedIds.length >= 5 }
];

const RANK_TIERS = [
  { name: "Bronze", icon: "🥉", min: 0, next: 100 },
  { name: "Silver", icon: "🥈", min: 100, next: 250 },
  { name: "Gold", icon: "🥇", min: 250, next: 500 },
  { name: "Platinum", icon: "💠", min: 500, next: 850 },
  { name: "Diamond", icon: "💎", min: 850, next: 1300 },
  { name: "Master", icon: "👑", min: 1300, next: 2000 },
  { name: "Legend", icon: "🏆", min: 2000, next: 2000 }
];
function getRankTier() { return [...RANK_TIERS].reverse().find(t => store.rankPoints >= t.min) || RANK_TIERS[0]; }
function awardRankPoints(points, reason) {
  const before = getRankTier().name;
  store.rankPoints = Math.max(0, (Number(store.rankPoints) || 0) + points);
  const after = getRankTier().name;
  saveStore();
  if (before !== after && typeof refreshCharacterUI === "function") refreshCharacterUI(`Rank up! You reached ${after}!`, "happy");
  const note = document.getElementById("rank-feedback");
  if (note) note.textContent = `+${points} rank points — ${reason}`;
}
function resetDailyQuestState() {
  const today = getTodayKey();
  if (store.dailyQuestDate !== today) {
    store.dailyQuestDate = today;
    store.dailyQuestProgress = { words: 0, puzzle: 0, daily: 0 };
    store.dailyQuestClaims = [];
  }
  if (store.heroQuestDate !== today) {
    store.heroQuestDate = today;
    store.heroQuestProgress = 0;
    store.heroQuestClaimed = false;
    store.heroQuestHeroId = store.selectedCharId;
  }
  if (typeof store.heroQuestProgress !== "number" || !Number.isFinite(store.heroQuestProgress)) store.heroQuestProgress = 0;
  if (typeof store.heroQuestClaimed !== "boolean") store.heroQuestClaimed = false;
  if (!CHARACTERS.some(ch => ch.id === store.heroQuestHeroId)) store.heroQuestHeroId = store.selectedCharId;
  saveStore();
}
const DAILY_QUESTS = [
  { id: "words", title: "Word Hunter", desc: "Solve 5 crossword words", target: 5, reward: 35, points: 15 },
  { id: "puzzle", title: "Puzzle Breaker", desc: "Complete any crossword", target: 1, reward: 60, points: 25 },
  { id: "daily", title: "Daily Champion", desc: "Complete today's Daily Challenge", target: 1, reward: 90, points: 40 }
];
function progressDailyQuest(id, amount = 1) {
  resetDailyQuestState();
  const q = DAILY_QUESTS.find(x => x.id === id);
  if (!q || store.dailyQuestClaims.includes(id)) return;
  store.dailyQuestProgress[id] = Math.min(q.target, (store.dailyQuestProgress[id] || 0) + amount);
  saveStore();
  renderDailyQuests();
}
function getHeroDailyQuest(ch = getChar()) {
  const style = ch.style;
  if (["Energetic", "Bright", "Lively", "Radiant", "Spirited"].includes(style)) {
    return { title: "Combo Charge", desc: "Solve words when your combo reaches a multiple of 3.", target: 3, qualifies: combo => combo > 0 && combo % 3 === 0 };
  }
  if (["Analytical", "Sharp", "Composed", "Methodical", "Alert"].includes(style)) {
    return { title: "Long-Word Hunt", desc: "Solve 6-letter (or longer) words.", target: 3, qualifies: (_combo, word) => (word?.word?.length || 0) >= 6 };
  }
  if (["Curious", "Mystic", "Graceful", "Poised", "Regal"].includes(style)) {
    return { title: "First Discovery", desc: "Be the first to solve a word in a puzzle.", target: 3, qualifies: (_combo, _word, firstWord) => firstWord };
  }
  return { title: "Comeback Streak", desc: "Reach a 3-word combo.", target: 3, qualifies: combo => combo === 3 };
}

function progressHeroDailyQuest(ch, combo, word, firstWord) {
  resetDailyQuestState();
  if (store.heroQuestClaimed || ch.id !== store.heroQuestHeroId) return;
  const quest = getHeroDailyQuest(ch);
  if (!quest.qualifies(combo, word, firstWord)) return;
  store.heroQuestProgress = Math.min(quest.target, store.heroQuestProgress + 1);
  store.heroQuestHeroId = ch.id;
  saveStore();
  renderDailyQuests();
}

function claimHeroDailyQuest() {
  resetDailyQuestState();
  const ch = getChar(store.heroQuestHeroId || store.selectedCharId);
  const quest = getHeroDailyQuest(ch);
  if (store.heroQuestClaimed || store.heroQuestProgress < quest.target) return;
  store.heroQuestClaimed = true;
  store.coins += 40;
  store.xp += 20;
  recordCoinEarning(40);
  awardRankPoints(20, quest.title);
  saveStore();
  syncHeaderUI();
  renderDailyQuests();
  refreshCharacterUI(`${ch.name}'s quest complete! +40 coins and +20 rank points.`, "happy");
}

function claimDailyQuest(id) {
  resetDailyQuestState();
  const q = DAILY_QUESTS.find(x => x.id === id);
  if (!q || store.dailyQuestClaims.includes(id) || (store.dailyQuestProgress[id] || 0) < q.target) return;
  store.dailyQuestClaims.push(id);
  store.coins += q.reward;
  recordCoinEarning(q.reward);
  store.xp += 15;
  awardRankPoints(q.points, q.title);
  saveStore(); syncHeaderUI(); renderDailyQuests();
  if (typeof refreshCharacterUI === "function") refreshCharacterUI(`Quest complete! +${q.reward} coins and +${q.points} rank points!`, "happy");
}
function renderRankPanel() {
  const tier = getRankTier();
  const next = tier.next;
  const current = store.rankPoints;
  const progress = tier.name === "Legend" ? 100 : Math.max(0, Math.min(100, ((current - tier.min) / (next - tier.min)) * 100));
  const name = document.getElementById("rank-tier-name");
  if (name) name.textContent = `${tier.icon} ${tier.name} League`;
  const pts = document.getElementById("rank-points-value"); if (pts) pts.textContent = `${current} RP`;
  const fill = document.getElementById("rank-progress-fill"); if (fill) fill.style.width = `${progress}%`;
  const label = document.getElementById("rank-progress-label"); if (label) label.textContent = tier.name === "Legend" ? "Top tier reached" : `${current} / ${next} RP · Next: ${RANK_TIERS[RANK_TIERS.indexOf(tier)+1].name}`;
}
function renderDailyQuests() {
  resetDailyQuestState();
  const host = document.getElementById("daily-quest-list");
  if (host) {
    host.replaceChildren();
    DAILY_QUESTS.forEach(q => {
      const progress = Math.min(q.target, store.dailyQuestProgress[q.id] || 0);
      const claimed = store.dailyQuestClaims.includes(q.id);
      const card = document.createElement("article"); card.className = "quest-task";
      const title = document.createElement("h3"); title.textContent = `${claimed ? "✅" : "🎯"} ${q.title}`;
      const desc = document.createElement("p"); desc.textContent = q.desc;
      const bar = document.createElement("div"); bar.className = "quest-progress"; bar.innerHTML = "<span></span>";
      bar.querySelector("span").style.width = `${progress/q.target*100}%`;
      const status = document.createElement("small"); status.textContent = `${progress}/${q.target} · ${q.reward} coins · ${q.points} RP`;
      const btn = document.createElement("button"); btn.className = "primary"; btn.textContent = claimed ? "Claimed" : progress >= q.target ? "Claim reward" : "In progress"; btn.disabled = claimed || progress < q.target; btn.onclick = () => claimDailyQuest(q.id);
      card.append(title, desc, bar, status, btn); host.appendChild(card);
    });
    const hero = getChar(store.heroQuestHeroId || store.selectedCharId);
    const heroQuest = getHeroDailyQuest(hero);
    const heroProgress = Math.min(heroQuest.target, store.heroQuestProgress || 0);
    const heroClaimed = !!store.heroQuestClaimed;
    const heroCard = document.createElement("article"); heroCard.className = "quest-task";
    const heroTitle = document.createElement("h3"); heroTitle.textContent = `${heroClaimed ? "✅" : "⭐"} ${hero.name}'s Hero Quest`;
    const heroDesc = document.createElement("p"); heroDesc.textContent = `${heroQuest.title}: ${heroQuest.desc}`;
    const heroBar = document.createElement("div"); heroBar.className = "quest-progress"; heroBar.innerHTML = "<span></span>";
    heroBar.querySelector("span").style.width = `${heroProgress / heroQuest.target * 100}%`;
    const heroStatus = document.createElement("small"); heroStatus.textContent = `${heroProgress}/${heroQuest.target} · 40 coins · 20 RP`;
    const heroBtn = document.createElement("button"); heroBtn.className = "primary"; heroBtn.textContent = heroClaimed ? "Claimed" : heroProgress >= heroQuest.target ? "Claim reward" : "In progress"; heroBtn.disabled = heroClaimed || heroProgress < heroQuest.target; heroBtn.onclick = claimHeroDailyQuest;
    heroCard.append(heroTitle, heroDesc, heroBar, heroStatus, heroBtn); host.appendChild(heroCard);
  }
  renderRankPanel();
  const streak = document.getElementById("daily-streak-val"); if (streak) streak.textContent = `${store.streak} days`;
}

function xpForNextLevel(level = getPlayerLevel()) {
  return 100 + Math.max(0, level - 1) * 50;
}

function getPlayerLevel() {
  let level = 1, remaining = Math.max(0, Number(store.xp) || 0);
  while (remaining >= xpForNextLevel(level)) {
    remaining -= xpForNextLevel(level);
    level++;
  }
  return level;
}

function getLevelProgress() {
  let level = 1, remaining = Math.max(0, Number(store.xp) || 0);
  while (remaining >= xpForNextLevel(level)) {
    remaining -= xpForNextLevel(level);
    level++;
  }
  return { level, current: remaining, needed: xpForNextLevel(level) };
}

function checkAchievements() {
  let changed = false;
  for (const achievement of ACHIEVEMENT_DEFS) {
    if (!store.achievements.includes(achievement.id) && achievement.test(store)) {
      store.achievements.push(achievement.id);
      changed = true;
      if (typeof refreshCharacterUI === "function") {
        refreshCharacterUI(`Achievement unlocked: ${achievement.title}!`, "happy");
      }
    }
  }
  if (changed) saveStore();
  return changed;
}

function awardXP(amount, reason = "") {
  const before = getPlayerLevel();
  store.xp = Math.max(0, (Number(store.xp) || 0) + amount);
  const after = getPlayerLevel();
  saveStore();
  checkAchievements();
  if (before !== after && typeof refreshCharacterUI === "function") {
    refreshCharacterUI(`Level up! You're now level ${after}. ${reason}`, "happy");
    SoundFX.unlock();
  }
}

function recordWordSolved(level, word) {
  const rewardKey = `${level.id}:${word.id}`;
  if (store.wordRewards.includes(rewardKey)) return false;
  store.wordRewards.push(rewardKey);
  store.playerStats.wordsSolved += 1;
  awardXP(10, "Keep solving!");
  awardRankPoints(1, "Word solved");
  return true;
}

function recordCoinEarning(amount) {
  store.playerStats.totalCoinsEarned += Math.max(0, amount);
}

async function savePlayerProfile() {
  const nameInput = document.getElementById("profile-name");
  const avatarInput = document.getElementById("profile-avatar");
  const bioInput = document.getElementById("profile-bio");
  const photoInput = document.getElementById("profile-photo");
  const coverInput = document.getElementById("profile-cover-photo");
  if (nameInput) store.playerName = nameInput.value.trim().replace(/\s+/g, " ").slice(0, 18) || "Puzzle Explorer";
  if (avatarInput) store.playerAvatar = avatarInput.value;
  if (bioInput) store.playerBio = bioInput.value.trim().slice(0, 160);
  const feedback = document.getElementById("profile-feedback");
  if (photoInput && photoInput.files && photoInput.files[0]) {
    const file = photoInput.files[0];
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) {
      if (feedback) feedback.textContent = "Choose a PNG, JPG or WebP image smaller than 8 MB.";
      return;
    }
    try { store.playerPhoto = await resizeProfilePhoto(file); }
    catch (_) { if (feedback) feedback.textContent = "That image could not be processed. Try another one."; return; }
  }
  if (coverInput && coverInput.files && coverInput.files[0]) {
    const file = coverInput.files[0];
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) { if (feedback) feedback.textContent = "Choose a PNG, JPG or WebP cover smaller than 8 MB."; return; }
    try { store.playerCover = await resizeProfilePhoto(file); } catch (_) { if (feedback) feedback.textContent = "That cover image could not be processed."; return; }
  }
  saveStore();
  renderProfilePage();
  if (photoInput) photoInput.value = "";
  if (coverInput) coverInput.value = "";
  if (feedback) feedback.textContent = "Profile saved on this device. Sign in to sync your profile across devices.";
}

function resizeProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas"), max = 320;
        const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        const data = canvas.toDataURL("image/webp", 0.78);
        URL.revokeObjectURL(url); resolve(data);
      } catch (e) { URL.revokeObjectURL(url); reject(e); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Invalid image")); };
    img.src = url;
  });
}

function renderProfilePage() {
  syncHeaderUI();
  renderRankPanel();
  const name = document.getElementById("profile-display-name");

  const progress = getLevelProgress();
  const avatar = document.getElementById("profile-display-avatar");
  const level = document.getElementById("profile-level");
  const xp = document.getElementById("profile-xp");
  const bar = document.getElementById("profile-xp-bar");
  const stats = store.playerStats;
  if (name) name.textContent = store.playerName;
  const usernameDisplay=document.getElementById("profile-username-display"); if(usernameDisplay) usernameDisplay.textContent=store.playerName;
  const levelDetail=document.getElementById("profile-level-detail"); if(levelDetail) levelDetail.textContent="Level "+progress.level;
  if (avatar) { if (store.playerPhoto) { avatar.replaceChildren(); const img = document.createElement("img"); img.src = store.playerPhoto; img.alt = "Profile picture"; avatar.appendChild(img); } else avatar.textContent = store.playerAvatar; }
  const bioDisplay = document.getElementById("profile-display-bio");
  if (bioDisplay) bioDisplay.textContent = store.playerBio || "Add a short bio to introduce yourself.";
  if (level) level.textContent = `Level ${progress.level}`;
  if (xp) xp.textContent = `${progress.current} / ${progress.needed} XP`;
  if (bar) bar.style.width = `${Math.min(100, progress.current / progress.needed * 100)}%`;
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set("stat-words", stats.wordsSolved);
  set("stat-puzzles", stats.puzzlesCompleted);
  set("stat-hints", stats.hintsUsed);
  set("stat-reveals", stats.revealsUsed);
  set("stat-coins-earned", stats.totalCoinsEarned);
  set("stat-streak", `${store.streak} days`);
  const bestSeconds = stats.bestTimeSeconds || 0;
  set("stat-best-time", bestSeconds
    ? `${String(Math.floor(bestSeconds / 60)).padStart(2, "0")}:${String(bestSeconds % 60).padStart(2, "0")}`
    : "—");
  const nameInput = document.getElementById("profile-name");
  const avatarInput = document.getElementById("profile-avatar");
  const bioInput = document.getElementById("profile-bio");
  const coverPreview = document.getElementById("profile-cover-preview");
  const avatarPreview = document.getElementById("profile-display-avatar");
  if (coverPreview && store.playerCover) coverPreview.style.backgroundImage = 'url("' + store.playerCover + '")';
  if (avatarPreview) { avatarPreview.innerHTML = ""; if (store.playerPhoto) { const img = document.createElement("img"); img.src = store.playerPhoto; img.alt = "Profile picture"; avatarPreview.appendChild(img); } else avatarPreview.textContent = store.playerAvatar || "🧩"; }
  const played = document.getElementById("profile-time-played");
  if (played) { const h=Math.floor(store.totalPlaySeconds/3600),m=Math.floor((store.totalPlaySeconds%3600)/60); played.textContent = h ? h+"h "+m+"m" : m+" min"; }
  if (nameInput) nameInput.value = store.playerName;
  if (avatarInput) avatarInput.value = store.playerAvatar;
  if (bioInput) bioInput.value = store.playerBio || "";

  const achievements = document.getElementById("achievement-grid");
  if (achievements) {
    achievements.innerHTML = "";
    ACHIEVEMENT_DEFS.forEach(item => {
      const unlocked = store.achievements.includes(item.id);
      const card = document.createElement("article");
      card.className = `achievement-card ${unlocked ? "earned" : "locked"}`;
      const icon = document.createElement("div");
      icon.className = "achievement-icon";
      icon.textContent = unlocked ? item.icon : "🔒";
      const title = document.createElement("strong");
      title.textContent = item.title;
      const desc = document.createElement("span");
      desc.textContent = item.description;
      const status = document.createElement("small");
      status.textContent = unlocked ? "UNLOCKED" : "LOCKED";
      card.append(icon, title, desc, status);
      achievements.appendChild(card);
    });
  }

  const inventory = document.getElementById("inventory-grid");
  if (inventory) {
    inventory.innerHTML = "";
    CHARACTERS.forEach(ch => {
      const item = document.createElement("div");
      item.className = `inventory-item ${isUnlocked(ch.id) ? "owned" : "not-owned"}`;
      item.textContent = `${isUnlocked(ch.id) ? "✓" : "🔒"} ${ch.acc} ${ch.name}`;
      inventory.appendChild(item);
    });
    ["theme-midnight", "theme-neon", "theme-study"].forEach((theme, index) => {
      const item = document.createElement("div");
      item.className = "inventory-item owned";
      item.textContent = `✓ ${["🌌 Midnight Desk", "💜 Neon Arcade", "📚 Warm Study"][index]}`;
      inventory.appendChild(item);
    });
  }
}

function initProfilePage() {
  renderProfilePage();
}



// ---------- Puzzle Page Logic ----------
let puzzleSolution = [];
let lastPopped = null;
let hintOpen = false;
let currentHintText = "";
let lastHintVariant = -1;
const HINT_COIN_COST = 15;
let onlyUnsolved = false;
let rosterFilter = "all";

function buildSolution(lvl) {
  if (lvl.isCloud) return lvl.grid.mask.map(row => row.map(open => open ? true : null));
  const sol = Array.from({ length: lvl.size }, () => Array(lvl.size).fill(null));
  for (const w of lvl.words) {
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === "down" ? w.r + i : w.r;
      const c = w.dir === "across" ? w.c + i : w.c;
      if (r >= 0 && r < lvl.size && c >= 0 && c < lvl.size) {
        sol[r][c] = w.word[i];
      }
    }
  }
  return sol;
}

function getCellsForClue(w) {
  const list = [];
  for (let i = 0; i < (w.length || w.word.length); i++) {
    list.push({
      r: w.dir === "down" ? w.r + i : w.r,
      c: w.dir === "across" ? w.c + i : w.c
    });
  }
  return list;
}

function getActiveClue() {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  if (!lvl.words.length) return { id: "none", num: 1, dir: "across", r: 0, c: 0, word: "", clue: "No words", hint: "" };
  const matches = lvl.words.filter(w =>
    getCellsForClue(w).some(p => p.r === st.cursor.r && p.c === st.cursor.c)
  );
  return matches.find(w => w.dir === st.direction) || matches[0] || lvl.words[0];
}

function isClueComplete(w) {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  if (lvl.isCloud) return getCellsForClue(w).every(p => !!st.entries[p.r]?.[p.c]);
  return w.word.length > 0 && getCellsForClue(w).every(p => st.entries[p.r]?.[p.c] === puzzleSolution[p.r]?.[p.c]);
}

function populateLevelSelector() {
  const sel = document.getElementById("level-select");
  if (!sel) return;
  const all = getAllLevels();
  sel.innerHTML = "";
  for (const lvl of all) {
    const opt = document.createElement("option");
    opt.value = lvl.id;
    opt.textContent = lvl.title;
    if (lvl.id === store.activeLevelId) opt.selected = true;
    sel.appendChild(opt);
  }
}

function switchLevel(levelId) {
  store.activeLevelId = levelId;
  const lvl = getActiveLevel();
  ensureLevelState(lvl);
  puzzleSolution = buildSolution(lvl);
  hintOpen = false;
  currentHintText = "";
  store.cellPx = lvl.size >= 17 ? 32 : lvl.size <= 13 ? 38 : 36;
  document.documentElement.style.setProperty("--cell-size", `${store.cellPx}px`);
  saveStore();
  renderPuzzle();
  refreshCharacterUI(`Loaded ${lvl.title}.`, "think");
}

function goNextLevel() {
  const all = getAllLevels();
  const idx = all.findIndex(l => l.id === store.activeLevelId);
  const next = all[(idx + 1) % all.length];
  switchLevel(next.id);
  populateLevelSelector();
}

function adjustZoom(delta) {
  store.cellPx = Math.max(26, Math.min(48, (store.cellPx || 36) + delta));
  document.documentElement.style.setProperty("--cell-size", `${store.cellPx}px`);
  saveStore();
}

function setRosterFilter(f) {
  rosterFilter = f;
  document.querySelectorAll(".filter-pills .filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === f);
  });
  renderMiniRoster();
}

function renderMiniRoster() {
  const grid = document.getElementById("roster-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const countEl = document.getElementById("unlocked-count");
  if (countEl) countEl.textContent = `${store.unlockedIds.length} / ${CHARACTERS.length}`;

  const filtered = CHARACTERS.filter(ch => {
    if (rosterFilter === "Male" || rosterFilter === "Female") return ch.gender === rosterFilter;
    if (rosterFilter === "unlocked") return isUnlocked(ch.id);
    return true;
  });

  filtered.forEach(ch => {
    const globalIdx = CHARACTERS.findIndex(c => c.id === ch.id) + 1;
    const unlocked = isUnlocked(ch.id);
    const btn = document.createElement("button");
    btn.className = [
      "roster-btn",
      ch.id === store.selectedCharId ? "active" : "",
      !unlocked ? "locked" : ""
    ].filter(Boolean).join(" ");
    btn.innerHTML = `
      <span>#${globalIdx} ${ch.name}</span>
      <span style="font-size:0.64rem; color:${unlocked ? "var(--accent)" : "var(--gold)"};">
        ${ch.gender[0]} • ${unlocked ? `Lv.${getHeroProgress(ch.id).level} • ${getHeroTitle(getHeroProgress(ch.id).level)}` : ch.cost + "🪙"}
      </span>
    `;
    btn.addEventListener("click", () => {
      store.selectedCharId = ch.id;
      saveStore();
      refreshCharacterUI(
        unlocked ? ch.greet : `${ch.name} (${ch.gender}) costs ${ch.cost} coins.`,
        unlocked ? "happy" : "think"
      );
    });
    grid.appendChild(btn);
  });
}

function refreshCharacterUI(line, mood) {
  const ch = getChar();
  const idx = CHARACTERS.findIndex(c => c.id === ch.id) + 1;
  const unlocked = isUnlocked(ch.id);

  const badge = document.getElementById("char-badge");
  const slotTag = document.getElementById("char-slot-tag");
  const nameLabel = document.getElementById("char-name-label");
  const perkLine = document.getElementById("char-perk-line");
  if (badge) badge.textContent = `${ch.gender} • ${ch.style}`;
  if (slotTag) slotTag.textContent = ch.cost === 0 ? `#${idx} FREE` : unlocked ? `#${idx} READY` : `#${idx} 🔒 ${ch.cost}🪙`;
  if (nameLabel) nameLabel.textContent = ch.name;
  if (perkLine) {
    const ability = getHeroAbility(ch);
    const progress = getHeroProgress(ch.id);
    perkLine.textContent = `Lv.${progress.level} • ${progress.level >= 10 ? "MAX" : progress.xp + "/" + progress.totalForNext + " XP"} • ${getHeroTitle(progress.level)} • ${ability.name}: ${ability.description} • +${(progress.level - 1) * 2} upgrade bonus`;
  }

  const rig = document.getElementById("character-rig");
  if (rig) {
    rig.className = `character-rig ${ch.anim}`;
    rig.classList.remove("react-happy", "react-think", "react-oops", "react-speaking");
    rig.classList.add("react-speaking");
    window.clearTimeout(rig._speakTimer); rig._speakTimer = window.setTimeout(() => rig.classList.remove("react-speaking"), 1400);
    void rig.offsetWidth;
    if (mood === "happy") rig.classList.add("react-happy");
    if (mood === "think") rig.classList.add("react-think");
    if (mood === "oops") rig.classList.add("react-oops");
  }
  if (line && document.getElementById("guide-dialogue")) {
    document.getElementById("guide-dialogue").textContent = line;
  }

  const customImg = document.getElementById("custom-character-img");
  const defRig = document.getElementById("default-character");
  if (customImg && defRig) {
    if (store.customCharImages[ch.id]) {
      customImg.src = store.customCharImages[ch.id];
      customImg.style.display = "block";
      defRig.style.display = "none";
    } else {
      customImg.src = "";
      customImg.style.display = "none";
      defRig.style.display = "flex";
    }
  }

  const stageBox = document.getElementById("stage-box");
  if (stageBox) {
    stageBox.style.backgroundImage = store.customStageBg ? `url(${store.customStageBg})` : "";
  }

  if (document.getElementById("char-head")) {
    document.getElementById("char-head").style.background = ch.skin;
    const hair = document.getElementById("char-hair");
    hair.style.background = ch.hair;
    hair.classList.toggle("long-hair", !!ch.longHair);
    document.getElementById("char-accessory").textContent = ch.acc || "";
    document.getElementById("char-torso").style.background = ch.shirt;
    document.getElementById("char-collar").style.background = ch.collar;
    document.getElementById("char-emblem").textContent = ch.emblem || "";
  }

  const unlockBtn = document.getElementById("unlock-char-btn");
  if (unlockBtn) {
    if (unlocked) {
      unlockBtn.style.display = "none";
    } else {
      unlockBtn.style.display = "block";
      unlockBtn.disabled = store.coins < ch.cost;
      unlockBtn.textContent = store.coins >= ch.cost
        ? `🔓 Unlock ${ch.name} (${ch.cost} 🪙)`
        : `🔒 Need ${ch.cost} 🪙 (Have ${store.coins})`;
    }
  }

  renderMiniRoster();
}

function unlockSelectedCharacter() {
  const ch = getChar();
  if (isUnlocked(ch.id) || store.coins < ch.cost) return;
  store.coins -= ch.cost;
  store.unlockedIds.push(ch.id);
  checkAchievements();
  saveStore();
  syncHeaderUI();
  SoundFX.unlock();
  refreshCharacterUI(`${ch.name} unlocked! ${ch.greet}`, "happy");
}

function toggleDir() {
  const st = ensureLevelState(getActiveLevel());
  st.direction = st.direction === "across" ? "down" : "across";
  saveStore();
  renderPuzzle();
}

function stepCursor(delta) {
  const st = ensureLevelState(getActiveLevel());
  const clue = getActiveClue();
  const cells = getCellsForClue(clue);
  const idx = cells.findIndex(p => p.r === st.cursor.r && p.c === st.cursor.c);
  if (idx === -1) return;
  const nextIdx = Math.max(0, Math.min(cells.length - 1, idx + delta));
  st.cursor = { ...cells[nextIdx] };
}

function moveArrow(dr, dc) {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  let nr = st.cursor.r + dr;
  let nc = st.cursor.c + dc;
  while (nr >= 0 && nr < lvl.size && nc >= 0 && nc < lvl.size) {
    if (puzzleSolution[nr][nc] !== null) {
      st.cursor = { r: nr, c: nc };
      if (dr !== 0) st.direction = "down";
      if (dc !== 0) st.direction = "across";
      hintOpen = false;
      saveStore();
      renderPuzzle();
      return;
    }
    nr += dr;
    nc += dc;
  }
}

function jumpClue(step) {
  const lvl = getActiveLevel();
  if (!lvl.words.length) return;
  const cur = getActiveClue();
  const idx = lvl.words.findIndex(w => w.id === cur.id);
  const next = lvl.words[(idx + step + lvl.words.length) % lvl.words.length];
  const st = ensureLevelState(lvl);
  st.direction = next.dir;
  st.cursor = { r: next.r, c: next.c };
  hintOpen = false;
  saveStore();
  renderPuzzle();
}

function buildDynamicHint(clue) {
  const definition = String(clue.clue || "Think about the meaning of the clue").trim().replace(/[.!?]+$/, "");
  const answer = String(clue.word || "");
  const first = answer ? answer[0].toUpperCase() : "";
  const count = Number(clue.length || answer.length || 0);
  const variants = [
    `Put the clue in your own words: “${definition}”. What word fits that meaning?`,
    `Think of a common word for “${definition}”. Check the crossing letters as you narrow it down.`,
    count ? `This answer has ${count} letters. Look for a word that matches: “${definition}”.` : `Focus on the key idea: “${definition}”. Which word describes it?`,
    first ? `A small nudge: it starts with “${first}”. Now match the rest to “${definition}”.` : `Try a synonym for “${definition}”, then use the crossing letters to confirm it.`
  ];
  let next = Math.floor(Math.random() * variants.length);
  if (next === lastHintVariant) next = (next + 1 + Math.floor(Math.random() * (variants.length - 1))) % variants.length;
  lastHintVariant = next;
  return variants[next];
}

function showWordHint() {
  const clue = getActiveClue();
  if (!clue || !clue.word && !clue.clue) return;
  if ((Number(store.coins) || 0) < HINT_COIN_COST) {
    refreshCharacterUI(`You need ${HINT_COIN_COST} coins for a hint. Solve words or complete quests to earn more.`, "oops");
    return;
  }
  store.coins -= HINT_COIN_COST;
  store.playerStats.hintsUsed = (Number(store.playerStats.hintsUsed) || 0) + 1;
  currentHintText = buildDynamicHint(clue);
  hintOpen = true;
  saveStore();
  syncHeaderUI();
  refreshCharacterUI(`Hint (${HINT_COIN_COST} coins): ${currentHintText}`, "think");
  renderPuzzle();
}

function revealLetter() {
  const lvl = getActiveLevel();
  if (lvl.isCloud) { refreshCharacterUI("Letter reveal is disabled in verified puzzles.", "think"); return; }
  const st = ensureLevelState(lvl);
  const target = puzzleSolution[st.cursor.r]?.[st.cursor.c];
  if (!target) return;
  const prevSolved = new Set(lvl.words.filter(isClueComplete).map(w => w.id));
  st.entries[st.cursor.r][st.cursor.c] = target;
  st.marks[st.cursor.r][st.cursor.c] = "ok";
  store.playerStats.revealsUsed += 1;
  lastPopped = `${st.cursor.r},${st.cursor.c}`;
  stepCursor(1);
  SoundFX.tap();
  const newlySolved = lvl.words.find(w => isClueComplete(w) && !prevSolved.has(w.id));
  if (newlySolved) {
    recordWordSolved(lvl, newlySolved);
    SoundFX.wordSolved();
    refreshCharacterUI(`Revealed and completed ${newlySolved.word}!`, "happy");
  }
  saveStore();
  renderPuzzle();
}

function checkWord() {
  const activeLevel = getActiveLevel();
  if (activeLevel.isCloud) { refreshCharacterUI("Cloud answers are checked securely when every word is filled.", "think"); return; }
  const st = ensureLevelState(activeLevel);
  const clue = getActiveClue();
  let wrongs = 0;
  for (const p of getCellsForClue(clue)) {
    const val = st.entries[p.r][p.c];
    if (!val) continue;
    const ok = val === puzzleSolution[p.r][p.c];
    st.marks[p.r][p.c] = ok ? "ok" : "err";
    if (!ok) wrongs++;
  }
  if (wrongs) {
    store.comboCount = 0;
    SoundFX.wrong();
    refreshCharacterUI(`${wrongs} letter(s) need fixing.`, "oops");
  } else {
    SoundFX.tap();
    refreshCharacterUI("Word check looks clean!", "happy");
  }
  saveStore();
  renderPuzzle();
}

function checkAll() {
  const lvl = getActiveLevel();
  if (lvl.isCloud) { refreshCharacterUI("Fill every word to submit this puzzle for server verification.", "think"); return; }
  const st = ensureLevelState(lvl);
  let wrongs = 0;
  for (let r = 0; r < lvl.size; r++) {
    for (let c = 0; c < lvl.size; c++) {
      if (!puzzleSolution[r][c] || !st.entries[r][c]) continue;
      const ok = st.entries[r][c] === puzzleSolution[r][c];
      st.marks[r][c] = ok ? "ok" : "err";
      if (!ok) wrongs++;
    }
  }
  if (wrongs) {
    store.comboCount = 0;
    SoundFX.wrong();
    refreshCharacterUI(`Found ${wrongs} wrong letter(s).`, "oops");
  } else {
    SoundFX.tap();
    refreshCharacterUI("All checked letters match!", "happy");
  }
  saveStore();
  renderPuzzle();
}

function clearGrid() {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  for (let r = 0; r < lvl.size; r++) {
    for (let c = 0; c < lvl.size; c++) {
      st.entries[r][c] = "";
      st.marks[r][c] = "";
    }
  }
  store.comboCount = 0;
  saveStore();
  renderPuzzle();
}

function toggleFilter() {
  onlyUnsolved = !onlyUnsolved;
  const btn = document.getElementById("btn-filter");
  if (btn) btn.textContent = onlyUnsolved ? "Show: Unsolved" : "Show: All";
  renderPuzzle();
}

function handleLetterInput(ch) {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  if (!puzzleSolution[st.cursor.r] || !puzzleSolution[st.cursor.r][st.cursor.c]) return;

  const prevSolved = new Set(lvl.words.filter(isClueComplete).map(w => w.id));
  st.entries[st.cursor.r][st.cursor.c] = ch.toUpperCase();
  st.marks[st.cursor.r][st.cursor.c] = "";
  lastPopped = `${st.cursor.r},${st.cursor.c}`;
  stepCursor(1);
  SoundFX.tap();

  const newlySolved = lvl.words.find(w => isClueComplete(w) && !prevSolved.has(w.id));
  if (newlySolved) {
    SoundFX.wordSolved();
    if (lvl.isCloud) {
      store.comboCount += 1;
      refreshCharacterUI(`Word filled: ${newlySolved.num} ${newlySolved.dir}. Verified rewards are awarded after server validation.`, "happy");
    } else {
      store.comboCount += 1;
      const activeCh = getChar();
      const firstWordInPuzzle = !store.wordRewards.some(key => key.startsWith(`${lvl.id}:`));
      const firstSolve = recordWordSolved(lvl, newlySolved);
      const ability = getHeroAbility(activeCh);
      const abilityBase = firstSolve ? ability.bonus(store.comboCount, newlySolved, firstWordInPuzzle) : 0;
      const heroLevel = getHeroProgress(activeCh.id).level;
      const abilityBonus = abilityBase ? abilityBase + (heroLevel - 1) * 2 : 0;
      const earned = 15 + activeCh.bonusPerWord + Math.min(30, (store.comboCount - 1) * activeCh.streakStep) + abilityBonus;
      if (firstSolve) {
        addHeroXP(activeCh.id, 10);
        progressHeroDailyQuest(activeCh, store.comboCount, newlySolved, firstWordInPuzzle);
        progressDailyQuest("words", 1);
        store.coins += earned;
        recordCoinEarning(earned);
      }
      const abilityNote = abilityBonus ? ` (${ability.name} +${abilityBonus})` : "";
      refreshCharacterUI(firstSolve ? `Solved ${newlySolved.word}! +${earned} coins${abilityNote} (Combo x${store.comboCount}).` : `Solved ${newlySolved.word}! This word's reward was already claimed.`, "happy");
    }
    cloudSubmitAttempted = false;
  }

  saveStore();
  syncHeaderUI();
  renderPuzzle();
}

function handleBackspace() {
  const st = ensureLevelState(getActiveLevel());
  if (st.entries[st.cursor.r][st.cursor.c]) {
    st.entries[st.cursor.r][st.cursor.c] = "";
    st.marks[st.cursor.r][st.cursor.c] = "";
  } else {
    stepCursor(-1);
    st.entries[st.cursor.r][st.cursor.c] = "";
    st.marks[st.cursor.r][st.cursor.c] = "";
  }
  SoundFX.tap();
  saveStore();
  renderPuzzle();
}

function renderOnScreenKeyboard() {
  const kb = document.getElementById("onscreen-kb");
  if (!kb) return;
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  kb.innerHTML = "";
  rows.forEach((letters, idx) => {
    const rowEl = document.createElement("div");
    rowEl.className = "kb-row";
    for (const ltr of letters) {
      const b = document.createElement("button");
      b.className = "kb-key";
      b.textContent = ltr;
      b.addEventListener("click", () => handleLetterInput(ltr));
      rowEl.appendChild(b);
    }
    if (idx === 2) {
      const dirB = document.createElement("button");
      dirB.className = "kb-key";
      dirB.textContent = "⇄ Dir";
      dirB.addEventListener("click", toggleDir);
      rowEl.appendChild(dirB);

      const backB = document.createElement("button");
      backB.className = "kb-key";
      backB.textContent = "⌫";
      backB.addEventListener("click", handleBackspace);
      rowEl.appendChild(backB);
    }
    kb.appendChild(rowEl);
  });
}

function checkLevelCompletionUI() {
  const lvl = getActiveLevel();
  const banner = document.getElementById("complete-banner");
  const txt = document.getElementById("complete-text");
  if (!banner || !txt) return;

  const allSolved = lvl.words.length > 0 && lvl.words.every(isClueComplete);
  if (!allSolved) {
    banner.classList.remove("show");
    return;
  }
  if (lvl.isCloud) {
    banner.classList.remove("show");
    if (!cloudAttemptId || cloudSubmitPending || cloudSubmitAttempted) return;
    cloudSubmitPending = true;
    cloudSubmitAttempted = true;
    const st = ensureLevelState(lvl);
    const answers = lvl.words.map(w => getCellsForClue(w).map(cell => st.entries[cell.r][cell.c] || "").join(""));
    window.CrosswordGoCloud.submitVerifiedAttempt(cloudAttemptId, answers).then(result => {
      txt.textContent = `Verified completion! +${result.score || 0} rank score.`;
      banner.classList.add("show");
      refreshCharacterUI("Your answers were verified by the server. Global score updated.", "happy");
      populateLevelSelector();
    }).catch(error => {
      cloudSubmitAttempted = false;
      txt.textContent = `Not verified: ${error.message}. Correct the grid and try again.`;
      banner.classList.add("show");
      refreshCharacterUI("The server rejected this answer set. Check the letters and try again.", "oops");
    }).finally(() => { cloudSubmitPending = false; });
    return;
  }

  let changed = false;
  if (!store.claimedBonuses.includes(lvl.id)) {
    store.claimedBonuses.push(lvl.id);
    store.coins += lvl.bonusCoins;
    recordCoinEarning(lvl.bonusCoins);
    store.playerStats.puzzlesCompleted += 1;
    progressDailyQuest("puzzle", 1);
    awardRankPoints(10, "Puzzle completed");
    const elapsed = ensureLevelState(lvl).seconds || 0;
    const best = store.playerStats.bestTimeSeconds || 0;
    if (!best || elapsed < best) store.playerStats.bestTimeSeconds = elapsed;
    awardXP(50, "Puzzle complete!");
    changed = true;
  }
  const today = getTodayKey();
  if (lvl.id.startsWith("daily_")) progressDailyQuest("daily", 1);
  if (lvl.id.startsWith("daily_") && store.lastStreakDate !== today) {
    const gap = store.lastStreakDate ? dayDiffUTC(store.lastStreakDate, today) : null;
    store.streak = gap === 1 ? store.streak + 1 : 1;
    store.lastStreakDate = today;
    changed = true;
    checkAchievements();
  }
  if (changed) {
    saveStore();
    syncHeaderUI();
    SoundFX.unlock();
  }

  txt.textContent = `🎉 ${lvl.title} complete! (+${lvl.bonusCoins} 🪙)`;
  banner.classList.add("show");
}

function renderPuzzle() {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  const query = (document.getElementById("clue-search")?.value || "").trim().toLowerCase();

  if (document.getElementById("dir-label")) {
    document.getElementById("dir-label").textContent = st.direction === "across" ? "Across" : "Down";
  }

  const activeClue = getActiveClue();
  const activeCells = getCellsForClue(activeClue);
  const highlightSet = new Set(activeCells.map(p => `${p.r},${p.c}`));

  if (document.getElementById("active-clue-tag")) {
    document.getElementById("active-clue-tag").textContent =
      `${activeClue.num} ${activeClue.dir.toUpperCase()} (${activeClue.length || activeClue.word.length})`;
    document.getElementById("active-clue-text").textContent = activeClue.clue;
    document.getElementById("active-pattern").textContent =
      activeCells.map(p => st.entries[p.r][p.c] || "_").join(" ");
  }

  const hintDrawer = document.getElementById("hint-drawer");
  if (hintDrawer) {
    hintDrawer.textContent = `💡 ${currentHintText || "Spend 15 coins to get a fresh hint for this clue."}`;
    hintDrawer.classList.toggle("open", hintOpen);
  }

  const numMap = new Map();
  for (const w of lvl.words) {
    const key = `${w.r},${w.c}`;
    if (!numMap.has(key)) numMap.set(key, w.num);
  }

  const gridEl = document.getElementById("grid");
  if (gridEl) {
    gridEl.style.gridTemplateColumns = `repeat(${lvl.size}, var(--cell-size))`;
    gridEl.innerHTML = "";
    let totalCells = 0, filledCells = 0;

    for (let r = 0; r < lvl.size; r++) {
      for (let c = 0; c < lvl.size; c++) {
        const sol = puzzleSolution[r][c];
        const cell = document.createElement("div");
        if (!sol) {
          cell.className = "cell block";
        } else {
          totalCells++;
          const val = st.entries[r][c];
          if (val) filledCells++;
          const isSel = st.cursor.r === r && st.cursor.c === c;
          const isInWord = highlightSet.has(`${r},${c}`);
          const mark = st.marks[r][c];
          const popClass = lastPopped === `${r},${c}` ? "pop" : "";
          cell.className = [
            "cell open",
            isInWord ? "in-word" : "",
            isSel ? "active" : "",
            mark === "ok" ? "ok" : "",
            mark === "err" ? "err" : "",
            popClass
          ].filter(Boolean).join(" ");

          if (numMap.has(`${r},${c}`)) {
            const numEl = document.createElement("span");
            numEl.className = "cell-num";
            numEl.textContent = numMap.get(`${r},${c}`);
            cell.appendChild(numEl);
          }

          const letterEl = document.createElement("span");
          letterEl.textContent = val;
          cell.appendChild(letterEl);

          cell.addEventListener("click", () => {
            if (st.cursor.r === r && st.cursor.c === c) {
              toggleDir();
            } else {
              st.cursor = { r, c };
              const cellClues = lvl.words.filter(w =>
                getCellsForClue(w).some(p => p.r === r && p.c === c)
              );
              if (!cellClues.some(w => w.dir === st.direction) && cellClues[0]) {
                st.direction = cellClues[0].dir;
              }
              hintOpen = false;
              currentHintText = "";
              saveStore();
              renderPuzzle();
            }
          });
        }
        gridEl.appendChild(cell);
      }
    }
    lastPopped = null;
    if (document.getElementById("progress-text")) {
      document.getElementById("progress-text").textContent = `${filledCells} / ${totalCells}`;
    }
  }

  const solvedCount = lvl.words.filter(isClueComplete).length;
  if (document.getElementById("words-text")) {
    document.getElementById("words-text").textContent = `${solvedCount} / ${lvl.words.length}`;
  }
  if (document.getElementById("combo-text")) {
    document.getElementById("combo-text").textContent = `x${1 + Math.floor(store.comboCount / 2)} (${store.comboCount})`;
  }

  const acrossList = document.getElementById("across-list");
  const downList = document.getElementById("down-list");
  if (acrossList && downList) {
    acrossList.innerHTML = "";
    downList.innerHTML = "";
    for (const w of lvl.words) {
      const done = isClueComplete(w);
      if (onlyUnsolved && done && w.id !== activeClue.id) continue;
      if (query && !w.clue.toLowerCase().includes(query) && !String(w.num).includes(query)) continue;

      const row = document.createElement("div");
      row.className = [
        "clue-row",
        w.id === activeClue.id ? "selected" : "",
        done ? "completed" : ""
      ].filter(Boolean).join(" ");
      const numberEl = document.createElement("span");
      numberEl.className = "clue-num";
      numberEl.textContent = `${w.num}.`;
      const clueTextEl = document.createElement("span");
      clueTextEl.textContent = w.clue;
      row.append(numberEl, clueTextEl);
      row.addEventListener("click", () => {
        st.direction = w.dir;
        st.cursor = { r: w.r, c: w.c };
        hintOpen = false;
        currentHintText = "";
        saveStore();
        renderPuzzle();
      });

      if (w.dir === "across") acrossList.appendChild(row);
      else downList.appendChild(row);
    }
  }

  checkLevelCompletionUI();
}

function updateTimerDisplay() {
  const st = ensureLevelState(getActiveLevel());
  const tEl = document.getElementById("timer-text");
  if (tEl) {
    const m = String(Math.floor((st.seconds || 0) / 60)).padStart(2, "0");
    const s = String((st.seconds || 0) % 60).padStart(2, "0");
    tEl.textContent = `${m}:${s}`;
  }
}

async function initVerifiedPuzzleCatalog() {
  const status = document.getElementById("complete-text");
  if (!window.CrosswordGoCloud?.listPublishedPuzzles) return;
  try {
    const rows = await window.CrosswordGoCloud.listPublishedPuzzles();
    publishedCloudLevels = rows.filter(row => row.grid?.mask && Array.isArray(row.grid.words)).map(row => ({
      id: `cloud_${row.id}`, cloudId: row.id, title: row.title, category: row.category,
      difficulty: row.difficulty, size: row.grid.size, grid: row.grid, words: row.grid.words,
      bonusCoins: 0, isCloud: true
    }));
    if (!publishedCloudLevels.length) return;
    const first = publishedCloudLevels[0];
    const attempt = await window.CrosswordGoCloud.startVerifiedAttempt(first.cloudId);
    cloudAttemptId = attempt.attempt_id;
    cloudSubmitAttempted = false;
    store.activeLevelId = first.id;
    ensureLevelState(first);
    puzzleSolution = buildSolution(first);
    populateLevelSelector();
    renderPuzzle();
    refreshCharacterUI(`Loaded verified puzzle: ${first.title}.`, "think");
  } catch (error) {
    if (status) status.textContent = `Verified puzzles require a signed-in, verified account: ${error.message}`;
  }
}

function initPuzzlePage() {
  syncHeaderUI();
  document.documentElement.style.setProperty("--cell-size", `${store.cellPx || 36}px`);
  const themeSel = document.getElementById("theme-select");
  if (themeSel) themeSel.value = store.stageTheme || "theme-midnight";

  populateLevelSelector();
  const lvl = getActiveLevel();
  ensureLevelState(lvl);
  puzzleSolution = buildSolution(lvl);

  refreshCharacterUI(getChar().greet);
  renderOnScreenKeyboard();
  updateTimerDisplay();
  renderPuzzle();

  const rig = document.getElementById("character-rig");
  if (rig) {
    rig.addEventListener("click", () => refreshCharacterUI(getChar().greet, "happy"));
    rig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        refreshCharacterUI(getChar().greet, "happy");
      }
    });
  }

  const charUpload = document.getElementById("upload-character");
  if (charUpload) {
    charUpload.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        store.customCharImages[store.selectedCharId] = reader.result;
        saveStore();
        refreshCharacterUI(`Custom art saved for ${getChar().name}!`, "happy");
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });
  }

  const bgUpload = document.getElementById("upload-stage-bg");
  if (bgUpload) {
    bgUpload.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        store.customStageBg = reader.result;
        saveStore();
        refreshCharacterUI("Stage background updated!", "happy");
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });
  }

  setInterval(() => {
    const st = ensureLevelState(getActiveLevel());
    st.seconds = (st.seconds || 0) + 1;
    updateTimerDisplay();
  }, 1000);

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowUp") { e.preventDefault(); moveArrow(-1, 0); }
    else if (e.key === "ArrowDown") { e.preventDefault(); moveArrow(1, 0); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); moveArrow(0, -1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); moveArrow(0, 1); }
    else if (e.key === "Tab") { e.preventDefault(); jumpClue(e.shiftKey ? -1 : 1); }
    else if (e.key === " ") { e.preventDefault(); toggleDir(); }
    else if (e.key === "Backspace") { e.preventDefault(); handleBackspace(); }
    else if (/^[a-zA-Z]$/.test(e.key)) handleLetterInput(e.key);
  });
}

function resetMediaAssets() {
  delete store.customCharImages[store.selectedCharId];
  store.customStageBg = null;
  saveStore();
  refreshCharacterUI("Reset character art & stage background.", "think");
}

// ---------- Roster Page Logic ----------
let fullRosterFilter = "all";

function setFullRosterFilter(f) {
  fullRosterFilter = f;
  document.querySelectorAll(".toolbar .filter-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.rfilter === f);
  });
  renderFullRoster();
}

function renderFullRoster() {
  syncHeaderUI();
  const grid = document.getElementById("full-roster-grid");
  if (!grid) return;

  document.getElementById("full-unlocked-count").textContent = `${store.unlockedIds.length} / ${CHARACTERS.length}`;
  document.getElementById("full-equipped-name").textContent = getChar().name;

  grid.innerHTML = "";
  const list = CHARACTERS.filter(ch => {
    if (fullRosterFilter === "Male" || fullRosterFilter === "Female") return ch.gender === fullRosterFilter;
    if (fullRosterFilter === "unlocked") return isUnlocked(ch.id);
    if (fullRosterFilter === "locked") return !isUnlocked(ch.id);
    return true;
  });

  list.forEach(ch => {
    const idx = CHARACTERS.findIndex(c => c.id === ch.id) + 1;
    const unlocked = isUnlocked(ch.id);
    const equipped = ch.id === store.selectedCharId;

    const card = document.createElement("article");
    card.className = `char-card ${equipped ? "equipped" : ""}`;
    card.innerHTML = `
      <div class="char-card-top">
        <span>#${idx} • ${ch.gender}</span>
        <span>${ch.cost === 0 ? "FREE" : unlocked ? "UNLOCKED" : ch.cost + " 🪙"}</span>
      </div>
      <div class="char-card-name">${ch.acc} ${ch.name} <span style="font-size:0.78rem; color:var(--muted);">(${ch.style})</span></div>
      <div class="char-card-perk">${ch.perk}</div>
      <div class="muted-copy" style="font-size:0.78rem;">"${ch.greet}"</div>
    `;

    const actionBtn = document.createElement("button");
    if (unlocked) {
      actionBtn.className = equipped ? "primary" : "";
      actionBtn.textContent = equipped ? "✓ Equipped" : "Equip Character";
      actionBtn.onclick = () => {
        store.selectedCharId = ch.id;
        saveStore();
        SoundFX.tap();
        renderFullRoster();
      };
    } else {
      actionBtn.className = "gold";
      actionBtn.disabled = store.coins < ch.cost;
      actionBtn.textContent = store.coins >= ch.cost
        ? `Unlock for ${ch.cost} 🪙`
        : `Need ${ch.cost} 🪙 (Have ${store.coins})`;
      actionBtn.onclick = () => {
        if (store.coins < ch.cost) return;
        store.coins -= ch.cost;
        store.unlockedIds.push(ch.id);
        store.selectedCharId = ch.id;
        checkAchievements();
        saveStore();
        SoundFX.unlock();
        renderFullRoster();
      };
    }
    card.appendChild(actionBtn);
    grid.appendChild(card);
  });
}

function initRosterPage() {
  renderFullRoster();
}

// ---------- Daily & Builder Page Logic ----------
function buildShareSummaryText() {
  const lvl = getActiveLevel();
  const st = ensureLevelState(lvl);
  const sol = buildSolution(lvl);
  const solvedWords = lvl.words.filter(w =>
    getCellsForClue(w).every(p => st.entries[p.r]?.[p.c] === sol[p.r]?.[p.c])
  ).length;
  const sec = st.seconds || 0;
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  return [
    `Crossword Studio — ${lvl.title}`,
    `Words: ${solvedWords}/${lvl.words.length} • Time: ${mm}:${ss}`,
    `Character: ${getChar().name} • Streak: ${store.streak}d • Coins: ${store.coins}`
  ].join("\n");
}

function copyShareSummary() {
  const text = buildShareSummaryText();
  const prev = document.getElementById("share-preview");
  if (prev) prev.textContent = text;
  const btn = document.getElementById("share-btn") || document.getElementById("daily-share-btn");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = "✓ Copied!";
        setTimeout(() => { btn.textContent = orig; }, 1400);
      }
    }).catch(() => {});
  }
  SoundFX.tap();
}

function launchDailyPuzzle() {
  const daily = buildDailyLevel();
  store.activeLevelId = daily.id;
  ensureLevelState(daily);
  saveStore();
  window.location.href = "play.html";
}

function buildAndPlayCustomPuzzle() {
  const title = (document.getElementById("custom-title")?.value || "Custom Crossword").trim() || "Custom Crossword";
  const rawLines = (document.getElementById("custom-words-input")?.value || "").split(/\r?\n/);
  const pairs = [];
  for (const line of rawLines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const word = line.slice(0, idx).trim();
    const clue = line.slice(idx + 1).trim();
    if (word && clue) pairs.push([word, clue]);
  }

  const fb = document.getElementById("builder-feedback");
  if (pairs.length < 2) {
    if (fb) fb.textContent = "Add at least 2 lines formatted as WORD: Clue.";
    return;
  }

  const customLvl = autoBuildLevel(`custom_${Date.now()}`, `Custom • ${title}`, 120, pairs);
  if (!customLvl.words.length) {
    if (fb) fb.textContent = "Use 3–11 letter words with A–Z characters.";
    return;
  }
  store.customPuzzles.push(customLvl);
  store.activeLevelId = customLvl.id;
  ensureLevelState(customLvl);
  saveStore();
  SoundFX.unlock();
  window.location.href = "play.html";
}

function exportCustomPuzzles() {
  const blob = new Blob([JSON.stringify(store.customPuzzles, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "crossword-custom-puzzles.json";
  a.click();
  URL.revokeObjectURL(url);
}

function deleteCustomPuzzle(id) {
  store.customPuzzles = store.customPuzzles.filter(p => p.id !== id);
  if (store.activeLevelId === id) {
    store.activeLevelId = BUILTIN_LEVELS[0].id;
  }
  saveStore();
  renderCustomPuzzlesList();
}

function renderCustomPuzzlesList() {
  const box = document.getElementById("custom-puzzles-list");
  if (!box) return;
  box.innerHTML = "";
  if (!store.customPuzzles.length) {
    box.innerHTML = `<div class="muted-copy">No saved custom puzzles yet.</div>`;
    return;
  }
  store.customPuzzles.forEach(p => {
    const row = document.createElement("div");
    row.className = "custom-item";
    const summary = document.createElement("span");
    const titleEl = document.createElement("strong");
    titleEl.textContent = p.title;
    summary.append(titleEl, document.createTextNode(` (${p.words.length} words)`));
    row.appendChild(summary);

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "6px";

    const playBtn = document.createElement("button");
    playBtn.className = "primary";
    playBtn.textContent = "Play";
    playBtn.onclick = () => {
      store.activeLevelId = p.id;
      ensureLevelState(p);
      saveStore();
      window.location.href = "play.html";
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "✕";
    delBtn.title = "Delete puzzle";
    delBtn.onclick = () => deleteCustomPuzzle(p.id);

    actions.appendChild(playBtn);
    actions.appendChild(delBtn);
    row.appendChild(actions);
    box.appendChild(row);
  });
}

function initDiscoveryPage() {
  syncHeaderUI();
  const topic = document.getElementById("puzzle-topic");
  if (topic) topic.addEventListener("change", renderDiscoveryCards);
  renderDiscoveryCards();
}

function renderDiscoveryCards() {
  const host = document.getElementById("discovery-list");
  if (!host) return;
  const topic = document.getElementById("puzzle-topic")?.value || "all";
  const picks = BUILTIN_LEVELS;
  host.replaceChildren();
  const summary = document.createElement("p");
  summary.className = "muted-copy small-note";
  const count = topic === "all" ? WORD_BANK.length : WORD_BANK.filter(([, , category]) => category === topic).length;
  summary.textContent = `${count}+ available clue entries in this topic. Choose difficulty and generate a fresh grid above.`;
  host.appendChild(summary);
  picks.forEach((level, index) => {
    const card = document.createElement("article");
    card.className = "discovery-card";
    const emoji = document.createElement("span"); emoji.className = "emoji"; emoji.textContent = index % 2 ? "🗺️" : "🧠";
    const info = document.createElement("div");
    const title = document.createElement("strong"); title.textContent = level.title;
    const desc = document.createElement("p"); desc.textContent = `${level.words.length} clues · ${level.size}×${level.size} grid`;
    info.append(title, desc);
    const btn = document.createElement("button"); btn.className = "primary"; btn.textContent = "Play";
    btn.onclick = () => startDiscoveryPuzzle(level.id);
    card.append(emoji, info, btn); host.appendChild(card);
  });
}

function startDiscoveryPuzzle(levelId) {
  store.activeLevelId = levelId;
  ensureLevelState(getActiveLevel());
  saveStore();
  window.location.href = "play.html";
}

function playRandomDiscovery() {
  const topic = document.getElementById("puzzle-topic")?.value || "all";
  const difficulty = document.getElementById("puzzle-difficulty")?.value || "mixed";
  const fresh = buildFreshGeneratedLevel(topic, difficulty);
  store.activeLevelId = fresh.id;
  ensureLevelState(fresh);
  saveStore();
  window.location.href = "play.html";
}

async function playAICrossword() {
  const button = document.getElementById("ai-generate-button");
  const status = document.getElementById("ai-generate-status");
  const topic = document.getElementById("puzzle-topic")?.value || "all";
  const difficulty = document.getElementById("puzzle-difficulty")?.value || "mixed";
  const client = window.CrosswordGoCloud?.client;
  if (!client) { if (status) status.textContent = "Cloud connection is unavailable. Try again after the page finishes loading."; return; }
  if (button) { button.disabled = true; button.textContent = "Generating…"; }
  if (status) status.textContent = "Checking your account and free-tier safety lock…";
  try {
    const { data: { session } } = await client.auth.getSession();
    if (!session) throw new Error("Sign in with a verified account to generate an AI crossword.");
    if (!store.playerSeed) {
      store.playerSeed = `player_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
      saveStore();
    }
    const recentAnswers = [...new Set([
      ...(Array.isArray(store.generatedWordHistory) ? store.generatedWordHistory : []),
      ...(Array.isArray(store.aiWordBank) ? store.aiWordBank.map(entry => entry?.[0]) : [])
    ].map(word => String(word || "").toUpperCase().replace(/[^A-Z]/g, "")).filter(Boolean))].slice(-90);
    const recentPuzzleSets = (Array.isArray(store.generatedPuzzleHistory) ? store.generatedPuzzleHistory : [])
      .slice(-12).map(signature => String(signature).slice(0, 600));
    const { data, error } = await client.functions.invoke("generate-crossword", {
      body: {
        topic, difficulty,
        playerSeed: store.playerSeed,
        generationNonce: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
        recentAnswers,
        recentPuzzleSets,
        playerLevel: (() => { try { return getPlayerLevel(); } catch (_) { return 1; } })()
      }
    });
    if (error) {
      let detail = data?.error || error.message || "";
      try { const payload = await error.context?.clone?.().json(); detail = payload?.error || detail; } catch (_) {}
      throw new Error(detail);
    }
    if (!Array.isArray(data?.words) || data.words.length < 12) throw new Error("The AI returned an incomplete crossword. Try again.");
    const pairs = data.words.map(item => [item.answer, item.clue]);
    // Keep validated AI entries in this player's local word bank so future procedural
    // puzzles can draw from an expanding, personalized pool without repeating the same set.
    const aiEntries = data.words.map(item => [
      String(item.answer || "").toUpperCase().replace(/[^A-Z]/g, ""),
      String(item.clue || "").trim().slice(0, 140),
      topic === "all" ? "general" : topic
    ]).filter(([word, clue]) => word.length >= 3 && word.length <= 11 && clue.length >= 8);
    const existingAI = Array.isArray(store.aiWordBank) ? store.aiWordBank : [];
    const mergedAI = new Map([...existingAI, ...aiEntries].map(entry => [entry[0], entry]));
    store.aiWordBank = [...mergedAI.values()].slice(-500);
    const id = `ai_${Date.now()}_${Math.floor(Math.random()*100000)}`;
    const topicLabel = topic === "all" ? "Mixed Topics" : topic[0].toUpperCase()+topic.slice(1);
    const level = autoBuildLevel(id, `AI • ${topicLabel} • ${difficulty}`, 100, pairs);
    if (level.words.length < 8) throw new Error("ai_output_failed_validation");
    level.category = topic; level.difficulty = difficulty; level.isAI = true;
    store.customPuzzles.push(level);
    if (store.customPuzzles.length > 30) store.customPuzzles.splice(0, store.customPuzzles.length - 30);
    store.activeLevelId = level.id;
    store.generatedCount = (store.generatedCount || 0) + 1;
    store.generatedWordHistory = [...(store.generatedWordHistory || []), ...level.words.map(word => word.word)].slice(-90);
    store.generatedPuzzleHistory = [...(store.generatedPuzzleHistory || []), level.words.map(word => word.word).sort().join("|")].slice(-24);
    saveStore(); ensureLevelState(level);
    if (status) status.textContent = `AI crossword ready · ${data.words.length} generated entries · ${data.remainingToday} free generations left today.`;
    window.location.href = "play.html";
  } catch (error) {
    const code = String(error?.message || error);
    const messages = {
      free_tier_not_confirmed: "AI generation is locked until the Gemini project is confirmed as Free Tier. This safety lock prevents accidental charges.",
      verified_account_required: "Verify your email and sign in before generating an AI crossword.",
      daily_ai_limit_reached: "You've used all 3 free AI crossword generations for today.",
      free_quota_exhausted: "Gemini's free daily quota is exhausted. Try again tomorrow.",
      ai_provider_unavailable: "Gemini is temporarily unavailable. Try again later.",
      ai_output_failed_validation: "The generated clues failed validation. Please try again."
    };
    if (status) status.textContent = messages[code] || code.replaceAll("_"," ");
  } finally {
    if (button) { button.disabled = false; button.textContent = "✨ Generate AI crossword"; }
  }
}

function initDailyAndBuilderPage() {
  syncHeaderUI();
  resetDailyQuestState();
  const today = getTodayKey();
  if (document.getElementById("daily-date-badge")) {
    document.getElementById("daily-date-badge").textContent = today;
    document.getElementById("daily-streak-val").textContent = `${store.streak} days`;
    document.getElementById("daily-status-val").textContent =
      store.claimedBonuses.includes(`daily_${today}`) ? "Completed Today" : "Available";
    renderDailyQuests();
    const sharePreview = document.getElementById("share-preview");
    if (sharePreview) sharePreview.textContent = buildShareSummaryText();
  }
  if (document.getElementById("custom-puzzle-list")) renderCustomPuzzlesList();

  const imp = document.getElementById("import-json-file");
  if (imp) {
    imp.addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(r.result);
          if (Array.isArray(parsed)) {
            const valid = parsed.filter(item => item && typeof item.id === "string" && Array.isArray(item.words));
            store.customPuzzles = [...store.customPuzzles, ...valid];
            saveStore();
            renderCustomPuzzlesList();
            document.getElementById("builder-feedback").textContent = `Imported ${valid.length} custom puzzle(s).`;
          } else {
            document.getElementById("builder-feedback").textContent = "JSON must be an array of puzzles.";
          }
        } catch (_) {
          document.getElementById("builder-feedback").textContent = "Invalid JSON file.";
        }
      };
      r.readAsText(f);
      e.target.value = "";
    });
  }
}

window.addEventListener("load", () => { initVerifiedPuzzleCatalog(); });

// Visible-tab play-time tracking, stored locally on this device.
(function trackPlayTime(){if(window.__cgPlayTimeTracker)return;window.__cgPlayTimeTracker=true;let last=Date.now();const flush=()=>{const now=Date.now();if(!document.hidden)store.totalPlaySeconds=(store.totalPlaySeconds||0)+Math.max(0,Math.min(90,Math.floor((now-last)/1000)));last=now;saveStore();const out=document.getElementById("profile-time-played");if(out){const h=Math.floor(store.totalPlaySeconds/3600),m=Math.floor((store.totalPlaySeconds%3600)/60);out.textContent=h?h+"h "+m+"m":m+" min";}};setInterval(flush,30000);document.addEventListener("visibilitychange",()=>{flush();last=Date.now();});window.addEventListener("pagehide",flush);})();
