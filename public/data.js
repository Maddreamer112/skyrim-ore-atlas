// ═══════════════════════════════════════════════════════
// SKYRIM ORE ATLAS — DATA
// Map image: 1920 × 1140 px (your actual game screenshot)
// Coordinates (x, y) are fractions 0–1 of image dimensions
// Calibrated against shield city icon positions in screenshot:
//   Solitude ~(0.195, 0.190)  Morthal ~(0.320, 0.308)
//   Dawnstar ~(0.468, 0.140)  Winterhold ~(0.752, 0.165)
//   Windhelm ~(0.810, 0.354)  Whiterun ~(0.495, 0.492)
//   Markarth ~(0.138, 0.548)  Falkreath ~(0.310, 0.758)
//   Riften   ~(0.796, 0.694)
// ═══════════════════════════════════════════════════════

const ORES = {
  gold: {
    label: 'Gold', color: '#FFD700', bg: '#2a1a00', border: '#FFD700',
    desc: 'Jewelry, Konahrik upgrade, Transmute target'
  },
  silver: {
    label: 'Silver', color: '#C8C8E0', bg: '#14142a', border: '#A0A0C8',
    desc: 'Jewelry, Transmute base material'
  },
  orichalcum: {
    label: 'Orichalcum', color: '#CD853F', bg: '#201400', border: '#CD853F',
    desc: 'Orcish armor & weapons'
  },
  moonstone: {
    label: 'Moonstone', color: '#00E5D4', bg: '#002520', border: '#00E5D4',
    desc: 'Elven armor & Glass gear'
  },
  malachite: {
    label: 'Malachite', color: '#40C870', bg: '#011a08', border: '#40C870',
    desc: 'Glass armor & weapons'
  },
  quicksilver: {
    label: 'Quicksilver', color: '#87CEEB', bg: '#001825', border: '#87CEEB',
    desc: 'Elven & Nordic Carved gear'
  },
  ebony: {
    label: 'Ebony', color: '#E05535', bg: '#1a0500', border: '#E05535',
    desc: 'Ebony & Daedric armor/weapons'
  },
};

// x/y are fractions of 1920x1140 image
// v = vein count, m = is dedicated mine
const LOCATIONS = [
  // ── GOLD ────────────────────────────────────────────────
  { id:1,  type:'gold',        name:'Kolskeggr Mine',          x:0.218, y:0.460, veins:17, mine:true,
    tip:'Best gold farm in the game — 17 veins + on-site smelter. E-NE of Markarth. Clear Forsworn first; talk to Pavo Attius afterwards to officially unlock it.',
    hold:'The Reach' },
  { id:2,  type:'gold',        name:'Lost Prospect Mine',      x:0.875, y:0.634, veins:3,  mine:true,
    tip:'Abandoned mine N of Black-Briar Lodge. Three gold veins hidden behind a waterfall inside. Enter and follow the left wall.',
    hold:'The Rift' },
  { id:3,  type:'gold',        name:'Bthardamz',               x:0.184, y:0.318, veins:4,  mine:false,
    tip:'Dwarven ruin W of Shrine to Peryite. 4 gold veins inside. Requires completing quest "The Only Cure" to fully access.',
    hold:'The Reach' },
  { id:4,  type:'gold',        name:'Darkshade Cave',          x:0.610, y:0.486, veins:4,  mine:false,
    tip:'Cave near Darkwater Crossing, E of Whiterun Hold. 4 gold veins. Home to a chaurus, so go in armed.',
    hold:'Eastmarch' },
  { id:5,  type:'gold',        name:'Whitewatch Tower (vein)', x:0.504, y:0.506, veins:1,  mine:false,
    tip:'Single gold vein S of Whitewatch Tower at the base of Dragonsreach hill. Easy early-game access — no enemies guarding it.',
    hold:'Whiterun Hold' },

  // ── SILVER ──────────────────────────────────────────────
  { id:6,  type:'silver',      name:'Sanuarach Mine',          x:0.158, y:0.422, veins:6,  mine:true,
    tip:'6-vein silver mine at Karthwasten village. Silver-Blood mercenaries may initially block access; complete the mini-quest to clear them out.',
    hold:'The Reach' },
  { id:7,  type:'silver',      name:'Cidhna Mine',             x:0.136, y:0.552, veins:4,  mine:true,
    tip:'Silver mine & forced-labour prison beneath Markarth. Accessed via the quest "No One Escapes Cidhna Mine." Owned by the Silver-Blood family.',
    hold:'The Reach' },
  { id:8,  type:'silver',      name:'Frostmere Crypt',         x:0.372, y:0.206, veins:3,  mine:false,
    tip:'Nordic tomb NW of Dawnstar. Silver veins deep inside, past Kyr and his bandits. Look for the Pale Blade sword while here.',
    hold:'The Pale' },
  { id:9,  type:'silver',      name:'Bloodlet Throne',         x:0.338, y:0.718, veins:2,  mine:false,
    tip:'Vampire lair in Falkreath Hold. Two silver veins past the throne room. Avoid detection or fight your way through a nest of vampires.',
    hold:'Falkreath Hold' },
  { id:10, type:'silver',      name:'Nchuand-Zel',             x:0.136, y:0.546, veins:2,  mine:false,
    tip:'Dwarven ruin under Markarth (Understone Keep). 2 silver veins in the excavation site. Accessible after speaking to Calcelmo.',
    hold:'The Reach' },

  // ── ORICHALCUM ──────────────────────────────────────────
  { id:11, type:'orichalcum',  name:'Bilegulch Mine',          x:0.254, y:0.650, veins:6,  mine:true,
    tip:'6-vein orichalcum mine SW of Fort Sungard. Currently occupied by Orc bandits. Has a smelter at the entrance for convenience.',
    hold:'Falkreath Hold' },
  { id:12, type:'orichalcum',  name:'Dushnikh Yal Mine',       x:0.164, y:0.614, veins:5,  mine:true,
    tip:'5-vein mine at Dushnikh Yal Orc stronghold S of Markarth. Must be Blood-Kin or an Orc to mine freely. Has a smelter.',
    hold:'The Reach' },
  { id:13, type:'orichalcum',  name:'Mor Khazgur Mine',        x:0.092, y:0.296, veins:4,  mine:true,
    tip:'4-vein mine at far-west Orc stronghold. Must be Blood-Kin (complete Companions quest or do Forgemaster\'s Fingers). Has smelter + anvil.',
    hold:'Haafingar' },
  { id:14, type:'orichalcum',  name:'Bonestrewn Crest',        x:0.715, y:0.458, veins:3,  mine:false,
    tip:'Mountain top S of Witchmist Grove in Eastmarch. 3 exterior veins on the rocky summit, plus a Word Wall for Frost Breath.',
    hold:'Eastmarch' },
  { id:15, type:'orichalcum',  name:"Froki's Shack",           x:0.716, y:0.686, veins:2,  mine:false,
    tip:'SW of Riften in the mountain range. 2 veins a few ledges down from Froki\'s Shack. Look down and to the right of the shack entrance.',
    hold:'The Rift' },

  // ── MOONSTONE ───────────────────────────────────────────
  { id:16, type:'moonstone',   name:"Soljund's Sinkhole",      x:0.250, y:0.566, veins:5,  mine:true,
    tip:'Primary moonstone mine E of Sky Haven Temple. 5 veins + 3 loose ore inside the crypt. Clear the Draugr first.',
    hold:'The Reach' },
  { id:17, type:'moonstone',   name:'Mzulft',                  x:0.858, y:0.462, veins:7,  mine:false,
    tip:'BEST moonstone location! 7 veins in this Dwarven ruin SE of Windhelm. Requires quest "Revealing the Unseen" (College of Winterhold) to fully access.',
    hold:'Eastmarch' },
  { id:18, type:'moonstone',   name:'Stony Creek Cave',        x:0.866, y:0.408, veins:2,  mine:false,
    tip:'Cave SE of Windhelm. Two moonstone veins at the very back of the cave. Also contains a Bandit Wizard enemy.',
    hold:'Eastmarch' },
  { id:19, type:'moonstone',   name:'Southfringe Sanctum',     x:0.428, y:0.786, veins:3,  mine:false,
    tip:'Cave S of Helgen near the Cyrodil gate. 1 vein near the locked gate and 2 veins SW near a rocky outcropping.',
    hold:'Falkreath Hold' },
  { id:20, type:'moonstone',   name:'Silent Moons Camp (veins)',x:0.406, y:0.388, veins:2,  mine:false,
    tip:'2 moonstone veins up the steep rocky hill N of Silent Moons Camp (N of Whiterun). Guarded by a bear or sabre cat.',
    hold:'Whiterun Hold' },
  { id:21, type:'moonstone',   name:'Nightcaller Temple',      x:0.492, y:0.148, veins:1,  mine:false,
    tip:'Fort E of Dawnstar on the mountaintop. 1 moonstone vein on a rocky platform outside, between two stone pillars.',
    hold:'The Pale' },
  { id:22, type:'moonstone',   name:'Darkfall Cave',           x:0.188, y:0.286, veins:2,  mine:false,
    tip:'N of Markarth in The Reach (Dawnguard DLC). 2 moonstone veins just across the bridge inside the cave.',
    hold:'The Reach' },
  { id:23, type:'moonstone',   name:'Blackreach (Moonstone)',  x:0.490, y:0.550, veins:2,  mine:false,
    tip:'Underground Dwarven city accessible via Alftand, Mzinchaleft, or Raldbthar. 2 moonstone veins in the cavern.',
    hold:'Underground' },

  // ── MALACHITE ───────────────────────────────────────────
  { id:24, type:'malachite',   name:'Steamscorch Mine',        x:0.772, y:0.324, veins:5,  mine:true,
    tip:'The ONLY dedicated malachite mine in Skyrim. 5 veins NE of Kynesgrove in Eastmarch. The miners here are friendly.',
    hold:'Eastmarch' },
  { id:25, type:'malachite',   name:'Labyrinthian',            x:0.396, y:0.368, veins:3,  mine:false,
    tip:'Ancient Nordic ruin SE of Morthal. 3 malachite veins inside. Visit during "The Staff of Magnus" College of Winterhold quest.',
    hold:'Hjaalmarch' },
  { id:26, type:'malachite',   name:'Dimhollow Crypt',         x:0.298, y:0.204, veins:2,  mine:false,
    tip:'N of the Lord Stone (Dawnguard DLC). 2 malachite veins inside. This is where you first meet Serana.',
    hold:'The Pale' },
  { id:27, type:'malachite',   name:'Ruunvald Excavation',     x:0.828, y:0.566, veins:2,  mine:false,
    tip:'Dawnguard DLC location in the Rift. 2 malachite veins. Part of the Serana companion quest chain.',
    hold:'The Rift' },
  { id:28, type:'malachite',   name:'Throat of the World',     x:0.564, y:0.604, veins:2,  mine:false,
    tip:'2 malachite veins on the upper path to the summit of the Throat of the World, near High Hrothgar.',
    hold:'Whiterun Hold' },

  // ── QUICKSILVER ─────────────────────────────────────────
  { id:29, type:'quicksilver', name:'Quicksilver Mine',        x:0.466, y:0.118, veins:5,  mine:true,
    tip:'Dedicated quicksilver mine in Dawnstar city. 5 veins + on-site smelter. Owned by Leigelf. Easy access from city.',
    hold:'The Pale' },
  { id:30, type:'quicksilver', name:'Forelhost',               x:0.846, y:0.754, veins:3,  mine:false,
    tip:'Nordic tomb SE of Riften. Dragon priest Rahgot\'s resting place. 3 quicksilver veins inside.',
    hold:'The Rift' },
  { id:31, type:'quicksilver', name:"Tolvald's Cave",          x:0.834, y:0.532, veins:2,  mine:false,
    tip:'Cave SE of Ansilvund and E of Shor\'s Watchtower in the Rift. 2 veins inside. Heavy Falmer presence.',
    hold:'The Rift' },
  { id:32, type:'quicksilver', name:'Druadach Redoubt',        x:0.116, y:0.506, veins:2,  mine:false,
    tip:'Forsworn stronghold camp deep in the Druadach Mountains, The Reach. 2 quicksilver veins inside.',
    hold:'The Reach' },
  { id:33, type:'quicksilver', name:'Lost Echo Cave',          x:0.090, y:0.202, veins:3,  mine:false,
    tip:'Cave in Haafingar Hold, W of Solitude and S of Steepfall Burrow. 3 quicksilver veins inside.',
    hold:'Haafingar' },

  // ── EBONY ───────────────────────────────────────────────
  { id:34, type:'ebony',       name:'Gloombound Mine',         x:0.814, y:0.492, veins:16, mine:true,
    tip:'KING of ebony — 16 veins! SE of Windhelm at the Narzulbur Orc stronghold. Enter directly and ignore the guards, or gain Blood-Kin status. Respawns every 10 days.',
    hold:'Eastmarch' },
  { id:35, type:'ebony',       name:'Redbelly Mine',           x:0.744, y:0.610, veins:3,  mine:true,
    tip:"Ebony mine in Shor's Stone NW of Riften. 3 veins. Clear the frostbite spider infestation first (there's a quest for this).",
    hold:'The Rift' },
  { id:36, type:'ebony',       name:'Blackreach (Ebony)',      x:0.506, y:0.574, veins:6,  mine:false,
    tip:'6 ebony veins in the underground Blackreach cavern — near Sinderion\'s Field Laboratory and by the southern waterfalls.',
    hold:'Underground' },
  { id:37, type:'ebony',       name:"Shrine of Mehrunes Dagon",x:0.584, y:0.240, veins:3,  mine:false,
    tip:"3 ebony veins + loose ore appear after rebuilding Mehrunes' Razor during the Daedric quest 'Pieces of the Past.'",
    hold:'The Pale' },
  { id:38, type:'ebony',       name:'Throat of the World',     x:0.576, y:0.628, veins:2,  mine:false,
    tip:'2 ebony veins at the very summit of the Throat of the World. Only accessible after the main story quest takes you there.',
    hold:'Whiterun Hold' },
  { id:39, type:'ebony',       name:'Northwind Mine',          x:0.790, y:0.546, veins:3,  mine:true,
    tip:'Small mine on the N side of Northwind Summit in the Rift. 3 ebony veins. Relatively obscure — easy to miss.',
    hold:'The Rift' },
  { id:40, type:'ebony',       name:'Labyrinthian Chasm',      x:0.400, y:0.376, veins:1,  mine:false,
    tip:'1 ebony vein in Labyrinthian Chasm + 3 ebony ingots in the Tribune section. Visit during the Staff of Magnus quest.',
    hold:'Hjaalmarch' },
  { id:41, type:'ebony',       name:'Arkngthamz',              x:0.128, y:0.438, veins:2,  mine:false,
    tip:'Dwarven ruin in The Reach (Dawnguard DLC). 2 ebony veins in the large chamber before the resonance gem puzzle.',
    hold:'The Reach' },
  { id:42, type:'ebony',       name:'Dead Drop Falls',         x:0.826, y:0.628, veins:2,  mine:false,
    tip:'2 ebony veins in the Rift near the end of a puzzle section on a hay pile with pickaxes nearby.',
    hold:'The Rift' },
];

// Cities for map reference labels
const CITIES = [
  { name:'Solitude',    x:0.193, y:0.190 },
  { name:'Morthal',     x:0.318, y:0.308 },
  { name:'Dawnstar',    x:0.468, y:0.142 },
  { name:'Winterhold',  x:0.754, y:0.164 },
  { name:'Windhelm',    x:0.812, y:0.356 },
  { name:'Whiterun',    x:0.493, y:0.492 },
  { name:'Markarth',    x:0.136, y:0.548 },
  { name:'Falkreath',   x:0.308, y:0.758 },
  { name:'Riften',      x:0.796, y:0.694 },
  { name:'Helgen',      x:0.446, y:0.734 },
  { name:'Riverwood',   x:0.422, y:0.614 },
  { name:'Rorikstead',  x:0.280, y:0.494 },
  { name:'Kynesgrove',  x:0.772, y:0.322 },
  { name:"Shor's Stone",x:0.746, y:0.606 },
  { name:'Narzulbur',   x:0.818, y:0.488 },
  { name:'Karthwasten', x:0.152, y:0.418 },
];
