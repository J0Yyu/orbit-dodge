(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const root = document.documentElement;
  const scoreLabelEl = document.getElementById("scoreLabel");
  const bestLabelEl = document.getElementById("bestLabel");
  const scoreEl = document.getElementById("scoreValue");
  const bestEl = document.getElementById("bestValue");
  const dustEl = document.getElementById("dustValue");
  const menuDustEl = document.getElementById("menuDustValue");
  const shopDustEl = document.getElementById("shopDustValue");
  const sectorPill = document.getElementById("sectorPill");
  const campaignProgressBar = document.getElementById("campaignProgressBar");
  const campaignStageLabel = document.getElementById("campaignStageLabel");
  const campaignPctLabel = document.getElementById("campaignPctLabel");
  const campaignFill = document.getElementById("campaignFill");
  const titanBar = document.getElementById("titanBar");
  const titanLabel = document.getElementById("titanLabel");
  const titanFill = document.getElementById("titanFill");
  const modeStatusBar = document.getElementById("modeStatusBar");
  const modeStatusLabel = document.getElementById("modeStatusLabel");
  const modeStatusValue = document.getElementById("modeStatusValue");
  const bossBar = document.getElementById("bossBar");
  const bossOrbsLeftEl = document.getElementById("bossOrbsLeft");
  const bossFill = document.getElementById("bossFill");
  const overdriveBadge = document.getElementById("overdriveBadge");
  const echoBadge = document.getElementById("echoBadge");
  const comboBadge = document.getElementById("comboBadge");
  const powerupBar = document.getElementById("powerupBar");
  const powerupLabel = document.getElementById("powerupLabel");
  const powerupFill = document.getElementById("powerupFill");
  const milestoneToast = document.getElementById("milestoneToast");
  const milestoneSub = document.getElementById("milestoneSub");
  const milestoneName = document.getElementById("milestoneName");

  const startOverlay = document.getElementById("startOverlay");
  const gameOverOverlay = document.getElementById("gameOverOverlay");
  const gameOverSectorEl = document.getElementById("gameOverSector");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const hangarOverlay = document.getElementById("hangarOverlay");
  const startMissionsEl = document.getElementById("startMissions");
  const gameOverMissionsEl = document.getElementById("gameOverMissions");
  const upgradesListEl = document.getElementById("upgradesList");
  const skinsGridEl = document.getElementById("skinsGrid");
  const coreSkinsGridEl = document.getElementById("coreSkinsGrid");
  const modeSelectorEl = document.getElementById("modeSelector");
  const modeDescEl = document.getElementById("modeDesc");
  const modeCueEl = document.getElementById("modeCue");
  const menuExtrasEl = document.getElementById("menuExtras");
  const toggleExtrasBtn = document.getElementById("toggleExtrasBtn");
  const menuSecondaryRow = document.getElementById("menuSecondaryRow");
  const menuRankStrip = document.getElementById("menuRankStrip");
  const tutorialBanner = document.getElementById("tutorialBanner");
  const tutorialStepTag = document.getElementById("tutorialStepTag");
  const tutorialGoalText = document.getElementById("tutorialGoalText");
  const skipTutorialBtn = document.getElementById("skipTutorialBtn");

  const menuRankBadge = document.getElementById("menuRankBadge");
  const menuStarsBadge = document.getElementById("menuStarsBadge");
  const menuTrophyCount = document.getElementById("menuTrophyCount");
  const streakBadge = document.getElementById("streakBadge");
  const overRankLabel = document.getElementById("overRankLabel");
  const overXpGain = document.getElementById("overXpGain");
  const overXpFill = document.getElementById("overXpFill");

  const finalScoreLabelEl = document.getElementById("finalScoreLabel");
  const finalBestLabelEl = document.getElementById("finalBestLabel");
  const finalScoreEl = document.getElementById("finalScore");
  const finalBestEl = document.getElementById("finalBest");
  const runSummaryEl = document.getElementById("runSummary");
  const nudgeTag = document.getElementById("nudgeTag");

  const campaignOverlay = document.getElementById("campaignOverlay");
  const campaignModeSelectorEl = document.getElementById("campaignModeSelector");
  const campaignModeSubEl = document.getElementById("campaignModeSub");
  const campaignGridEl = document.getElementById("campaignGrid");
  const campaignTotalStarsEl = document.getElementById("campaignTotalStars");
  const closeCampaignBtn = document.getElementById("closeCampaignBtn");

  const victoryOverlay = document.getElementById("victoryOverlay");
  const victorySectorLabel = document.getElementById("victorySectorLabel");
  const victoryChecklistEl = document.getElementById("victoryChecklist");
  const victoryRewardText = document.getElementById("victoryRewardText");
  const vStar1 = document.getElementById("vStar1");
  const vStar2 = document.getElementById("vStar2");
  const vStar3 = document.getElementById("vStar3");
  const nextLevelBtn = document.getElementById("nextLevelBtn");
  const replayLevelBtn = document.getElementById("replayLevelBtn");
  const victoryMapBtn = document.getElementById("victoryMapBtn");

  const trophiesOverlay = document.getElementById("trophiesOverlay");
  const trophiesListEl = document.getElementById("trophiesList");
  const trophyUnlockedCountEl = document.getElementById("trophyUnlockedCount");
  const openTrophiesBtn = document.getElementById("openTrophiesBtn");
  const closeTrophiesBtn = document.getElementById("closeTrophiesBtn");

  const dailyTrialBtn = document.getElementById("dailyTrialBtn");
  const dailyTrialLabel = document.getElementById("dailyTrialLabel");
  const dailyCountdown = document.getElementById("dailyCountdown");
  const menuChestBtn = document.getElementById("menuChestBtn");
  const menuChestText = document.getElementById("menuChestText");
  const hangarAlertDot = document.getElementById("hangarAlertDot");
  const overHangarDot = document.getElementById("overHangarDot");
  const openRanksBtn = document.getElementById("openRanksBtn");

  const chestOverlay = document.getElementById("chestOverlay");
  const chestEyebrow = document.getElementById("chestEyebrow");
  const chestTitle = document.getElementById("chestTitle");
  const chestBoxBtn = document.getElementById("chestBoxBtn");
  const chestEmoji = document.getElementById("chestEmoji");
  const chestTapHint = document.getElementById("chestTapHint");
  const chestRarityTag = document.getElementById("chestRarityTag");
  const chestRewardDesc = document.getElementById("chestRewardDesc");
  const closeChestBtn = document.getElementById("closeChestBtn");

  const leaderboardOverlay = document.getElementById("leaderboardOverlay");
  const ranksModeLabel = document.getElementById("ranksModeLabel");
  const passTierChip = document.getElementById("passTierChip");
  const tabRanksBtn = document.getElementById("tabRanksBtn");
  const tabPassBtn = document.getElementById("tabPassBtn");
  const ranksListEl = document.getElementById("ranksList");
  const passListEl = document.getElementById("passList");
  const closeRanksBtn = document.getElementById("closeRanksBtn");

  const rivalNudgeEl = document.getElementById("rivalNudge");
  const failTipEl = document.getElementById("failTip");
  const overChestLabel = document.getElementById("overChestLabel");
  const overUpgradeHint = document.getElementById("overUpgradeHint");
  const openChestBtn = document.getElementById("openChestBtn");

  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const reviveBtn = document.getElementById("reviveBtn");
  const changeModeBtn = document.getElementById("changeModeBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const resumeBtn = document.getElementById("resumeBtn");
  const pauseRestartBtn = document.getElementById("pauseRestartBtn");
  const pauseMenuBtn = document.getElementById("pauseMenuBtn");
  const openHangarBtn = document.getElementById("openHangarBtn");
  const gameOverHangarBtn = document.getElementById("gameOverHangarBtn");
  const closeHangarBtn = document.getElementById("closeHangarBtn");
  const tabUpgradesBtn = document.getElementById("tabUpgradesBtn");
  const tabSkinsBtn = document.getElementById("tabSkinsBtn");
  const tabCoreSkinsBtn = document.getElementById("tabCoreSkinsBtn");
  const musicBtn = document.getElementById("musicBtn");
  const hapticBtn = document.getElementById("hapticBtn");
  const motionBtn = document.getElementById("motionBtn");
  const soundBtn = document.getElementById("soundBtn");

  const DUST_KEY = "orbit_dodge_stardust_v2";
  const SKINS_KEY = "orbit_dodge_skins_v2";
  const EQUIPPED_SKIN_KEY = "orbit_dodge_equipped_skin_v2";
  const CORE_SKINS_KEY = "orbit_dodge_core_skins_v2";
  const EQUIPPED_CORE_SKIN_KEY = "orbit_dodge_equipped_core_skin_v2";
  const UPGRADES_KEY = "orbit_dodge_upgrades_v2";
  const XP_KEY = "orbit_dodge_xp_v1";
  const STREAK_KEY = "orbit_dodge_streak_v1";
  const MISSIONS_KEY = "orbit_dodge_missions_v1";
  const HAPTIC_KEY = "orbit_dodge_haptic_v1";
  const MOTION_KEY = "orbit_dodge_reduced_motion_v1";
  const SOUND_KEY = "orbit_dodge_sound_v1";
  const MUSIC_KEY = "orbit_dodge_music_v1";
  const CAMPAIGN_KEY = "orbit_dodge_campaign_v1";
  const TROPHIES_KEY = "orbit_dodge_trophies_v1";
  const CHEST_KEY = "orbit_dodge_chest_v1";
  const PASS_KEY = "orbit_dodge_pass_v1";
  const TUTORIAL_KEY = "orbit_dodge_tutorial_done_v1";
  const FIRST_RUN_KEY = "orbit_dodge_first_run_v1";
  const TWO_PI = Math.PI * 2;
  const REVIVE_COST = 15;

  // --- 6 Distinct Game Modes (Crisp One-Line Goal + Clear How-It-Plays Cue) ---
  const MODES = {
    campaign: {
      id: "campaign",
      name: "CAMPAIGN",
      cta: "SELECT SECTOR",
      desc: "Clear 50 escalating stages per mode and earn 3 stars on each.",
      cue: "HOW IT PLAYS: Collect orbs (and rare 5× Super Orbs) to charge the meter & obliterate the core!",
      bestKey: "orbit_dodge_best_campaign_v1",
    },
    classic: {
      id: "classic",
      name: "CLASSIC",
      cta: "PLAY CLASSIC",
      desc: "Survive as long as you can as the arena speeds up and evolves.",
      cue: "HOW IT PLAYS: Swap between the 2 rings to dodge hazards and collect gold orbs.",
      bestKey: "orbit_dodge_best_v1",
    },
    rail: {
      id: "rail",
      name: "HYPER RAIL",
      cta: "▶ FREE RUN",
      desc: "Dash along twin straight rails as hazards launch from the core — survive smooth 90° gravity shifts!",
      cue: "HOW IT PLAYS: Tap or Space to jump between the 2 rails — dodge bars & grab gold orbs.",
      bestKey: "orbit_dodge_best_rail_v1",
    },
    drift: {
      id: "drift",
      name: "SINGULARITY DRIFT",
      cta: "▶ FREE RUN",
      desc: "Pilot the Liquid-Chrome Singularity Beetle as the Obsidian Maglev Viaduct morphs seamlessly between 3rd-person Orbit and rotating Hyper Rail!",
      cue: "HOW IT PLAYS: Zero-pause morphs between curved Orbit & Hyper Rail — swap lanes to survive.",
      bestKey: "orbit_dodge_best_drift_v1",
    },
    titan: {
      id: "titan",
      name: "TITAN SLAYER",
      cta: "HUNT TITANS",
      desc: "Defeat giant center bosses by charging and firing your railgun.",
      cue: "HOW IT PLAYS: Dodge until 100% charged, then swap to the Inner Ring's cyan target zone to fire.",
      bestKey: "orbit_dodge_best_titan_v1",
    },
    chroma: {
      id: "chroma",
      name: "CHROMA SHATTER",
      cta: "PLAY CHROMA",
      desc: "Match each incoming wall's randomized ring color & shape to smash through it.",
      cue: "HOW IT PLAYS: Colors randomize every run & shift! Inner = ◆ solid, Outer = ▲ dashed.",
      bestKey: "orbit_dodge_best_chroma_v1",
    },
    dual: {
      id: "dual",
      name: "DUAL-CORE",
      cta: "PLAY DUAL-CORE",
      desc: "Pilot two linked orbs on opposite sides and keep both alive.",
      cue: "HOW IT PLAYS: One tap or Space swaps both orbs between rings at the same time.",
      bestKey: "orbit_dodge_best_dual_v1",
    },
    hunter: {
      id: "hunter",
      name: "ORBIT HUNTER",
      cta: "PLAY HUNTER",
      desc: "Ram rogue drones across escalating waves before your fuel runs out.",
      cue: "HOW IT PLAYS: Swap rings to line up and slam drones for fuel — watch out for red mines.",
      bestKey: "orbit_dodge_best_hunter_v1",
    },
  };

  // --- 50 Escalating Campaign Levels (Milestone Boss every 5th level across 10 Cosmic Biomes) ---
  const CAMPAIGN_STAGE_NAMES = [
    "FIRST LIGHT", "DRIFT CORRIDOR", "ION SURGE", "SOLAR CORONA", "TITAN MK.I",
    "WARP VELOCITY", "GRAVITY RIFT", "PRISM PHANTOM", "ECLIPSE BURN", "SOLAR LEVIATHAN",
    "CYBER TUNNEL", "HYPER MATRIX", "VOID VORTEX", "EVENT HORIZON", "OMEGA SINGULARITY",
    "NEBULA DRIFT", "PULSE CANYON", "CRYSTAL BELT", "PLASMA WAKE", "ASTRAL TITAN",
    "DARK CORRIDOR", "QUASAR ARC", "STELLAR RIFT", "NOVA CREST", "VOID REAPER",
    "AURORA VEIL", "TACHYON RUN", "SHARD RING", "CORONA FLARE", "HYPERION CORE",
    "ZERO HORIZON", "FLUX VECTOR", "PHOTON WELL", "ECLIPSE GATE", "NEBULA EMPEROR",
    "AETHER SPIRAL", "VECTOR STORM", "PRISM NEXUS", "GRAVITY WELL", "QUANTUM SOVEREIGN",
    "CYBER APEX", "VOID PULSE", "STARLIGHT EDGE", "CHRONO RIFT", "CHRONO COLOSSUS",
    "OBSIDIAN RING", "SUPERNOVA ARC", "ASTRAL ZENITH", "SINGULARITY EDGE", "ETERNAL SINGULARITY",
  ];
  const CAMPAIGN_BIOME_SEQ = [0, 6, 1, 3, 8, 2, 9, 7, 3, 8, 4, 6, 9, 5, 5];
  const CAMPAIGN_LEVELS = CAMPAIGN_STAGE_NAMES.map((name, idx) => {
    const id = idx + 1;
    const isBoss = id % 5 === 0;
    const tier = Math.floor((id - 1) / 5);
    const biome = CAMPAIGN_BIOME_SEQ[idx % CAMPAIGN_BIOME_SEQ.length];
    const sectorIdx = isBoss ? (tier % 2 === 0 ? 4 : 7) : Math.min(7, Math.floor((id - 1) / 6));
    const orbGoal = Math.round(8 + id * 1.55);
    const bossHp = 90 + tier * 36;
    const speed = isBoss
      ? Number(Math.min(3.45, 1.95 + tier * 0.145).toFixed(2))
      : Number(Math.min(3.65, 1.62 + (id - 1) * 0.038).toFixed(2));
    const spawnRate = isBoss
      ? Number(Math.max(0.54, 1.16 - tier * 0.052).toFixed(2))
      : Number(Math.max(0.48, 1.34 - (id - 1) * 0.016).toFixed(2));
    const star3Target = isBoss
      ? Math.max(38, 45 + tier * 5)
      : id % 2 === 1
      ? Math.min(12, 2 + Math.floor(id / 5))
      : Math.max(24, 34 + Math.floor(id * 0.7));
    const star3Type = isBoss ? "bossTime" : id % 2 === 1 ? "closeCalls" : "clearTime";
    const star3Text = isBoss
      ? `Beat in under ${star3Target}s`
      : star3Type === "closeCalls"
      ? `${star3Target} Close Calls`
      : `Clear in under ${star3Target}s`;
    const dustReward = (isBoss ? 120 : 45) + id * (isBoss ? 22 : 10);
    return {
      id,
      name,
      biome,
      sectorIdx,
      orbGoal,
      speed,
      spawnRate,
      features: {
        flares: id >= 5,
        warpGates: !isBoss && id >= 2,
        pulseWaves: id >= 10,
        phantom: id >= 15,
      },
      isBoss,
      isMilestone: isBoss,
      bossName: isBoss ? name : undefined,
      bossHp: isBoss ? bossHp : undefined,
      star3Text,
      star3Type,
      star3Target,
      dustReward,
    };
  });

  // --- 12 Permanent Achievement Trophies ---
  const TROPHIES = [
    { id: "first_clear", icon: "🌟", name: "First Light", desc: "Clear Campaign Level 1", reward: 25 },
    { id: "flawless", icon: "💎", name: "Untouchable", desc: "Earn 3 Stars on any Campaign Level", reward: 35 },
    { id: "star_15", icon: "🌠", name: "Star Seeker", desc: "Earn 15 total Campaign Stars", reward: 50 },
    { id: "campaign_done", icon: "👑", name: "Singularity Conqueror", desc: "Defeat Level 50: Eternal Singularity", reward: 500 },
    { id: "star_45", icon: "🏆", name: "Galactic Legend", desc: "Earn 150 total Campaign Stars", reward: 800 },
    { id: "titan_slayer", icon: "☠️", name: "Titan Slayer", desc: "Defeat a Titan Boss", reward: 40 },
    { id: "titan_3", icon: "⚔️", name: "Godslayer", desc: "Defeat 3 Titans in one Titan Slayer run", reward: 75 },
    { id: "chroma_20", icon: "◈", name: "Chroma Master", desc: "Shatter 20 walls in one Chroma run", reward: 50 },
    { id: "close_call_5", icon: "⚡", name: "Razor's Edge", desc: "Land 5 Close Calls in a single run", reward: 40 },
    { id: "combo_15", icon: "🔥", name: "Flow State", desc: "Reach a 15x Combo in any mode", reward: 45 },
    { id: "overdrive_2", icon: "☀️", name: "Supernova", desc: "Trigger Overdrive twice in one run", reward: 45 },
    { id: "score_250", icon: "🚀", name: "Orbit Ace", desc: "Reach Score 250+ in any Endless mode", reward: 60 },
  ];

  let currentMode = "campaign";
  let activeCampaignLevelIndex = 0;

  const TITAN_NAMES = ["TITAN MK.I", "SOLAR LEVIATHAN", "VOID EMPEROR", "OMEGA SINGULARITY", "APEX ETERNITY"];

  function safeStorageGet(key, fallback = null) {
    try {
      const val = localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function safeReadNumber(key, fallback = 0) {
    const raw = safeStorageGet(key, null);
    if (raw === null || raw === "") return fallback;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  }

  function getLocalDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getModeBest(modeId = currentMode) {
    if (modeId === "campaign") return getTotalCampaignStars();
    return safeReadNumber(MODES[modeId].bestKey, 0);
  }

  function setModeBest(val, modeId = currentMode) {
    if (modeId === "campaign") return;
    const safeVal = Number.isFinite(val) && val >= 0 ? Math.floor(val) : 0;
    safeStorageSet(MODES[modeId].bestKey, String(safeVal));
  }

  // --- 8 Evolving Sectors ---
  const SECTORS = [
    {
      num: 1,
      name: "NEON GENESIS",
      minScore: 0,
      unlockNote: "ORBIT BLADES & CHAINS",
      bgTop: "#070b14",
      bgMid: "#12203b",
      accent: "#38bdf8",
      accentStrong: "#0ea5e9",
      accentRgb: "56, 189, 248",
      playerCore: "#e0f2fe",
      hazard: "#fb7185",
      hazardGlow: "#f43f5e",
      hazardCore: "#ffe4e6",
      coreBg: "#0e1d38",
      rootMidi: 48,
      bpm: 118,
      features: { flares: false, warpGates: false, pulseWaves: false, echo: false, phantom: false },
    },
    {
      num: 2,
      name: "SOLAR RIFT",
      minScore: 35,
      unlockNote: "SOLAR FLARES & WARP GATES!",
      bgTop: "#140905",
      bgMid: "#36180c",
      accent: "#fb923c",
      accentStrong: "#ea580c",
      accentRgb: "251, 146, 60",
      playerCore: "#ffedd5",
      hazard: "#f43f5e",
      hazardGlow: "#e11d48",
      hazardCore: "#ffe4e6",
      coreBg: "#2a120a",
      rootMidi: 50,
      bpm: 122,
      features: { flares: true, warpGates: true, pulseWaves: false, echo: false, phantom: false },
    },
    {
      num: 3,
      name: "GRAVITY WELL",
      minScore: 80,
      unlockNote: "JUMP EXPANDING PULSE WAVES!",
      bgTop: "#09071a",
      bgMid: "#1e1247",
      accent: "#818cf8",
      accentStrong: "#4f46e5",
      accentRgb: "129, 140, 248",
      playerCore: "#e0e7ff",
      hazard: "#f43f5e",
      hazardGlow: "#e11d48",
      hazardCore: "#ffe4e6",
      coreBg: "#150d33",
      rootMidi: 53,
      bpm: 126,
      features: { flares: true, warpGates: true, pulseWaves: true, echo: false, phantom: false },
    },
    {
      num: 4,
      name: "PRISM MIRROR",
      minScore: 135,
      unlockNote: "MIRROR ECHO & PHANTOM BLADES!",
      bgTop: "#13071c",
      bgMid: "#30114a",
      accent: "#e879f9",
      accentStrong: "#c026d3",
      accentRgb: "232, 121, 249",
      playerCore: "#fae8ff",
      hazard: "#ff2e93",
      hazardGlow: "#db2777",
      hazardCore: "#fce7f3",
      coreBg: "#240c38",
      rootMidi: 55,
      bpm: 130,
      features: { flares: true, warpGates: true, pulseWaves: true, echo: true, phantom: true },
    },
    {
      num: 5,
      name: "SINGULARITY",
      minScore: 200,
      unlockNote: "BOSS SURGE AWAKENS!",
      bgTop: "#17050c",
      bgMid: "#3b0a1f",
      accent: "#fb7185",
      accentStrong: "#e11d48",
      accentRgb: "251, 113, 133",
      playerCore: "#ffe4e6",
      hazard: "#f59e0b",
      hazardGlow: "#d97706",
      hazardCore: "#fef3c7",
      coreBg: "#2b0716",
      rootMidi: 52,
      bpm: 134,
      features: { flares: true, warpGates: true, pulseWaves: true, echo: true, phantom: true },
    },
    {
      num: 6,
      name: "EMERALD MATRIX",
      minScore: 280,
      unlockNote: "HYPER-GRID VELOCITY!",
      bgTop: "#04120d",
      bgMid: "#0d3325",
      accent: "#34d399",
      accentStrong: "#059669",
      accentRgb: "52, 211, 153",
      playerCore: "#d1fae5",
      hazard: "#fb7185",
      hazardGlow: "#f43f5e",
      hazardCore: "#ffe4e6",
      coreBg: "#08241a",
      rootMidi: 57,
      bpm: 138,
      features: { flares: true, warpGates: true, pulseWaves: true, echo: true, phantom: true },
    },
    {
      num: 7,
      name: "EVENT HORIZON",
      minScore: 370,
      unlockNote: "ACCRETION STORM!",
      bgTop: "#140d03",
      bgMid: "#382406",
      accent: "#fde047",
      accentStrong: "#eab308",
      accentRgb: "253, 224, 71",
      playerCore: "#fefce8",
      hazard: "#f43f5e",
      hazardGlow: "#e11d48",
      hazardCore: "#ffe4e6",
      coreBg: "#291a04",
      rootMidi: 55,
      bpm: 142,
      features: { flares: true, warpGates: true, pulseWaves: true, echo: true, phantom: true },
    },
    {
      num: 8,
      name: "INFINITY CORE",
      minScore: 480,
      unlockNote: "ENDLESS HYPERSPACE!",
      bgTop: "#050714",
      bgMid: "#1d143d",
      accent: "#22d3ee",
      accentStrong: "#06b6d4",
      accentRgb: "34, 211, 238",
      playerCore: "#cffafe",
      hazard: "#ff2e93",
      hazardGlow: "#db2777",
      hazardCore: "#fce7f3",
      coreBg: "#120c29",
      rootMidi: 60,
      bpm: 146,
      features: { flares: true, warpGates: true, pulseWaves: true, echo: true, phantom: true },
    },
  ];

  // --- Permanent Upgrades (Prestige Long-Term Hangar Economy) ---
  const UPGRADE_DEFS = [
    {
      id: "fever",
      name: "Overdrive Core",
      desc: "+14% faster Overdrive charge per level",
      baseCost: 2500,
      stepCost: 4000,
      max: 5,
    },
    {
      id: "duration",
      name: "Chrono Cell",
      desc: "+0.9s longer Slow-Mo, Magnet, Echo & Overdrive",
      baseCost: 3500,
      stepCost: 5500,
      max: 5,
    },
    {
      id: "greed",
      name: "Stardust Greed",
      desc: "+20% chance for bonus 2x Stardust drops",
      baseCost: 5000,
      stepCost: 7500,
      max: 5,
    },
    {
      id: "shield",
      name: "Aegis Protocol",
      desc: "Lv1: Start with Shield · Lv2+: Auto-regen Shield",
      baseCost: 7500,
      stepCost: 10000,
      max: 5,
    },
  ];

  const RANK_TITLES = [
    "CADET",
    "DRIFTER",
    "ORBITER",
    "VANGUARD",
    "ACE",
    "PHANTOM",
    "NOVA KNIGHT",
    "STARLORD",
    "SUPERNOVA",
    "ORBIT GOD",
  ];

  function xpForLevel(lvl) {
    return 80 + (lvl - 1) * 55;
  }

  function getRankInfo(totalXp) {
    let lvl = 1;
    let rem = totalXp;
    while (rem >= xpForLevel(lvl)) {
      rem -= xpForLevel(lvl);
      lvl += 1;
    }
    const needed = xpForLevel(lvl);
    const title = RANK_TITLES[Math.min(lvl - 1, RANK_TITLES.length - 1)];
    return { lvl, title, rem, needed, pct: Math.min(100, Math.round((rem / needed) * 100)) };
  }

  const SKINS = [
    { id: "default", name: "Pulse", cost: 0, icon: "●", color: "#38bdf8" },
    { id: "comet", name: "Comet", cost: 8000, icon: "◆", color: "#fb923c" },
    { id: "ring", name: "Halo", cost: 18000, icon: "◎", color: "#2dd4bf" },
    { id: "star", name: "Nova", cost: 35000, icon: "✦", color: "#fde047" },
    { id: "prism", name: "Prism", cost: 65000, icon: "◈", color: "#e879f9" },
    { id: "hex", name: "Cyber Hex", cost: 120000, icon: "⬡", color: "#4ade80" },
  ];

  const CORE_SKINS = [
    {
      id: "reactor",
      name: "Arc Reactor",
      cost: 0,
      color: "#38bdf8",
      svg: '<svg class="core-skin-svg" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="13" fill="#082f49" stroke="#38bdf8" stroke-width="2"/><circle cx="18" cy="18" r="8" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="18" cy="18" r="3.8" fill="#e0f2fe"/><path d="M18 5V10M18 26V31M5 18H10M26 18H31" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/></svg>',
    },
    {
      id: "solar",
      name: "Solar Star",
      cost: 12000,
      color: "#fb923c",
      svg: '<svg class="core-skin-svg" viewBox="0 0 36 36" fill="none"><path d="M18 3L21 10L29 7L26 15L33 18L26 21L29 29L21 26L18 33L15 26L7 29L10 21L3 18L10 15L7 7L15 10Z" fill="#ea580c" fill-opacity="0.35" stroke="#fb923c" stroke-width="1.5" stroke-linejoin="round"/><circle cx="18" cy="18" r="8" fill="#fb923c"/><circle cx="18" cy="18" r="4.2" fill="#fef08a"/></svg>',
    },
    {
      id: "blackhole",
      name: "Event Horizon",
      cost: 28000,
      color: "#a855f7",
      svg: '<svg class="core-skin-svg" viewBox="0 0 36 36" fill="none"><ellipse cx="18" cy="18" rx="15" ry="6.5" transform="rotate(-22 18 18)" stroke="#fde047" stroke-width="1.8"/><circle cx="18" cy="18" r="8.5" fill="#05030a" stroke="#c084fc" stroke-width="2"/><circle cx="18" cy="18" r="6.2" fill="#000000"/></svg>',
    },
    {
      id: "cyber",
      name: "Cyber Eye",
      cost: 55000,
      color: "#4ade80",
      svg: '<svg class="core-skin-svg" viewBox="0 0 36 36" fill="none"><polygon points="18,4 30,11 30,25 18,32 6,25 6,11" fill="#052e16" stroke="#4ade80" stroke-width="1.8"/><circle cx="18" cy="18" r="6.8" stroke="#22d3ee" stroke-width="1.6" stroke-dasharray="4 2.5"/><circle cx="18" cy="18" r="3.2" fill="#4ade80"/><circle cx="19.2" cy="16.8" r="1.2" fill="#ffffff"/></svg>',
    },
    {
      id: "prism",
      name: "Prism Crystal",
      cost: 95000,
      color: "#e879f9",
      svg: '<svg class="core-skin-svg" viewBox="0 0 36 36" fill="none"><polygon points="18,3 31,18 18,33 5,18" fill="#c026d3" fill-opacity="0.28" stroke="#e879f9" stroke-width="1.8"/><polygon points="18,8 25,18 18,28 11,18" fill="#22d3ee" fill-opacity="0.38" stroke="#67e8f9" stroke-width="1.4"/><circle cx="18" cy="18" r="2.8" fill="#ffffff"/></svg>',
    },
    {
      id: "omega",
      name: "Omega Nova",
      cost: 175000,
      color: "#f43f5e",
      svg: '<svg class="core-skin-svg" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="13.5" stroke="#f43f5e" stroke-width="1.7" stroke-dasharray="6 3"/><path d="M18 5L21.5 14.5L31 18L21.5 21.5L18 31L14.5 21.5L5 18L14.5 14.5Z" fill="#f43f5e" fill-opacity="0.4" stroke="#fde047" stroke-width="1.5"/><circle cx="18" cy="18" r="4" fill="#fef08a"/></svg>',
    },
  ];

  const MISSION_POOL = [
    { type: "orbs", text: "Collect 12 Gold Orbs", target: 12, reward: 20 },
    { type: "titan_hit", text: "Fire 4 Railgun Beams at Titans", target: 4, reward: 30 },
    { type: "chroma_shatter", text: "Shatter 12 Walls in Chroma", target: 12, reward: 25 },
    { type: "hunter_kill", text: "Smash 6 Drones in Hunter", target: 6, reward: 25 },
    { type: "near_miss", text: "Pull off 5 Close Calls", target: 5, reward: 25 },
    { type: "overdrive", text: "Trigger Overdrive 2 times", target: 2, reward: 30 },
    { type: "score_run", text: "Reach Score 75 in any mode", target: 75, reward: 35 },
  ];

  const POWERUP_META = {
    shield: { label: "SHIELD", color: "#2dd4bf", symbol: "S" },
    slowmo: { label: "SLOW-MO", color: "#a78bfa", symbol: "T", duration: 5.2 },
    magnet: { label: "MAGNET", color: "#4ade80", symbol: "M", duration: 6.0 },
    echo: { label: "MIRROR ECHO", color: "#e879f9", symbol: "◈", duration: 9.0 },
  };

  // --- Persistent Progression ---
  let stardust = safeReadNumber(DUST_KEY, 0);
  let pilotXp = safeReadNumber(XP_KEY, 0);
  let progressionDirty = false;
  let progressionFlushTimer = 0;

  let upgrades = (() => {
    try {
      const u = JSON.parse(safeStorageGet(UPGRADES_KEY, "{}") || "{}");
      const sanitize = (v) => {
        const n = Number(v || 0);
        return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
      };
      return {
        fever: sanitize(u.fever),
        duration: sanitize(u.duration),
        greed: sanitize(u.greed),
        shield: sanitize(u.shield),
      };
    } catch (_) {
      return { fever: 0, duration: 0, greed: 0, shield: 0 };
    }
  })();

  let unlockedSkins = (() => {
    try {
      const parsed = JSON.parse(safeStorageGet(SKINS_KEY, '["default"]') || '["default"]');
      return Array.isArray(parsed) && parsed.length ? parsed : ["default"];
    } catch (_) {
      return ["default"];
    }
  })();
  let equippedSkin = safeStorageGet(EQUIPPED_SKIN_KEY, "default") || "default";
  if (!unlockedSkins.includes(equippedSkin)) equippedSkin = "default";
  let cachedSkinObj = SKINS.find((s) => s.id === equippedSkin) || null;

  let unlockedCoreSkins = (() => {
    try {
      const parsed = JSON.parse(safeStorageGet(CORE_SKINS_KEY, '["reactor"]') || '["reactor"]');
      return Array.isArray(parsed) && parsed.length ? parsed : ["reactor"];
    } catch (_) {
      return ["reactor"];
    }
  })();
  let equippedCoreSkin = safeStorageGet(EQUIPPED_CORE_SKIN_KEY, "reactor") || "reactor";
  if (!unlockedCoreSkins.includes(equippedCoreSkin)) equippedCoreSkin = "reactor";
  let cachedCoreSkinObj = CORE_SKINS.find((s) => s.id === equippedCoreSkin) || CORE_SKINS[0];

  function isValidMission(m) {
    return (
      m &&
      typeof m === "object" &&
      typeof m.type === "string" &&
      typeof m.text === "string" &&
      Number.isFinite(Number(m.target)) &&
      Number(m.target) > 0 &&
      Number.isFinite(Number(m.progress)) &&
      Number(m.progress) >= 0 &&
      Number.isFinite(Number(m.reward)) &&
      Number(m.reward) >= 0
    );
  }

  let activeMissions = (() => {
    try {
      const saved = JSON.parse(safeStorageGet(MISSIONS_KEY, "null") || "null");
      if (Array.isArray(saved) && saved.length === 2 && isValidMission(saved[0]) && isValidMission(saved[1])) {
        return saved.map((m) => ({
          ...m,
          target: Number(m.target),
          progress: Number(m.progress),
          reward: Number(m.reward),
        }));
      }
    } catch (_) {}
    return [createMission([]), createMission([])];
  })();
  if (activeMissions[0].type === activeMissions[1].type) {
    activeMissions[1] = createMission([activeMissions[0].type]);
  }
  saveMissions();

  let dailyStreak = 1;
  function checkDailyStreak() {
    const today = getLocalDateKey();
    let data = { lastDate: "", count: 0 };
    try {
      data = JSON.parse(safeStorageGet(STREAK_KEY, "{}") || "{}");
    } catch (_) {}

    if (data.lastDate === today) {
      dailyStreak = Math.max(1, Number.isFinite(Number(data.count)) ? Number(data.count) : 1);
    } else {
      const yDate = new Date();
      yDate.setDate(yDate.getDate() - 1);
      const yesterday = getLocalDateKey(yDate);
      const prevCount = Number.isFinite(Number(data.count)) && Number(data.count) >= 0 ? Number(data.count) : 0;
      dailyStreak = data.lastDate === yesterday ? prevCount + 1 : 1;
      const bonus = Math.min(50, 10 + dailyStreak * 5);
      stardust += bonus;
      safeStorageSet(STREAK_KEY, JSON.stringify({ lastDate: today, count: dailyStreak }));
      saveProgression();
      setTimeout(() => {
        showToast(`🔥 DAY ${dailyStreak} STREAK!`, `DAILY BONUS +${bonus} ✦`);
      }, 450);
    }
    streakBadge.textContent = `🔥 DAY ${dailyStreak}`;
  }

  function createMission(excludeTypes) {
    const candidates = MISSION_POOL.filter((m) => !excludeTypes.includes(m.type));
    const pick = candidates[Math.floor(Math.random() * candidates.length)] || MISSION_POOL[0];
    return { ...pick, progress: 0 };
  }

  function saveProgression() {
    progressionDirty = false;
    progressionFlushTimer = 0;
    safeStorageSet(DUST_KEY, String(stardust));
    safeStorageSet(XP_KEY, String(pilotXp));
    safeStorageSet(SKINS_KEY, JSON.stringify(unlockedSkins));
    safeStorageSet(EQUIPPED_SKIN_KEY, equippedSkin);
    safeStorageSet(CORE_SKINS_KEY, JSON.stringify(unlockedCoreSkins));
    safeStorageSet(EQUIPPED_CORE_SKIN_KEY, equippedCoreSkin);
    safeStorageSet(UPGRADES_KEY, JSON.stringify(upgrades));
    cachedSkinObj = SKINS.find((s) => s.id === equippedSkin) || null;
    cachedCoreSkinObj = CORE_SKINS.find((s) => s.id === equippedCoreSkin) || CORE_SKINS[0];
  }

  function flushProgressionIfDirty() {
    if (progressionDirty) saveProgression();
  }

  function saveMissions() {
    safeStorageSet(MISSIONS_KEY, JSON.stringify(activeMissions));
  }

  function advanceMission(type, amount, isAbsoluteMax = false) {
    let changed = false;
    let dustChanged = false;
    for (let i = 0; i < activeMissions.length; i++) {
      const m = activeMissions[i];
      if (m.type !== type) continue;
      const nextProgress = isAbsoluteMax ? Math.max(m.progress, amount) : m.progress + amount;
      if (nextProgress === m.progress) continue;
      m.progress = nextProgress;
      changed = true;

      if (m.progress >= m.target) {
        stardust += m.reward;
        runDustEarned += m.reward;
        dustChanged = true;
        saveProgression();
        showToast("MISSION COMPLETE!", `${m.text} (+${m.reward} ✦)`);
        playMilestoneSound();
        vibrate([20, 30, 20, 30, 45]);

        const otherTypes = activeMissions.filter((_, idx) => idx !== i).map((x) => x.type);
        activeMissions[i] = createMission([...otherTypes, m.type]);
      }
    }
    if (changed) {
      saveMissions();
      if (dustChanged || state !== "PLAYING") updateDustDisplays();
    }
  }

  function renderMissions(container) {
    container.innerHTML = activeMissions
      .map((m) => {
        const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
        return `
          <div class="mission-row">
            <div class="mission-top">
              <span>${m.text} (${Math.min(m.progress, m.target)}/${m.target})</span>
              <span class="mission-reward">+${m.reward} ✦</span>
            </div>
            <div class="mission-track">
              <div class="mission-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // --- Campaign (2 Selectors: Game Mode + Level 1–50 per Mode) & Trophy Persistence ---
  const CAMPAIGN_MODES = ["classic", "rail", "titan", "chroma", "dual", "hunter"];
  let campaignPlayMode = "classic";

  function getActivePlayMode() {
    return currentMode === "campaign" ? campaignPlayMode : currentMode;
  }

  let campaignData = (() => {
    const emptyModes = {};
    for (const m of CAMPAIGN_MODES) emptyModes[m] = { unlocked: 1, stars: {} };
    try {
      const parsed = JSON.parse(safeStorageGet(CAMPAIGN_KEY, "null") || "null");
      if (parsed && parsed.modes) {
        for (const m of CAMPAIGN_MODES) {
          if (!parsed.modes[m]) parsed.modes[m] = { unlocked: 1, stars: {} };
        }
        return parsed;
      }
      if (parsed && typeof parsed.unlocked === "number" && parsed.stars) {
        emptyModes.classic = { unlocked: parsed.unlocked, stars: parsed.stars };
        return { modes: emptyModes };
      }
    } catch (_) {}
    return { modes: emptyModes };
  })();

  function getCampaignModeData(modeId = campaignPlayMode) {
    if (!campaignData.modes[modeId]) {
      campaignData.modes[modeId] = { unlocked: 1, stars: {} };
    }
    return campaignData.modes[modeId];
  }

  function getCampaignLevelConfig(modeId, lvl) {
    const n = lvl.id;
    const isMilestone = n % 5 === 0;
    if (modeId === "titan") {
      const hp = 85 + n * 15 + (isMilestone ? 35 : 0);
      return {
        goalType: "boss",
        isMilestone,
        bossHp: hp,
        bossName: `${TITAN_NAMES[(n - 1) % TITAN_NAMES.length]} L${n}`,
        speed: Math.min(3.5, 1.76 + (n - 1) * 0.034),
        spawnRate: Math.max(0.54, 1.30 - (n - 1) * 0.015),
        subtitle: `${isMilestone ? "★ MILESTONE " : ""}TITAN L${n} · ${hp} HP`,
        targetLabel: "BOSS HP",
        target: hp,
      };
    }
    if (modeId === "chroma") {
      const targetWalls = 7 + Math.round(n * 1.55) + (isMilestone ? 4 : 0);
      return {
        goalType: "chroma",
        isMilestone,
        target: targetWalls,
        speed: Math.min(3.6, 1.78 + (n - 1) * 0.036),
        spawnRate: Math.max(0.52, 1.38 - (n - 1) * 0.016),
        subtitle: `${isMilestone ? "★ MILESTONE " : ""}CHROMA L${n} · Shatter ${targetWalls}`,
        targetLabel: "WALLS",
      };
    }
    if (modeId === "dual") {
      const orbTarget = Math.round(8 + n * 1.45) + (isMilestone ? 5 : 0);
      return {
        goalType: "orbs",
        isMilestone,
        target: orbTarget,
        speed: Math.min(3.4, 1.54 + (n - 1) * 0.034),
        spawnRate: Math.max(0.58, 1.42 - (n - 1) * 0.015),
        subtitle: `${isMilestone ? "★ MILESTONE " : ""}DUAL L${n} · Collect ${orbTarget} Orbs`,
        targetLabel: "ORBS",
      };
    }
    if (modeId === "hunter") {
      const targetKills = 4 + Math.round(n * 1.05) + (isMilestone ? 3 : 0);
      return {
        goalType: "hunter",
        isMilestone,
        target: targetKills,
        speed: Math.min(3.65, 2.08 + (n - 1) * 0.032),
        spawnRate: Math.max(0.54, 1.22 - (n - 1) * 0.013),
        subtitle: `${isMilestone ? "★ MILESTONE " : ""}HUNTER L${n} · ${targetKills} Drones`,
        targetLabel: "DRONES",
      };
    }
    if (modeId === "rail") {
      const orbTarget = Math.round(9 + n * 1.5) + (isMilestone ? 4 : 0);
      return {
        goalType: "orbs",
        isMilestone,
        target: orbTarget,
        speed: Math.min(540, 265 + (n - 1) * 5.2),
        spawnRate: Math.max(0.46, 1.18 - (n - 1) * 0.013),
        subtitle: `${isMilestone ? "★ MILESTONE " : ""}RAIL L${n} · Collect ${orbTarget} Orbs`,
        targetLabel: "ORBS",
      };
    }
    // Classic Campaign (Orbs fill the meter; every 5th level is a Milestone Boss)
    return {
      goalType: lvl.isBoss ? "boss" : "orbs",
      isMilestone,
      bossHp: lvl.bossHp || 100,
      bossName: lvl.bossName || "TITAN MK.I",
      target: lvl.isBoss ? (lvl.bossHp || 100) : lvl.orbGoal,
      speed: lvl.speed,
      spawnRate: lvl.spawnRate,
      subtitle: lvl.isBoss ? `★ MILESTONE BOSS · ${lvl.bossName}` : `CLASSIC L${n} · Collect ${lvl.orbGoal} Orbs`,
      targetLabel: lvl.isBoss ? "BOSS HP" : "ORBS",
    };
  }

  let unlockedTrophies = (() => {
    try {
      const parsed = JSON.parse(safeStorageGet(TROPHIES_KEY, "[]") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  })();

  function saveCampaign() {
    safeStorageSet(CAMPAIGN_KEY, JSON.stringify(campaignData));
  }

  function saveTrophies() {
    safeStorageSet(TROPHIES_KEY, JSON.stringify(unlockedTrophies));
  }

  function getTotalCampaignStars(modeId = null) {
    if (modeId) {
      const md = getCampaignModeData(modeId);
      return Object.values(md.stars).reduce((acc, s) => acc + Number(s || 0), 0);
    }
    return CAMPAIGN_MODES.reduce((sum, m) => sum + getTotalCampaignStars(m), 0);
  }

  function unlockTrophy(id) {
    if (unlockedTrophies.includes(id)) return false;
    const t = TROPHIES.find((x) => x.id === id);
    if (!t) return false;
    unlockedTrophies.push(id);
    stardust += t.reward;
    runDustEarned += t.reward;
    saveTrophies();
    saveProgression();
    updateDustDisplays();
    showToast(`🏆 TROPHY UNLOCKED!`, `${t.name} (+${t.reward} ✦)`);
    playMilestoneSound();
    vibrate([25, 30, 25, 30, 50]);
    return true;
  }

  function selectCampaignMode(modeId) {
    if (!CAMPAIGN_MODES.includes(modeId)) return;
    campaignPlayMode = modeId;
    if (campaignOverlay) campaignOverlay.dataset.activeCmode = modeId;
    campaignModeSelectorEl.querySelectorAll(".campaign-mode-pill").forEach((pill) => {
      const active = pill.dataset.cmode === modeId;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderCampaignMap();
  }

  function renderCampaignMap() {
    const md = getCampaignModeData(campaignPlayMode);
    const modeStars = getTotalCampaignStars(campaignPlayMode);
    campaignTotalStarsEl.textContent = String(modeStars);
    const modeLabel = MODES[campaignPlayMode]?.name || campaignPlayMode.toUpperCase();
    campaignModeSubEl.textContent = `${modeLabel} · 50 Escalating Levels · Milestone every 5th stage!`;

    campaignGridEl.innerHTML = CAMPAIGN_LEVELS.map((lvl, idx) => {
      const locked = lvl.id > md.unlocked;
      const stars = Number(md.stars[lvl.id] || 0);
      const isMilestone = lvl.id % 5 === 0;
      const isBossTile = campaignPlayMode === "titan" || (campaignPlayMode === "classic" && isMilestone);
      const cfg = getCampaignLevelConfig(campaignPlayMode, lvl);
      const cls = [
        "level-tile",
        isBossTile ? "boss" : isMilestone ? "milestone" : "",
        locked ? "locked" : stars >= 3 ? "perfect" : stars > 0 ? "cleared" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const starHtml = locked
        ? "🔒"
        : "★".repeat(stars) + `<span class="dim">${"★".repeat(3 - stars)}</span>`;
      const tileSub =
        campaignPlayMode === "classic"
          ? isMilestone ? lvl.name : `${cfg.target} ORBS`
          : campaignPlayMode === "titan"
          ? `${cfg.bossHp} HP`
          : campaignPlayMode === "chroma"
          ? `${cfg.target} WALLS`
          : campaignPlayMode === "hunter"
          ? `${cfg.target} DRONES`
          : `${cfg.target} ORBS`;
      const prefix = isBossTile ? "☠ " : isMilestone ? "★ " : "";
      return `
        <button class="${cls}" data-level-idx="${idx}" type="button" ${locked ? "disabled" : ""}>
          <span class="level-num">${prefix}L${lvl.id}</span>
          <span class="level-name">${tileSub}</span>
          <span class="level-stars">${starHtml}</span>
        </button>
      `;
    }).join("");

    campaignGridEl.querySelectorAll(".level-tile:not([disabled])").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.levelIdx);
        initAudio();
        playSwapSound(true);
        vibrate(14);
        startCampaignLevel(idx);
      });
    });
  }

  campaignModeSelectorEl.querySelectorAll(".campaign-mode-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      initAudio();
      playSwapSound(true);
      vibrate(10);
      selectCampaignMode(pill.dataset.cmode);
    });
  });

  function pushNavState(tag) {
    try {
      window.history.pushState({ orbitDodge: tag }, "");
    } catch (_) {}
  }

  function openCampaignMap() {
    selectCampaignMode(campaignPlayMode);
    startOverlay.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
    gameOverOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    campaignOverlay.classList.remove("hidden");
    pushNavState("campaign");
  }

  function closeCampaignMap() {
    campaignOverlay.classList.add("hidden");
    startOverlay.classList.remove("hidden");
    updateDustDisplays();
  }

  const HAZARD_TIER_NAMES = [
    "ORBIT BLADES",        // Tier 0 (L1-4 / M1)
    "SOLAR FLARES",        // Tier 1 (L5+ / M2+)
    "TWIN LASER BEAMS",    // Tier 2 (L10+ / M3+)
    "PHANTOM BLADES",      // Tier 3 (L15+ / M4+)
    "LANE-HOPPER BLADES",  // Tier 4 (L20+ / M5+)
    "PLASMA BOMBS",        // Tier 5 (L25+ / M6+)
    "METEOR SHARDS",       // Tier 6 (L30+ / M7+)
    "ARC-SPLITTER BLADES", // Tier 7 (L35+ / M8+)
    "GRAVITY VORTEX",      // Tier 8 (L40+ / M9+)
    "SHOCK-TETHER GATE",   // Tier 9 (L45+ / M10+)
    "SINGULARITY SAWS",    // Tier 10 (L50 / M11+)
  ];

  function getUnlockedHazardTier(activeLvl = null) {
    if (activeLvl) return Math.min(10, Math.floor(activeLvl.id / 5));
    return Math.min(10, Math.max(0, modeLevel - 1));
  }

  function startCampaignLevel(levelIdx) {
    activeCampaignLevelIndex = Math.max(0, Math.min(CAMPAIGN_LEVELS.length - 1, levelIdx));
    currentMode = "campaign";
    campaignOverlay.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
    startGame();
    const lvl = CAMPAIGN_LEVELS[activeCampaignLevelIndex];
    if (lvl && lvl.id % 5 === 0) {
      const hTier = getUnlockedHazardTier(lvl);
      const hName = HAZARD_TIER_NAMES[hTier];
      if (hName) {
        setTimeout(() => {
          if (state === "PLAYING") showToast(`⚠ NEW HAZARD · L${lvl.id}`, `${hName} UNLOCKED!`);
        }, 550);
      }
    }
  }

  let trophiesReturnOverlay = startOverlay;
  function renderTrophies() {
    trophyUnlockedCountEl.textContent = String(unlockedTrophies.length);
    trophiesListEl.innerHTML = TROPHIES.map((t) => {
      const done = unlockedTrophies.includes(t.id);
      return `
        <div class="trophy-row ${done ? "unlocked" : ""}">
          <div class="trophy-icon">${done ? t.icon : "🔒"}</div>
          <div class="trophy-info">
            <div class="trophy-name">${t.name}</div>
            <div class="trophy-desc">${t.desc}</div>
          </div>
          <div class="trophy-reward">${done ? "✓ EARNED" : `+${t.reward} ✦`}</div>
        </div>
      `;
    }).join("");
  }

  function openTrophies(fromOverlay) {
    trophiesReturnOverlay = fromOverlay || startOverlay;
    renderTrophies();
    trophiesReturnOverlay.classList.add("hidden");
    trophiesOverlay.classList.remove("hidden");
    pushNavState("trophies");
  }

  function closeTrophies() {
    trophiesOverlay.classList.add("hidden");
    trophiesReturnOverlay.classList.remove("hidden");
  }

  function updateDustDisplays() {
    dustEl.textContent = String(stardust);
    menuDustEl.textContent = String(stardust);
    shopDustEl.textContent = String(stardust);
    const r = getRankInfo(pilotXp);
    menuRankBadge.textContent = `LVL ${r.lvl} · ${r.title}`;
    menuStarsBadge.textContent = `★ ${getTotalCampaignStars()}/750`;
    menuTrophyCount.textContent = `${unlockedTrophies.length}/${TROPHIES.length}`;
    if (typeof syncRetentionBadges === "function") syncRetentionBadges();
  }

  // --- 7-Pillar Retention Systems: Mystery Chest, Daily Trial, Fail-Better Tips, Leaderboard & Orbit Pass ---
  let chestData = (() => {
    try {
      const c = JSON.parse(safeStorageGet(CHEST_KEY, "{}") || "{}");
      return { runs: Number(c.runs || 0), ready: Boolean(c.ready) };
    } catch (_) {
      return { runs: 0, ready: false };
    }
  })();
  function saveChest() {
    safeStorageSet(CHEST_KEY, JSON.stringify(chestData));
  }

  let passClaimed = (() => {
    try {
      const p = JSON.parse(safeStorageGet(PASS_KEY, "[]") || "[]");
      return Array.isArray(p) ? p : [];
    } catch (_) {
      return [];
    }
  })();
  function savePass() {
    safeStorageSet(PASS_KEY, JSON.stringify(passClaimed));
  }

  const ORBIT_PASS_TIERS = [
    { tier: 1, xp: 60, title: "Cadet Supply", reward: 25 },
    { tier: 2, xp: 150, title: "Ion Boost", reward: 35 },
    { tier: 3, xp: 280, title: "Pulse Cache", reward: 45 },
    { tier: 4, xp: 450, title: "Nebula Vault", reward: 60 },
    { tier: 5, xp: 680, title: "Solar Crate", reward: 80 },
    { tier: 6, xp: 960, title: "Warp Reserve", reward: 100 },
    { tier: 7, xp: 1300, title: "Titan Bounty", reward: 125 },
    { tier: 8, xp: 1720, title: "Nova Core", reward: 150 },
    { tier: 9, xp: 2220, title: "Astral Crown", reward: 185 },
    { tier: 10, xp: 2800, title: "Singularity Legend", reward: 250 },
  ];

  const RIVAL_PILOTS = {
    campaign: [
      { name: "KAI-9", score: 40 }, { name: "VEX", score: 110 }, { name: "NOVA", score: 220 },
      { name: "SOLARIS", score: 360 }, { name: "ZEPHER", score: 540 }, { name: "AETHER", score: 720 }, { name: "APEX", score: 900 },
    ],
    rail: [
      { name: "KAI-9", score: 35 }, { name: "VEX", score: 75 }, { name: "NOVA", score: 130 },
      { name: "SOLARIS", score: 200 }, { name: "ZEPHER", score: 290 }, { name: "AETHER", score: 400 }, { name: "APEX", score: 540 },
    ],
    drift: [
      { name: "KAI-9", score: 30 }, { name: "VEX", score: 70 }, { name: "NOVA", score: 125 },
      { name: "SOLARIS", score: 195 }, { name: "ZEPHER", score: 280 }, { name: "AETHER", score: 390 }, { name: "APEX", score: 520 },
    ],
    classic: [
      { name: "KAI-9", score: 35 }, { name: "VEX", score: 75 }, { name: "NOVA", score: 125 },
      { name: "SOLARIS", score: 185 }, { name: "ZEPHER", score: 260 }, { name: "AETHER", score: 350 }, { name: "APEX", score: 480 },
    ],
    titan: [
      { name: "KAI-9", score: 60 }, { name: "VEX", score: 130 }, { name: "NOVA", score: 220 },
      { name: "SOLARIS", score: 320 }, { name: "ZEPHER", score: 450 }, { name: "AETHER", score: 600 }, { name: "APEX", score: 800 },
    ],
    chroma: [
      { name: "KAI-9", score: 45 }, { name: "VEX", score: 95 }, { name: "NOVA", score: 165 },
      { name: "SOLARIS", score: 240 }, { name: "ZEPHER", score: 330 }, { name: "AETHER", score: 440 }, { name: "APEX", score: 580 },
    ],
    dual: [
      { name: "KAI-9", score: 30 }, { name: "VEX", score: 65 }, { name: "NOVA", score: 115 },
      { name: "SOLARIS", score: 175 }, { name: "ZEPHER", score: 245 }, { name: "AETHER", score: 330 }, { name: "APEX", score: 450 },
    ],
    hunter: [
      { name: "KAI-9", score: 40 }, { name: "VEX", score: 85 }, { name: "NOVA", score: 145 },
      { name: "SOLARIS", score: 220 }, { name: "ZEPHER", score: 310 }, { name: "AETHER", score: 420 }, { name: "APEX", score: 560 },
    ],
  };

  const DAILY_TRIAL_NAMES = [
    "HYPERION OVERCLOCK", "SOLAR FLUX", "QUANTUM DRIFT", "ECLIPSE SPRINT",
    "NEBULA RUSH", "VOID VELOCITY", "STARLIGHT SURGE",
  ];
  let dailyTrialActive = false;
  let lastDeathCause = "blade";
  let firstTapDone = false;
  let cameraZoom = 1;
  let chestReturnOverlay = startOverlay;
  let chestTapsLeft = 3;
  let chestOpened = false;
  let activeRanksTab = "ranks";

  function getTodayTrialName() {
    const now = new Date();
    const dayNum = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return DAILY_TRIAL_NAMES[dayNum % DAILY_TRIAL_NAMES.length];
  }

  function updateDailyCountdown(force = false) {
    if (!force && (document.hidden || startOverlay.classList.contains("hidden"))) return;
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const diff = Math.max(0, Math.floor((midnight - now) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    dailyCountdown.textContent = `${h}:${m}:${s}`;
    dailyTrialLabel.textContent = dailyTrialActive
      ? `⚡ ${getTodayTrialName()} · ON (2x ✦)`
      : `⚡ DAILY TRIAL · 2x DUST`;
    dailyTrialBtn.classList.toggle("active", dailyTrialActive);
  }
  updateDailyCountdown(true);
  setInterval(() => updateDailyCountdown(false), 1000);

  function getUpgradeNudgeInfo() {
    let cheapest = Infinity;
    let canAfford = false;
    for (const def of UPGRADE_DEFS) {
      const lvl = upgrades[def.id] || 0;
      if (lvl >= def.max) continue;
      const cost = def.baseCost + lvl * def.stepCost;
      if (stardust >= cost) canAfford = true;
      if (cost < cheapest) cheapest = cost;
    }
    for (const s of SKINS) {
      if (unlockedSkins.includes(s.id)) continue;
      if (stardust >= s.cost) canAfford = true;
      if (s.cost < cheapest) cheapest = s.cost;
    }
    for (const c of CORE_SKINS) {
      if (unlockedCoreSkins.includes(c.id)) continue;
      if (stardust >= c.cost) canAfford = true;
      if (c.cost < cheapest) cheapest = c.cost;
    }
    const needed = cheapest === Infinity ? 0 : Math.max(0, cheapest - stardust);
    return { canAfford, needed };
  }

  function syncRetentionBadges() {
    const { canAfford, needed } = getUpgradeNudgeInfo();
    hangarAlertDot.classList.toggle("hidden", !canAfford);
    overHangarDot.classList.toggle("hidden", !canAfford);
    if (chestData.ready) {
      menuChestText.textContent = "OPEN!";
      menuChestBtn.classList.add("ready");
      overChestLabel.textContent = "🎁 MYSTERY CHEST READY!";
      openChestBtn.classList.remove("hidden");
    } else {
      menuChestText.textContent = `${chestData.runs}/3`;
      menuChestBtn.classList.remove("ready");
      overChestLabel.textContent = `🎁 MYSTERY CHEST: ${chestData.runs}/3 RUNS`;
      openChestBtn.classList.add("hidden");
    }
    if (canAfford) {
      overUpgradeHint.textContent = "UPGRADE READY!";
    } else if (needed > 0) {
      overUpgradeHint.textContent = `Only ${needed} ✦ to upgrade`;
    } else {
      overUpgradeHint.textContent = "MAXED OUT!";
    }
  }

  function getFailBetterTip(cause) {
    const tips = {
      pulse: "💡 Twin Beam Tip: Watch the dashed twin laser sightlines and swap to the safe ring (or phase-jump mid-swap) as they sweep!",
      flare: "💡 Solar Flare Tip: Watch the orange dashed laser on the Inner Ring and hop to the Outer Ring before it ignites.",
      chroma: "💡 Chroma Tip: Inner Ring = CYAN, Outer Ring = MAGENTA. Tap early to match the wall's color and shatter it!",
      mine: "💡 Hunter Tip: Rogue Drones drop spiked mines behind them — switch rings right after they blink!",
      fuel: "💡 Hunter Tip: Each tap gives a brief speed surge! Chain ring-swaps to catch fleeing drones before fuel runs dry.",
      dual: "💡 Dual-Core Tip: Track the closer orb to incoming blades — both orbs swap rings together on every tap.",
      phantom: "💡 Phantom Blade Tip: Faded purple blades are harmless while phased out — pass straight through them!",
      titan: "💡 Titan Tip: Charge to 100% by grabbing Gold Orbs or Close Calls, then sweep the Inner Cyan Crosshair to fire!",
      blade: "💡 Pro Tip: Swap rings just before a blade hits to trigger a CLOSE CALL (+3 pts & +20% Overdrive charge)!",
      bomb: "💡 Plasma Bomb Tip: Swap to the other ring before the bomb's countdown ring closes!",
      meteor: "💡 Meteor Shard Tip: Step off the dotted ray line before the shard rockets outward from the core!",
      vortex: "💡 Gravity Vortex Tip: Avoid the swirling violet center — tap cleanly past it on the opposite ring!",
      tether: "💡 Shock-Tether Tip: Wait for the electric arc to blink OFF, or swap safely to the other ring!",
      apex: "💡 Singularity Saws Tip: Counter-orbiting saws only occupy one ring — hop to the clear ring!",
      rail: "💡 Hyper Rail Tip: Watch ahead toward the Core and jump rails before bars, beams, or gravity shifts arrive!",
      drift: "💡 Singularity Drift Tip: Stay centered during uncoil/recoil morphs and read 2D 90° shifts early!",
    };
    return tips[cause] || tips.blade;
  }

  function openChestOverlay(returnOverlay) {
    chestReturnOverlay = returnOverlay || startOverlay;
    if (!chestData.ready) {
      showToast("MYSTERY CHEST", `Play ${3 - chestData.runs} more run${3 - chestData.runs === 1 ? "" : "s"} to unlock!`);
      playTone(220, 0.08, "sine", 0.05, 180);
      return;
    }
    initAudio();
    chestTapsLeft = 3;
    chestOpened = false;
    chestEyebrow.textContent = "MYSTERY SUPPLY DROP";
    chestTitle.textContent = "TAP TO CRACK!";
    chestEmoji.textContent = "🎁";
    chestTapHint.textContent = "TAP 3× TO UNLOCK";
    chestBoxBtn.classList.remove("opened", "shaking");
    chestRarityTag.classList.add("hidden");
    chestRewardDesc.classList.add("hidden");
    closeChestBtn.classList.add("hidden");
    pushNavState("chest");
    chestReturnOverlay.classList.add("hidden");
    chestOverlay.classList.remove("hidden");
  }

  function tapMysteryChest() {
    if (chestOpened) return;
    initAudio();
    chestTapsLeft -= 1;
    chestBoxBtn.classList.remove("shaking");
    void chestBoxBtn.offsetWidth;
    chestBoxBtn.classList.add("shaking");

    if (chestTapsLeft > 0) {
      const pitch = chestTapsLeft === 2 ? 220 : 285;
      playTone(pitch, 0.12, "triangle", 0.09, Math.min(390, pitch * 1.2));
      vibrate(20);
      chestTapHint.textContent = `TAP ${chestTapsLeft}× MORE!`;
      chestEmoji.textContent = chestTapsLeft === 2 ? "📦" : "✨";
      return;
    }

    // Final crack: Variable Reward Roll!
    chestOpened = true;
    chestData.ready = false;
    chestData.runs = 0;
    saveChest();

    const roll = Math.random();
    let rarity = { label: "COMMON DROP", cls: "common", dust: 30, emoji: "💠" };
    if (roll > 0.9) rarity = { label: "★ LEGENDARY JACKPOT!", cls: "legendary", dust: 220, emoji: "👑" };
    else if (roll > 0.72) rarity = { label: "EPIC SUPPLY!", cls: "epic", dust: 110, emoji: "💎" };
    else if (roll > 0.42) rarity = { label: "RARE CACHE!", cls: "rare", dust: 60, emoji: "⚡" };

    stardust += rarity.dust;
    saveProgression();
    playBossShatterSound();
    vibrate([25, 25, 45, 25, 85]);
    spawnParticles(cx, cy, "#fde047", 36, 260);
    spawnRingWave(cx, cy, outerRadius * 1.6, "#fde047", 4);

    chestBoxBtn.classList.add("opened");
    chestEmoji.textContent = rarity.emoji;
    chestTitle.textContent = "UNLOCKED!";
    chestTapHint.textContent = `+${rarity.dust} ✦ STARDUST`;
    chestRarityTag.textContent = rarity.label;
    chestRarityTag.className = `chest-rarity ${rarity.cls}`;
    chestRewardDesc.textContent = `+${rarity.dust} ✦ Stardust added to your Hangar!`;
    chestRewardDesc.classList.remove("hidden");
    closeChestBtn.classList.remove("hidden");
    updateDustDisplays();
  }

  function closeChestOverlay() {
    chestOverlay.classList.add("hidden");
    chestReturnOverlay.classList.remove("hidden");
    syncRetentionBadges();
  }

  function getPlayerModeScoreForRanks(modeId) {
    return modeId === "campaign" ? getTotalCampaignStars() : getModeBest(modeId);
  }

  function getNextRival(modeId, myScore) {
    const list = RIVAL_PILOTS[modeId] || RIVAL_PILOTS.classic;
    for (const r of list) {
      if (r.score > myScore) return r;
    }
    return null;
  }

  function renderLeaderboard() {
    const modeId = currentMode;
    const myScore = getPlayerModeScoreForRanks(modeId);
    ranksModeLabel.textContent = `${MODES[modeId].name} RANKINGS`;
    const entries = [...(RIVAL_PILOTS[modeId] || RIVAL_PILOTS.classic), { name: "YOU", score: myScore, isYou: true }];
    entries.sort((a, b) => b.score - a.score);
    ranksListEl.innerHTML = entries.map((e, idx) => `
      <div class="rank-row ${e.isYou ? "is-you" : ""}">
        <div class="rank-left">
          <span class="rank-pos">#${idx + 1}</span>
          <span>${e.isYou ? "★ YOU" : e.name}</span>
        </div>
        <span class="rank-score">${modeId === "campaign" ? `${e.score} ★` : e.score}</span>
      </div>
    `).join("");
  }

  function renderOrbitPass() {
    let highestUnlocked = 0;
    for (const t of ORBIT_PASS_TIERS) {
      if (pilotXp >= t.xp) highestUnlocked = t.tier;
    }
    passTierChip.textContent = `TIER ${highestUnlocked}/10`;
    passListEl.innerHTML = ORBIT_PASS_TIERS.map((t) => {
      const unlocked = pilotXp >= t.xp;
      const claimed = passClaimed.includes(t.tier);
      const btnClass = claimed ? "claimed" : unlocked ? "" : "locked";
      const btnText = claimed ? "CLAIMED ✓" : unlocked ? `CLAIM +${t.reward}✦` : `${t.xp} XP`;
      return `
        <div class="pass-row ${unlocked ? "unlocked" : ""} ${claimed ? "claimed" : ""}">
          <div>
            <div class="upgrade-title">TIER ${t.tier} · ${t.title}</div>
            <div class="upgrade-desc">Reward: +${t.reward} ✦ Stardust</div>
          </div>
          <button class="pass-claim-btn ${btnClass}" data-tier="${t.tier}" type="button">${btnText}</button>
        </div>
      `;
    }).join("");

    passListEl.querySelectorAll(".pass-claim-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tierNum = Number(btn.dataset.tier);
        const tierObj = ORBIT_PASS_TIERS.find((x) => x.tier === tierNum);
        if (!tierObj || pilotXp < tierObj.xp || passClaimed.includes(tierNum)) return;
        initAudio();
        passClaimed.push(tierNum);
        savePass();
        stardust += tierObj.reward;
        saveProgression();
        playMilestoneSound();
        vibrate([20, 20, 45]);
        showToast(`ORBIT PASS TIER ${tierNum}`, `+${tierObj.reward} ✦ CLAIMED!`);
        renderOrbitPass();
        updateDustDisplays();
      });
    });
  }

  function setRanksTab(tab) {
    activeRanksTab = tab;
    tabRanksBtn.classList.toggle("active", tab === "ranks");
    tabPassBtn.classList.toggle("active", tab === "pass");
    tabRanksBtn.setAttribute("aria-selected", tab === "ranks" ? "true" : "false");
    tabPassBtn.setAttribute("aria-selected", tab === "pass" ? "true" : "false");
    ranksListEl.classList.toggle("hidden", tab !== "ranks");
    passListEl.classList.toggle("hidden", tab !== "pass");
  }

  function openRanksOverlay() {
    initAudio();
    renderLeaderboard();
    renderOrbitPass();
    setRanksTab(activeRanksTab);
    startOverlay.classList.add("hidden");
    leaderboardOverlay.classList.remove("hidden");
    pushNavState("ranks");
  }

  function closeRanksOverlay() {
    leaderboardOverlay.classList.add("hidden");
    startOverlay.classList.remove("hidden");
    syncRetentionBadges();
  }

  // --- First-Run Quiet Menu State ---
  let hasCompletedFirstRun =
    safeStorageGet(FIRST_RUN_KEY, "") === "1" ||
    pilotXp > 0 ||
    Object.keys(MODES).some((id) => getModeBest(id) > 0) ||
    getTotalCampaignStars() > 0;
  let menuExtrasExpanded = false;

  const MODE_ORDER = ["classic", "drift", "rail", "titan", "chroma", "dual", "hunter"];
  const MODE_SHOWCASE = {
    classic: { tag: "2-RING SURVIVAL", title: "CLASSIC ORBIT", biome: 0, sector: 0 },
    drift: { tag: "MORPHING 3RD-PERSON LAB", title: "SINGULARITY DRIFT", biome: 5, sector: 0 },
    rail: { tag: "2-RAIL GRAVITY SHIFT", title: "HYPER RAIL", biome: 4, sector: 1 },
    titan: { tag: "BOSS ARENA", title: "TITAN SLAYER", biome: 8, sector: 4 },
    chroma: { tag: "POLARITY FLOW", title: "CHROMA SHATTER", biome: 6, sector: 3 },
    dual: { tag: "TWIN-ORB SYNC", title: "DUAL-CORE", biome: 2, sector: 2 },
    hunter: { tag: "ROGUE DRONE HUNT", title: "ORBIT HUNTER", biome: 1, sector: 5 },
  };
  let selectedMenuMode = "classic";
  let menuPreviewBiome = 0;

  function syncMenuClutter() {
    const showExtras = menuExtrasExpanded;
    menuExtrasEl.classList.toggle("hidden", !showExtras);
    if (toggleExtrasBtn) {
      toggleExtrasBtn.classList.remove("hidden");
      toggleExtrasBtn.setAttribute("aria-expanded", showExtras ? "true" : "false");
      toggleExtrasBtn.textContent = showExtras
        ? "HIDE MISSIONS & DAILY TRIAL ▴"
        : dailyTrialActive
        ? "⚡ DAILY TRIAL ON · MISSIONS ▾"
        : "⚡ MISSIONS & DAILY TRIAL ▾";
    }
  }

  function markFirstRunCompleted() {
    if (hasCompletedFirstRun) return;
    hasCompletedFirstRun = true;
    safeStorageSet(FIRST_RUN_KEY, "1");
    syncMenuClutter();
  }

  // --- Mode Selection (5-Card Hero Carousel + Free Run & Levels on every card) ---
  function selectMode(modeId, dir = 0) {
    if (modeId === "campaign" || !MODE_ORDER.includes(modeId)) {
      modeId = MODE_ORDER.includes(campaignPlayMode) ? campaignPlayMode : "classic";
    }
    if (!MODES[modeId]) return;
    const prevMode = selectedMenuMode;
    selectedMenuMode = modeId;
    currentMode = modeId;
    if (prevMode && prevMode !== modeId && audioCtx && audioCtx.state === "running") {
      pickRandomTrack(false, true);
    }
    if (modeId !== "drift") campaignPlayMode = modeId;
    if (startOverlay) startOverlay.dataset.activeMode = modeId;
    const m = MODES[modeId];
    const showcase = MODE_SHOWCASE[modeId] || MODE_SHOWCASE.classic;

    modeSelectorEl.querySelectorAll(".mode-chip").forEach((chip) => {
      const isSelected = chip.dataset.mode === modeId;
      chip.classList.toggle("active", isSelected);
      chip.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    const heroTagEl = document.getElementById("heroModeTag");
    const heroTitleEl = document.getElementById("heroModeTitle");
    const heroStatEl = document.getElementById("heroModeStat");
    const heroLevelsEl = document.getElementById("heroLevelsProgress");
    const heroCardEl = document.getElementById("heroModeCard");
    const openLevelsBtn = document.getElementById("openModeLevelsBtn");
    if (heroTagEl) heroTagEl.textContent = showcase.tag;
    if (heroTitleEl) heroTitleEl.textContent = showcase.title;
    if (heroStatEl) {
      heroStatEl.textContent =
        modeId === "drift"
          ? `BEST ${getModeBest(modeId)} · FREE RUN LAB`
          : `BEST ${getModeBest(modeId)} · ★ ${getTotalCampaignStars(modeId)}/150`;
    }
    if (openLevelsBtn) openLevelsBtn.classList.toggle("hidden", modeId === "drift");
    if (heroLevelsEl && modeId !== "drift") {
      heroLevelsEl.textContent = `${getCampaignModeData(modeId).unlocked}/50`;
    }
    if (heroCardEl && dir !== 0 && !reducedMotion) {
      heroCardEl.classList.remove("swap-next", "swap-prev");
      if (heroCardEl.animate) {
        const startX = dir > 0 ? 22 : -22;
        heroCardEl.animate(
          [
            { opacity: 0.72, transform: `translateX(${startX}px) scale(0.985)` },
            { opacity: 1, transform: "translateX(0) scale(1)" },
          ],
          { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
    }

    modeDescEl.textContent = m.desc;
    modeCueEl.textContent = m.cue;
    startBtn.textContent = "▶ FREE RUN";
    scoreLabelEl.textContent = "SCORE";
    bestLabelEl.textContent = "BEST";
    bestEl.textContent = String(getModeBest(modeId));
    sectorPill.textContent = modeId === "classic" ? "S1 · NEON GENESIS" : m.name;

    // Live Canvas Background Takeover: shift cosmic biome & core palette to match selected mode!
    menuPreviewBiome = showcase.biome;
    applySector(showcase.sector, false);
    if (modeId !== "classic") sectorPill.textContent = m.name;
  }

  function stepCarouselMode(delta) {
    const idx = MODE_ORDER.indexOf(currentMode);
    const nextIdx = (idx + delta + MODE_ORDER.length) % MODE_ORDER.length;
    initAudio();
    playSwapSound(delta > 0);
    vibrate(10);
    selectMode(MODE_ORDER[nextIdx], delta);
  }

  const prevModeBtn = document.getElementById("prevModeBtn");
  const nextModeBtn = document.getElementById("nextModeBtn");
  const heroModeCard = document.getElementById("heroModeCard");
  if (prevModeBtn) prevModeBtn.addEventListener("click", () => stepCarouselMode(-1));
  if (nextModeBtn) nextModeBtn.addEventListener("click", () => stepCarouselMode(1));

  if (heroModeCard) {
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeTracking = false;
    heroModeCard.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      swipeStartX = e.clientX;
      swipeStartY = e.clientY;
      swipeTracking = true;
    });
    heroModeCard.addEventListener("pointerup", (e) => {
      if (!swipeTracking) return;
      swipeTracking = false;
      const dx = e.clientX - swipeStartX;
      const dy = e.clientY - swipeStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepCarouselMode(dx < 0 ? 1 : -1);
      }
    });
    heroModeCard.addEventListener("pointercancel", () => { swipeTracking = false; });
  }

  modeSelectorEl.querySelectorAll(".mode-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const oldIdx = MODE_ORDER.indexOf(currentMode);
      const newIdx = MODE_ORDER.indexOf(chip.dataset.mode);
      initAudio();
      playSwapSound(newIdx >= oldIdx);
      vibrate(10);
      selectMode(chip.dataset.mode, newIdx === oldIdx ? 0 : newIdx > oldIdx ? 1 : -1);
    });
  });

  // --- Hangar ---
  let hangarReturnOverlay = startOverlay;
  let activeHangarTab = "upgrades";

  function renderUpgrades() {
    updateDustDisplays();
    upgradesListEl.innerHTML = UPGRADE_DEFS.map((def) => {
      const lvl = upgrades[def.id] || 0;
      const maxed = lvl >= def.max;
      const cost = def.baseCost + lvl * def.stepCost;
      const pips = Array.from({ length: def.max }, (_, idx) =>
        `<span class="pip ${idx < lvl ? "filled" : ""}"></span>`
      ).join("");
      return `
        <div class="upgrade-row">
          <div class="upgrade-info">
            <div class="upgrade-title">${def.name} <span style="color:var(--accent);font-size:0.72rem;">Lv.${lvl}</span></div>
            <div class="upgrade-desc">${def.desc}</div>
            <div class="upgrade-pips">${pips}</div>
          </div>
          <button class="upgrade-buy-btn ${maxed ? "maxed" : ""}" data-upgrade="${def.id}" type="button">
            ${maxed ? "MAX" : `✦ ${cost.toLocaleString()}`}
          </button>
        </div>
      `;
    }).join("");

    upgradesListEl.querySelectorAll(".upgrade-buy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.upgrade;
        const def = UPGRADE_DEFS.find((d) => d.id === id);
        if (!def) return;
        const lvl = upgrades[id] || 0;
        if (lvl >= def.max) return;
        const cost = def.baseCost + lvl * def.stepCost;
        initAudio();
        if (stardust >= cost) {
          stardust -= cost;
          upgrades[id] = lvl + 1;
          saveProgression();
          playMilestoneSound();
          vibrate([20, 25, 40]);
          renderUpgrades();
        } else {
          playTone(170, 0.12, "sawtooth", 0.06, 120);
          vibrate(30);
        }
      });
    });
  }

  function renderSkinsShop() {
    updateDustDisplays();
    skinsGridEl.innerHTML = SKINS.map((s) => {
      const owned = unlockedSkins.includes(s.id);
      const active = equippedSkin === s.id;
      const statusHtml = active
        ? `<span class="skin-status active">EQUIPPED</span>`
        : owned
        ? `<span class="skin-status">TAP TO EQUIP</span>`
        : `<span class="skin-status cost">✦ ${s.cost.toLocaleString()}</span>`;
      return `
        <button class="skin-item ${active ? "equipped" : ""}" data-skin="${s.id}" type="button">
          <div class="skin-preview" style="color:${s.color}; box-shadow: 0 0 14px ${s.color}44; border: 1px solid ${s.color}66;">
            ${s.icon}
          </div>
          <span class="skin-name">${s.name}</span>
          ${statusHtml}
        </button>
      `;
    }).join("");

    skinsGridEl.querySelectorAll(".skin-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.skin;
        const skin = SKINS.find((x) => x.id === id);
        if (!skin) return;
        initAudio();
        if (unlockedSkins.includes(id)) {
          equippedSkin = id;
          saveProgression();
          playSwapSound(true);
          vibrate(14);
          renderSkinsShop();
        } else if (stardust >= skin.cost) {
          stardust -= skin.cost;
          unlockedSkins.push(id);
          equippedSkin = id;
          saveProgression();
          playMilestoneSound();
          vibrate([20, 25, 40]);
          renderSkinsShop();
        } else {
          playTone(170, 0.12, "sawtooth", 0.06, 120);
          vibrate(30);
        }
      });
    });
  }

  function renderCoreSkinsShop() {
    updateDustDisplays();
    coreSkinsGridEl.innerHTML = CORE_SKINS.map((c) => {
      const owned = unlockedCoreSkins.includes(c.id);
      const active = equippedCoreSkin === c.id;
      const statusHtml = active
        ? `<span class="skin-status active">EQUIPPED</span>`
        : owned
        ? `<span class="skin-status">TAP TO EQUIP</span>`
        : `<span class="skin-status cost">✦ ${c.cost.toLocaleString()}</span>`;
      return `
        <button class="skin-item ${active ? "equipped" : ""}" data-core-skin="${c.id}" type="button">
          <div class="skin-preview" style="color:${c.color}; box-shadow: 0 0 16px ${c.color}55; border: 1px solid ${c.color}77;">
            ${c.svg}
          </div>
          <span class="skin-name">${c.name}</span>
          ${statusHtml}
        </button>
      `;
    }).join("");

    coreSkinsGridEl.querySelectorAll(".skin-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.coreSkin;
        const skin = CORE_SKINS.find((x) => x.id === id);
        if (!skin) return;
        initAudio();
        if (unlockedCoreSkins.includes(id)) {
          equippedCoreSkin = id;
          saveProgression();
          playSwapSound(true);
          vibrate(14);
          renderCoreSkinsShop();
        } else if (stardust >= skin.cost) {
          stardust -= skin.cost;
          unlockedCoreSkins.push(id);
          equippedCoreSkin = id;
          saveProgression();
          playMilestoneSound();
          vibrate([20, 25, 40]);
          renderCoreSkinsShop();
        } else {
          playTone(170, 0.12, "sawtooth", 0.06, 120);
          vibrate(30);
        }
      });
    });
  }

  function setHangarTab(tab) {
    activeHangarTab = tab;
    tabUpgradesBtn.classList.toggle("active", tab === "upgrades");
    tabSkinsBtn.classList.toggle("active", tab === "skins");
    tabCoreSkinsBtn.classList.toggle("active", tab === "cores");
    tabUpgradesBtn.setAttribute("aria-selected", tab === "upgrades" ? "true" : "false");
    tabSkinsBtn.setAttribute("aria-selected", tab === "skins" ? "true" : "false");
    tabCoreSkinsBtn.setAttribute("aria-selected", tab === "cores" ? "true" : "false");
    upgradesListEl.classList.toggle("hidden", tab !== "upgrades");
    skinsGridEl.classList.toggle("hidden", tab !== "skins");
    coreSkinsGridEl.classList.toggle("hidden", tab !== "cores");
    if (tab === "upgrades") renderUpgrades();
    else if (tab === "skins") renderSkinsShop();
    else renderCoreSkinsShop();
  }

  function openHangar(fromOverlay) {
    hangarReturnOverlay = fromOverlay;
    fromOverlay.classList.add("hidden");
    setHangarTab(activeHangarTab);
    hangarOverlay.classList.remove("hidden");
    pushNavState("hangar");
  }

  function closeHangar() {
    hangarOverlay.classList.add("hidden");
    renderMissions(startMissionsEl);
    renderMissions(gameOverMissionsEl);
    updateDustDisplays();
    if (hangarReturnOverlay === gameOverOverlay) {
      reviveBtn.classList.toggle("hidden", usedRevive || (currentMode !== "campaign" && score < 20) || stardust < REVIVE_COST);
    }
    hangarReturnOverlay.classList.remove("hidden");
  }

  // --- Sector Management ---
  let currentSectorIndex = 0;
  let toastTimeout = null;

  function showToast(sub, title) {
    milestoneSub.textContent = sub;
    milestoneName.textContent = title;
    milestoneToast.classList.toggle("above-tutorial", typeof tutorialActive !== "undefined" && tutorialActive);
    milestoneToast.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      milestoneToast.classList.add("hidden");
    }, 2400);
  }

  function applySector(index, announce = false) {
    currentSectorIndex = index;
    const s = SECTORS[index];
    root.style.setProperty("--bg-top", s.bgTop);
    root.style.setProperty("--bg-mid", s.bgMid);
    root.style.setProperty("--accent", s.accent);
    root.style.setProperty("--accent-strong", s.accentStrong);
    root.style.setProperty("--border", `rgba(${s.accentRgb}, 0.28)`);
    sectorPill.textContent =
      currentMode === "classic" ? `S${s.num} · ${s.name}` : MODES[currentMode].name;

    if (announce && currentMode === "classic") {
      playMilestoneSound();
      vibrate([18, 25, 18, 25, 45]);
      spawnRingWave(cx, cy, outerRadius * 1.55, s.accent, 3.8);
      showToast(`SECTOR ${s.num} · ${s.name}`, s.unlockNote);
    }
  }

  function checkSectorProgress() {
    if (currentMode !== "classic") return;
    let targetIndex = 0;
    for (let i = SECTORS.length - 1; i >= 0; i--) {
      if (score >= SECTORS[i].minScore) {
        targetIndex = i;
        break;
      }
    }
    if (targetIndex > currentSectorIndex) {
      applySector(targetIndex, true);
    }
  }

  // --- Haptics, Reduced Motion & Audio Preferences ---
  const prefersReducedMotionMedia =
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let hapticEnabled = safeStorageGet(HAPTIC_KEY, "1") !== "0";
  let soundEnabled = safeStorageGet(SOUND_KEY, "1") !== "0";
  let musicEnabled = safeStorageGet(MUSIC_KEY, "1") !== "0";
  const savedMotionPref = safeStorageGet(MOTION_KEY, null);
  let reducedMotion =
    savedMotionPref !== null
      ? savedMotionPref === "1"
      : Boolean(prefersReducedMotionMedia && prefersReducedMotionMedia.matches);

  const supportsVibrate =
    typeof navigator !== "undefined" && typeof navigator.vibrate === "function";

  function vibrate(pattern) {
    if (!hapticEnabled || !supportsVibrate) return;
    try {
      navigator.vibrate(pattern);
    } catch (_) {}
  }

  function syncToggleButtons() {
    soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
    soundBtn.classList.toggle("muted", !soundEnabled);
    soundBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
    musicBtn.textContent = musicEnabled ? "🎵" : "🔇";
    musicBtn.classList.toggle("muted", !musicEnabled);
    musicBtn.setAttribute("aria-pressed", musicEnabled ? "true" : "false");
    hapticBtn.textContent = hapticEnabled ? "📳" : "📴";
    hapticBtn.classList.toggle("muted", !hapticEnabled);
    hapticBtn.setAttribute("aria-pressed", hapticEnabled ? "true" : "false");
    motionBtn.textContent = reducedMotion ? "🫧" : "✨";
    motionBtn.classList.toggle("muted", reducedMotion);
    motionBtn.setAttribute("aria-pressed", reducedMotion ? "true" : "false");
    motionBtn.title = reducedMotion ? "Reduced motion: ON" : "Reduced motion: OFF";
    document.body.classList.toggle("reduced-motion", reducedMotion);
  }

  // --- Lush Multi-Track Electronic Soundtrack Engine (7 Songs + Echo Bus + Real-Time Analyser) ---
  let audioCtx = null;
  let musicMaster = null;
  let musicAnalyser = null;
  let audioBins = null;
  let audioBass = 0;
  let audioMid = 0;
  let audioTreble = 0;
  let audioEnergy = 0;
  const audioSpectrum = new Float32Array(32);
  let musicFilter = null;
  let sfxFilter = null;
  let musicDelay = null;
  let musicDelaySend = null;
  let noiseBuffer = null;
  let longNoiseBuffer = null;
  let victoryDuckUntil = 0;

  function makeDistortionCurve(amount = 36) {
    const samples = 256;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }
  let musicStep = 0;
  let musicNextTime = 0;
  let musicTimerId = null;
  let beatPulse = 0;
  let lastTargetGain = -1;
  let lastTargetCutoff = -1;
  let lastDelayTime = -1;
  let musicAudioEl = null;
  let musicAudioSource = null;
  let musicAudioGain = null;
  let currentAudioSrc = "";

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function initAudio() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();

      musicFilter = audioCtx.createBiquadFilter();
      musicFilter.type = "lowpass";
      musicFilter.frequency.value = 2400;

      sfxFilter = audioCtx.createBiquadFilter();
      sfxFilter.type = "lowpass";
      sfxFilter.frequency.value = 900;
      sfxFilter.Q.value = 0.7;
      sfxFilter.connect(audioCtx.destination);

      musicMaster = audioCtx.createGain();
      musicMaster.gain.value = musicEnabled ? 0.28 : 0;

      // Real-time FFT analyser across all soundtracks for cosmic biome reactivity
      musicAnalyser = audioCtx.createAnalyser();
      musicAnalyser.fftSize = 128;
      musicAnalyser.smoothingTimeConstant = 0.76;
      audioBins = new Uint8Array(musicAnalyser.frequencyBinCount);

      // Lush damped stereo-style echo/reverb bus for melodies & bells
      musicDelay = audioCtx.createDelay(1.0);
      musicDelay.delayTime.value = 0.36;
      const delayFilter = audioCtx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1850;
      const delayFb = audioCtx.createGain();
      delayFb.gain.value = 0.38;
      const delayWet = audioCtx.createGain();
      delayWet.gain.value = 0.34;
      musicDelaySend = audioCtx.createGain();
      musicDelaySend.gain.value = 0.55;

      musicFilter.connect(musicMaster);
      musicDelaySend.connect(musicDelay);
      musicDelay.connect(delayFilter);
      delayFilter.connect(delayFb);
      delayFb.connect(musicDelay);
      delayFilter.connect(delayWet);
      delayWet.connect(musicMaster);
      musicMaster.connect(musicAnalyser);
      musicAnalyser.connect(audioCtx.destination);

      // Streamed MP3 audio player routed through musicFilter -> musicMaster -> musicAnalyser
      try {
        musicAudioEl = new Audio();
        musicAudioEl.crossOrigin = "anonymous";
        musicAudioEl.preload = "auto";
        musicAudioEl.loop = false;
        musicAudioGain = audioCtx.createGain();
        musicAudioGain.gain.value = 0.55;
        musicAudioSource = audioCtx.createMediaElementSource(musicAudioEl);
        musicAudioSource.connect(musicAudioGain);
        musicAudioGain.connect(musicFilter);
        musicAudioEl.addEventListener("ended", () => {
          if (trackTransitioning) return;
          pickRandomTrack(state === "PLAYING", true);
          trackRotateTimer = getNextTrackRotateInterval();
        });
        musicAudioEl.addEventListener("error", () => {
          // Fall back to a procedural synth track if an MP3 cannot be loaded
          const fallbackIdx = MUSIC_TRACKS.findIndex((t) => t.engine !== "audio");
          if (fallbackIdx >= 0 && activeTrackIndex !== fallbackIdx) {
            currentAudioSrc = "";
            activeTrackIndex = fallbackIdx;
            musicStep = 0;
          }
        });
      } catch {
        musicAudioEl = null;
      }

      const len = Math.floor(audioCtx.sampleRate * 0.14);
      noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

      const longLen = Math.floor(audioCtx.sampleRate * 1.4);
      longNoiseBuffer = audioCtx.createBuffer(1, longLen, audioCtx.sampleRate);
      const longData = longNoiseBuffer.getChannelData(0);
      for (let i = 0; i < longLen; i++) longData[i] = Math.random() * 2 - 1;

      musicNextTime = audioCtx.currentTime + 0.05;
      if (!musicTimerId) {
        musicTimerId = setInterval(scheduleMusic, 30);
      }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(() => {
        if (audioCtx) {
          musicNextTime = audioCtx.currentTime + 0.05;
          lastTargetGain = -1;
          syncAudioTrack(false);
        }
      }).catch(() => {});
    } else {
      syncAudioTrack(false);
    }
  }

  function updateAudioReactivity(rawDt) {
    const smooth = Math.min(1, rawDt * 14);
    if (musicAnalyser && audioBins && musicEnabled && audioCtx && audioCtx.state === "running" && state !== "PAUSED") {
      musicAnalyser.getByteFrequencyData(audioBins);
      let bassSum = 0;
      let midSum = 0;
      let trebSum = 0;
      for (let i = 0; i < 6; i++) bassSum += audioBins[i];
      for (let i = 6; i < 18; i++) midSum += audioBins[i];
      for (let i = 18; i < 42; i++) trebSum += audioBins[i];
      const rawBass = Math.min(1, (bassSum / (6 * 255)) * 1.65);
      const rawMid = Math.min(1, (midSum / (12 * 255)) * 2.1);
      const rawTreb = Math.min(1, (trebSum / (24 * 255)) * 2.6);
      audioBass += (rawBass - audioBass) * smooth;
      audioMid += (rawMid - audioMid) * smooth;
      audioTreble += (rawTreb - audioTreble) * smooth;
      audioEnergy = Math.min(1, audioBass * 0.5 + audioMid * 0.32 + audioTreble * 0.25);
      if (rawBass > 0.42) {
        beatPulse = Math.max(beatPulse, Math.min(1, rawBass * 1.15));
      }
      for (let i = 0; i < 32; i++) {
        const v = Math.min(1, (audioBins[i] / 255) * (1.35 + i * 0.03));
        audioSpectrum[i] += (v - audioSpectrum[i]) * smooth;
      }
    } else {
      const decay = Math.max(0, 1 - rawDt * 5);
      audioBass *= decay;
      audioMid *= decay;
      audioTreble *= decay;
      audioEnergy *= decay;
      for (let i = 0; i < 32; i++) audioSpectrum[i] *= decay;
    }
  }

  function playMusicKick(time) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.14);
    gain.gain.setValueAtTime(0.42, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
    osc.connect(gain);
    gain.connect(musicFilter);
    osc.start(time);
    osc.stop(time + 0.19);
  }

  function playMusicSnare(time) {
    if (!noiseBuffer) return;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1850;
    bp.Q.value = 1.1;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.11, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(musicFilter);
    src.start(time);
    src.stop(time + 0.12);
  }

  function playMusicHat(time, accent = false) {
    if (!noiseBuffer) return;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 7200;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(accent ? 0.09 : 0.04, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.042);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(musicFilter);
    src.start(time);
    src.stop(time + 0.05);
  }

  // Warm detuned ambient pad chord (rich 4-note harmony)
  function playPadChord(time, midiNotes, dur, vol = 0.065) {
    const perNote = vol / midiNotes.length;
    for (const m of midiNotes) {
      const freq = midiToFreq(m);
      for (const detune of [-6, 6]) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(detune, time);
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.linearRampToValueAtTime(perNote, time + Math.min(0.28, dur * 0.22));
        gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
        osc.connect(gain);
        gain.connect(musicFilter);
        if (musicDelaySend) gain.connect(musicDelaySend);
        osc.start(time);
        osc.stop(time + dur + 0.03);
      }
    }
  }

  // Clean, punchy warm sub-bass (sine + soft triangle harmonics)
  function playWarmBass(time, midi, dur, vol = 0.22) {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    const sub = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    sub.type = "sine";
    osc.frequency.setValueAtTime(freq, time);
    sub.frequency.setValueAtTime(freq * 0.5, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    sub.connect(gain);
    gain.connect(musicFilter);
    osc.start(time);
    sub.start(time);
    osc.stop(time + dur + 0.02);
    sub.stop(time + dur + 0.02);
  }

  // Shimmering crystal bell / lyrical synth lead routed through Echo Bus
  function playLeadPluck(time, midi, dur, vol = 0.11, bright = false) {
    const freq = midiToFreq(midi);
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc1.type = bright ? "triangle" : "sine";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);
    const overGain = audioCtx.createGain();
    overGain.gain.setValueAtTime(bright ? 0.28 : 0.16, time);
    overGain.gain.exponentialRampToValueAtTime(0.001, time + Math.min(0.18, dur * 0.5));
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc1.connect(gain);
    osc2.connect(overGain);
    overGain.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.03);
    osc2.stop(time + dur + 0.03);
  }

  // Classic Synthwave note helper (preserves original Orbit Dodge synthwave groove!)
  function playClassicNote(time, freq, dur, type, vol) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(musicFilter);
    osc.start(time);
    osc.stop(time + dur + 0.01);
  }

  // Shimmering electric-piano / harp note for Celestial Piano
  function playHarpNote(time, midi, dur, vol = 0.075) {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    const harm = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const hGain = audioCtx.createGain();
    osc.type = "sine";
    harm.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);
    harm.frequency.setValueAtTime(freq * 3, time);
    hGain.gain.setValueAtTime(0.12, time);
    hGain.gain.exponentialRampToValueAtTime(0.001, time + Math.min(0.14, dur * 0.4));
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0007, time + dur);
    osc.connect(gain);
    harm.connect(hGain);
    hGain.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc.start(time);
    harm.start(time);
    osc.stop(time + dur + 0.03);
    harm.stop(time + dur + 0.03);
  }

  // Supersaw-style lush anthem chord for Hyperion Pulse
  function playAnthemChord(time, midiNotes, dur, vol = 0.08) {
    const perNote = vol / midiNotes.length;
    for (const m of midiNotes) {
      const freq = midiToFreq(m);
      for (const det of [-9, 0, 9]) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(det, time);
        gain.gain.setValueAtTime(0.0005, time);
        gain.gain.linearRampToValueAtTime(perNote * 0.42, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
        osc.connect(gain);
        gain.connect(musicFilter);
        if (musicDelaySend) gain.connect(musicDelaySend);
        osc.start(time);
        osc.stop(time + dur + 0.03);
      }
    }
  }

  // Metallic FM Cowbell Synth for Cosmic Phonk tracks
  function playPhonkBell(time, midi, dur, vol = 0.095) {
    const freq = midiToFreq(midi);
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const bp = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    osc1.type = "square";
    osc2.type = "square";
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.482, time);
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(freq * 2.1, time);
    bp.Q.value = 2.4;
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc1.connect(bp);
    osc2.connect(bp);
    bp.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.02);
    osc2.stop(time + dur + 0.02);
  }

  // Crisp Retro 8-Bit / 16-Bit Chiptune Pulse Lead & Arpeggio
  function playChipNote(time, midi, dur, vol = 0.085, wave = "square") {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc.start(time);
    osc.stop(time + dur + 0.015);
  }

  // Deep Detuned Reese / 808 Sub-Bass for DnB & Phonk
  function playReeseBass(time, midi, dur, vol = 0.16) {
    const freq = midiToFreq(midi);
    const gain = audioCtx.createGain();
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    for (const det of [-14, 14]) {
      const osc = audioCtx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime(det, time);
      osc.connect(lp);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }
    lp.connect(gain);
    gain.connect(musicFilter);
  }

  // Japanese Cosmic Koto Pluck (bright resonant string sweep + subtle pitch inflection)
  function playKotoPluck(time, midi, dur, vol = 0.095) {
    const freq = midiToFreq(midi);
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const lp = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq * 1.012, time);
    osc1.frequency.exponentialRampToValueAtTime(freq, time + 0.045);
    osc2.frequency.setValueAtTime(freq * 2, time);
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3400, time);
    lp.frequency.exponentialRampToValueAtTime(750, time + Math.min(dur, 0.45));
    lp.Q.value = 3.2;
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc1.connect(lp);
    osc2.connect(lp);
    lp.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.03);
    osc2.stop(time + dur + 0.03);
  }

  // Ethereal Shakuhachi-style Cosmic Flute with gentle vibrato
  function playFluteNote(time, midi, dur, vol = 0.085) {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(5.2, time);
    lfoGain.gain.setValueAtTime(freq * 0.01, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + Math.min(0.09, dur * 0.28));
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc.start(time);
    lfo.start(time);
    osc.stop(time + dur + 0.03);
    lfo.stop(time + dur + 0.03);
  }

  // Expressive Middle-Eastern Oud / Sitar Resonator Pluck
  function playOudPluck(time, midi, dur, vol = 0.095) {
    const freq = midiToFreq(midi);
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const bp = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 0.5, time);
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(Math.min(2600, freq * 2.2), time);
    bp.Q.value = 1.6;
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc1.connect(bp);
    bp.connect(gain);
    osc2.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.03);
    osc2.stop(time + dur + 0.03);
  }

  // Crystalline Glass Celesta / Music Box for 3/4 Waltz
  function playMusicBox(time, midi, dur, vol = 0.082) {
    const freq = midiToFreq(midi);
    const fund = audioCtx.createOscillator();
    const bell = audioCtx.createOscillator();
    const bellGain = audioCtx.createGain();
    const gain = audioCtx.createGain();
    fund.type = "sine";
    bell.type = "sine";
    fund.frequency.setValueAtTime(freq, time);
    bell.frequency.setValueAtTime(freq * 2.756, time);
    bellGain.gain.setValueAtTime(0.24, time);
    bellGain.gain.exponentialRampToValueAtTime(0.0008, time + Math.min(0.16, dur * 0.38));
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0007, time + dur);
    fund.connect(gain);
    bell.connect(bellGain);
    bellGain.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    fund.start(time);
    bell.start(time);
    fund.stop(time + dur + 0.03);
    bell.stop(time + dur + 0.03);
  }

  // Expressive Bowed Cosmic Cello / Violin String
  function playBowedString(time, midi, dur, vol = 0.08) {
    const freq = midiToFreq(midi);
    const lp = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(650, time);
    lp.frequency.linearRampToValueAtTime(1650, time + Math.min(0.22, dur * 0.35));
    lp.frequency.exponentialRampToValueAtTime(520, time + dur);
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + Math.min(0.16, dur * 0.3));
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    for (const det of [-5, 5]) {
      const osc = audioCtx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime(det, time);
      osc.connect(lp);
      osc.start(time);
      osc.stop(time + dur + 0.03);
    }
    lp.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
  }

  // Woody Glass Cosmic Marimba / Kalimba
  function playMarimba(time, midi, dur, vol = 0.105) {
    const freq = midiToFreq(midi);
    const osc = audioCtx.createOscillator();
    const over = audioCtx.createOscillator();
    const oGain = audioCtx.createGain();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    over.type = "sine";
    osc.frequency.setValueAtTime(freq, time);
    over.frequency.setValueAtTime(freq * 4, time);
    oGain.gain.setValueAtTime(0.22, time);
    oGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.055);
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc.connect(gain);
    over.connect(oGain);
    oGain.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc.start(time);
    over.start(time);
    osc.stop(time + dur + 0.02);
    over.stop(time + dur + 0.02);
  }

  // Ethereal Vowel-Formant Vocal Choir Pad
  function playChoirPad(time, midiNotes, dur, vol = 0.072) {
    const perNote = vol / midiNotes.length;
    const formant = audioCtx.createBiquadFilter();
    formant.type = "bandpass";
    formant.frequency.setValueAtTime(880, time);
    formant.Q.value = 1.8;
    formant.connect(musicFilter);
    if (musicDelaySend) formant.connect(musicDelaySend);
    for (const m of midiNotes) {
      const freq = midiToFreq(m);
      for (const det of [-7, 7]) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(det, time);
        gain.gain.setValueAtTime(0.0005, time);
        gain.gain.linearRampToValueAtTime(perNote, time + Math.min(0.32, dur * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0007, time + dur);
        osc.connect(gain);
        gain.connect(formant);
        osc.start(time);
        osc.stop(time + dur + 0.03);
      }
    }
  }

  // Cinematic Hybrid Brass Swell for Cyber Symphony
  function playBrassSwell(time, midiNotes, dur, vol = 0.078) {
    const perNote = vol / midiNotes.length;
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(320, time);
    lp.frequency.exponentialRampToValueAtTime(2100, time + Math.min(0.28, dur * 0.3));
    lp.frequency.exponentialRampToValueAtTime(680, time + dur);
    lp.connect(musicFilter);
    if (musicDelaySend) lp.connect(musicDelaySend);
    for (const m of midiNotes) {
      const freq = midiToFreq(m);
      for (const det of [-6, 6]) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(det, time);
        gain.gain.setValueAtTime(0.0005, time);
        gain.gain.linearRampToValueAtTime(perNote * 0.6, time + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
        osc.connect(gain);
        gain.connect(lp);
        osc.start(time);
        osc.stop(time + dur + 0.03);
      }
    }
  }

  // Warm Spanish Nylon Acoustic Guitar Pluck
  function playNylonGuitar(time, midi, dur, vol = 0.095) {
    const freq = midiToFreq(midi);
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const lp = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1950, time);
    lp.frequency.exponentialRampToValueAtTime(620, time + Math.min(dur, 0.4));
    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(vol, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc1.connect(lp);
    osc2.connect(lp);
    lp.connect(gain);
    gain.connect(musicFilter);
    if (musicDelaySend) gain.connect(musicDelaySend);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.02);
    osc2.stop(time + dur + 0.02);
  }

  // Deep Cinematic Taiko / Darbuka Doum Drum
  function playTaikoDrum(time, pitch = 94, vol = 0.34) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(32, pitch * 0.42), time + 0.22);
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.26);
    osc.connect(gain);
    gain.connect(musicFilter);
    osc.start(time);
    osc.stop(time + 0.27);
  }

  // Crisp World Percussion Tick (Darbuka Tak / Spanish Castanet / Shaker)
  function playPercTick(time, freq = 2400, vol = 0.075) {
    if (!noiseBuffer) return;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = freq;
    bp.Q.value = 3.6;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(musicFilter);
    src.start(time);
    src.stop(time + 0.05);
  }

  const CLASSIC_MINOR_SCALE = [0, 2, 3, 5, 7, 10, 12, 15];
  const CLASSIC_BASS_PATTERN = [0, 0, 0, 0, 3, 3, 5, 5, 0, 0, 7, 7, 5, 5, 3, 2];
  const CLASSIC_ARP_PATTERN = [0, 2, 4, 6, 4, 2, 5, 4, 0, 2, 4, 7, 6, 4, 3, 2];

  // 17-Track Original Soundtrack (3 Procedural Synth Originals + 14 Compressed MP3 Soundtracks)
  const MUSIC_TRACKS = [
    {
      name: "TITAN REQUIEM",
      engine: "lush",
      bpm: 132,
      chords: [[48, 51, 55, 60], [44, 48, 51, 55], [51, 55, 58, 63], [43, 47, 50, 55]],
      bass: [36, 32, 39, 31],
      melodyA: [72, null, 75, null, 79, null, 75, 74, 72, null, 70, null, 72, null, null, null,
                75, null, 79, null, 80, null, 79, 75, 74, null, 71, null, 74, null, null, null],
      melodyB: [84, null, 82, 80, 79, null, 75, null, 80, null, 79, null, 75, null, 74, null,
                79, null, 75, null, 74, 72, 71, null, 72, null, 74, null, 75, null, null, null],
    },
    {
      name: "VOID TRANCE",
      engine: "trance",
      bpm: 138,
      chords: [[54, 57, 61, 66], [52, 56, 59, 64], [50, 54, 57, 62], [49, 52, 56, 61]],
      bass: [42, 40, 38, 37],
      melodyA: [78, null, 81, null, 85, null, 83, 81, 78, null, 76, null, 78, null, null, null,
                74, null, 78, null, 81, null, 80, 78, 76, null, 73, null, 76, null, null, null],
      melodyB: [85, null, 83, 81, 85, null, 88, null, 90, null, 88, 85, 83, null, 81, null,
                85, null, 81, null, 78, null, 81, 83, 80, null, 76, null, 78, null, null, null],
    },
    {
      name: "DUNE MIRAGE",
      engine: "arabesque",
      bpm: 118,
      // Hijaz / Phrygian Dominant Cosmic Scale (E - F - G# - A - B - C - D)
      chords: [[52, 56, 59, 64], [53, 57, 60, 65], [50, 53, 57, 62], [52, 56, 59, 64]],
      bass: [40, 41, 38, 40],
      melodyA: [76, null, 77, 80, 77, null, 76, 74, 76, null, 80, null, 81, null, 80, null,
                77, null, 76, 74, 72, null, 74, 76, 77, 80, 77, 76, 76, null, null, null],
      melodyB: [83, null, 81, 80, 77, null, 80, 81, 83, null, 84, 83, 81, null, 80, null,
                81, null, 80, 77, 76, null, 77, 80, 77, null, 76, 74, 76, null, null, null],
    },
    { name: "CHROME PURSUIT", engine: "audio", src: "./audio/Chrome_Pursuit.mp3" },
    { name: "COLOSSUS AT THE GATE", engine: "audio", src: "./audio/Colossus_at_the_Gate.mp3" },
    { name: "GRAVITY'S GENTLE PULL", engine: "audio", src: "./audio/Gravity_s_Gentle_Pull.mp3" },
    { name: "GRAVITY WELL", engine: "audio", src: "./audio/Gravity_Well.mp3" },
    { name: "MIDNIGHT HYPERDRIVE", engine: "audio", src: "./audio/Midnight_Hyperdrive.mp3" },
    { name: "MIDNIGHT TAQSIM", engine: "audio", src: "./audio/Midnight_Taqsim.mp3" },
    { name: "SAFFRON AND GLASS", engine: "audio", src: "./audio/Saffron_and_Glass.mp3" },
    { name: "SEVEN GATES OF GLASS", engine: "audio", src: "./audio/Seven_Gates_of_Glass.mp3" },
    { name: "TERMINAL RAIN", engine: "audio", src: "./audio/Terminal_Rain.mp3" },
    { name: "TWO MOONS APART", engine: "audio", src: "./audio/Two_Moons_Apart.mp3" },
    { name: "A THRONE OF COLD BRASS", engine: "audio", src: "./audio/A_Throne_of_Cold_Brass.mp3" },
    { name: "OBSIDIAN CHOIR", engine: "audio", src: "./audio/Obsidian_Choir.mp3" },
    { name: "MIRAGE PULSE", engine: "audio", src: "./audio/Mirage_Pulse.mp3" },
    { name: "HYPER OVERDRIVE", engine: "audio", src: "./audio/Hyper_Overdrive.mp3" },
  ];

  let activeTrackIndex = Math.floor(Math.random() * MUSIC_TRACKS.length);
  let recentTrackIndices = [activeTrackIndex];
  let trackRotateTimer = 105;
  let trackTransitioning = false;
  let trackTransitionTimer = null;
  let trackFadeInUntil = 0;

  function syncAudioTrack(forceRestart = false) {
    if (!musicAudioEl) return;
    const track = MUSIC_TRACKS[activeTrackIndex] || MUSIC_TRACKS[0];
    if (track.engine !== "audio") {
      if (!musicAudioEl.paused) musicAudioEl.pause();
      currentAudioSrc = "";
      return;
    }
    if (!musicEnabled || state === "PAUSED" || !audioCtx || audioCtx.state !== "running") {
      if (!musicAudioEl.paused) musicAudioEl.pause();
      return;
    }
    if (currentAudioSrc !== track.src || forceRestart) {
      currentAudioSrc = track.src;
      musicAudioEl.src = track.src;
      musicAudioEl.currentTime = 0;
    }
    if (musicAudioEl.paused) {
      musicAudioEl.play().catch(() => {});
    }
  }

  function getNextTrackRotateInterval() {
    // Procedural synth tracks play a full ~95–115s run before rotating; MP3 tracks play 100% full until 'ended'
    return 95 + Math.random() * 20;
  }

  function pickRandomTrack(announce = false, isLiveSwitch = false) {
    const pool = [];
    for (let i = 0; i < MUSIC_TRACKS.length; i++) {
      if (!recentTrackIndices.includes(i)) pool.push(i);
    }
    let next;
    if (pool.length > 0) {
      next = pool[Math.floor(Math.random() * pool.length)];
    } else {
      next = Math.floor(Math.random() * MUSIC_TRACKS.length);
      if (MUSIC_TRACKS.length > 1 && next === activeTrackIndex) {
        next = (next + 1 + Math.floor(Math.random() * (MUSIC_TRACKS.length - 1))) % MUSIC_TRACKS.length;
      }
      recentTrackIndices = [];
    }
    recentTrackIndices.push(next);
    if (recentTrackIndices.length > Math.min(8, MUSIC_TRACKS.length - 1)) {
      recentTrackIndices.shift();
    }

    // Smooth cinematic crossfade: fade out current track -> brief echo tail -> crisp fade in
    if (isLiveSwitch && audioCtx && musicMaster && audioCtx.state === "running" && musicEnabled) {
      if (trackTransitionTimer) clearTimeout(trackTransitionTimer);
      trackTransitioning = true;
      const now = audioCtx.currentTime;
      musicMaster.gain.cancelScheduledValues(now);
      musicMaster.gain.setTargetAtTime(0.0008, now, 0.16);
      lastTargetGain = 0.0008;
      trackTransitionTimer = setTimeout(() => {
        trackTransitionTimer = null;
        activeTrackIndex = next;
        musicStep = 0;
        trackTransitioning = false;
        if (audioCtx) {
          const tNow = audioCtx.currentTime;
          musicNextTime = tNow + 0.05;
          trackFadeInUntil = tNow + 0.9;
          lastTargetGain = -1;
        }
        syncAudioTrack(true);
        if (announce && musicEnabled) {
          showToast("♪ NEXT TRACK", MUSIC_TRACKS[activeTrackIndex].name);
        }
      }, 620);
      return;
    }

    if (trackTransitionTimer) {
      clearTimeout(trackTransitionTimer);
      trackTransitionTimer = null;
    }
    trackTransitioning = false;
    activeTrackIndex = next;
    musicStep = 0;
    syncAudioTrack(true);

    if (announce && musicEnabled) {
      showToast(isLiveSwitch ? "♪ NEXT TRACK" : "♪ NOW PLAYING", MUSIC_TRACKS[activeTrackIndex].name);
    }
  }

  function scheduleMusic() {
    if (!audioCtx || audioCtx.state !== "running") return;
    if (trackTransitioning) {
      musicNextTime = audioCtx.currentTime + 0.06;
      return;
    }

    const track = MUSIC_TRACKS[activeTrackIndex] || MUSIC_TRACKS[0];
    const eng = track.engine;
    const isAudio = eng === "audio";
    const isClassic = eng === "classic";
    const targetGain = !musicEnabled
      ? 0
      : state === "PLAYING"
      ? isAudio ? 0.42 : (isClassic || eng === "chiptune" ? 0.25 : 0.3)
      : state === "MENU"
      ? isAudio ? 0.24 : (isClassic ? 0.1 : 0.16)
      : state === "PAUSED" || state === "GAME_OVER"
      ? isAudio ? 0.1 : 0.08
      : 0.06;
    const targetCutoff =
      state === "PAUSED" || state === "GAME_OVER"
        ? isAudio ? 680 : 560
        : state !== "PLAYING"
        ? isAudio ? 2600 : (isClassic ? 880 : 1550)
        : slowmoTimer > 0
        ? isAudio ? 650 : 480
        : isAudio
        ? 18000
        : overdriveTimer > 0 || bossActive || isTitanBattle()
        ? 5200
        : eng === "lofi"
        ? 1750
        : isClassic ? 2250 : 3100;
    const now = audioCtx.currentTime;
    const effectiveGain = now < victoryDuckUntil ? targetGain * 0.22 : targetGain;
    const gainTau = now < victoryDuckUntil ? 0.06 : now < trackFadeInUntil ? 0.26 : 0.12;
    if (Math.abs(effectiveGain - lastTargetGain) > 0.002) {
      musicMaster.gain.setTargetAtTime(effectiveGain, now, gainTau);
      lastTargetGain = effectiveGain;
    }
    if (Math.abs(targetCutoff - lastTargetCutoff) > 5) {
      musicFilter.frequency.setTargetAtTime(targetCutoff, now, 0.11);
      lastTargetCutoff = targetCutoff;
    }

    syncAudioTrack(false);

    if (!musicEnabled || state === "PAUSED" || isAudio) {
      musicNextTime = now + 0.06;
      return;
    }

    const sector = SECTORS[currentSectorIndex];
    const baseBpm = isClassic ? sector.bpm : track.bpm;
    const effectiveBpm =
      baseBpm * (overdriveTimer > 0 ? 1.09 : slowmoTimer > 0 ? 0.72 : 1);
    const stepDur = Math.max(0.05, 60 / effectiveBpm / 4);
    const nextDelay = stepDur * 3;
    if (musicDelay && Math.abs(nextDelay - lastDelayTime) > 0.005) {
      musicDelay.delayTime.setTargetAtTime(nextDelay, now, 0.12);
      lastDelayTime = nextDelay;
    }

    if (musicNextTime < now - 0.15 || !Number.isFinite(musicNextTime)) {
      musicNextTime = now + 0.03;
    }

    let scheduled = 0;
    while (musicNextTime < now + 0.14 && scheduled < 4) {
      scheduled++;
      if (isClassic) {
        const step = musicStep % 16;
        const root = sector.rootMidi;
        if (state === "PLAYING") {
          if (step % 4 === 0) {
            playMusicKick(musicNextTime);
            beatPulse = 1;
          }
          if (step % 2 === 1 || overdriveTimer > 0 || bossActive) {
            playMusicHat(musicNextTime, step % 4 === 2);
          }
          const bassDegree = CLASSIC_BASS_PATTERN[step];
          const bassFreq = midiToFreq(root - 12 + CLASSIC_MINOR_SCALE[bassDegree % CLASSIC_MINOR_SCALE.length]);
          playClassicNote(musicNextTime, bassFreq, stepDur * 0.9, "sawtooth", 0.16);
        }
        if (state === "PLAYING" || step % 2 === 0) {
          const arpDegree = CLASSIC_ARP_PATTERN[step];
          const octaveLift = overdriveTimer > 0 ? 12 : 0;
          const arpFreq = midiToFreq(
            root + 12 + octaveLift + CLASSIC_MINOR_SCALE[arpDegree % CLASSIC_MINOR_SCALE.length]
          );
          playClassicNote(
            musicNextTime,
            arpFreq,
            stepDur * (state === "PLAYING" ? 0.85 : 1.5),
            overdriveTimer > 0 ? "square" : "triangle",
            state === "PLAYING" ? 0.11 : 0.08
          );
        }
      } else if (eng === "waltz") {
        // True 3/4 Cosmic Glass Waltz (12 steps per bar, 96 steps per full A/B cycle!)
        const waltzBar = Math.floor(musicStep / 12) % 4;
        const waltzStep = musicStep % 12;
        const isBSection = musicStep >= 48;
        const chord = track.chords[waltzBar];
        const bassMidi = track.bass[waltzBar];

        // Beat 1: deep bowed cello bass + gentle pulse; Beats 2 & 3: graceful waltz harp accompaniment
        if (waltzStep === 0) {
          playBowedString(musicNextTime, bassMidi + 12, stepDur * 10.5, state === "PLAYING" ? 0.085 : 0.065);
          if (state === "PLAYING") {
            playTaikoDrum(musicNextTime, 78, 0.24);
            beatPulse = 0.9;
          }
        } else if (waltzStep === 4 || waltzStep === 8) {
          playHarpNote(musicNextTime, chord[waltzStep === 4 ? 1 : 2], stepDur * 3.8, 0.055);
          playHarpNote(musicNextTime, chord[3], stepDur * 3.8, 0.045);
          if (state === "PLAYING") {
            playPercTick(musicNextTime, 3800, 0.035);
          }
        }

        // Sparkling Glass Music Box Melody in 3/4 time
        if (waltzStep % 2 === 0) {
          const melIdx = (waltzBar * 6 + waltzStep / 2) % 24;
          const melArr = isBSection ? track.melodyB : track.melodyA;
          const noteMidi = melArr[melIdx];
          if (noteMidi !== null && noteMidi !== undefined) {
            const lift = overdriveTimer > 0 ? 12 : 0;
            playMusicBox(musicNextTime, noteMidi + lift, stepDur * 5.2, state === "PLAYING" ? 0.105 : 0.08);
          }
        }
      } else {
        const barInCycle = Math.floor(musicStep / 16) % 4;
        const stepInBar = musicStep % 16;
        const isBSection = musicStep >= 64;
        const chord = track.chords[barInCycle];
        const bassMidi = track.bass[barInCycle];

        // --- Chords & Harmonic Pads ---
        if (stepInBar === 0) {
          if ((eng === "anthem" || eng === "trance") && state === "PLAYING") {
            playAnthemChord(musicNextTime, chord, stepDur * 8.0, eng === "trance" ? 0.068 : 0.075);
          } else if (eng === "orchestral") {
            playBrassSwell(musicNextTime, chord, stepDur * 14.5, state === "PLAYING" ? 0.085 : 0.06);
            playChoirPad(musicNextTime, chord.map((n) => n + 12), stepDur * 16.0, 0.062);
          } else if (eng === "marimba") {
            playChoirPad(musicNextTime, chord, stepDur * 16.5, state === "PLAYING" ? 0.072 : 0.065);
          } else if (eng === "chiptune") {
            playChipNote(musicNextTime, chord[0], stepDur * 6, 0.045, "triangle");
          } else if (eng === "guitar") {
            // Warm Spanish nylon chord strum on bar start
            chord.forEach((n, idx) => playNylonGuitar(musicNextTime + idx * 0.022, n, stepDur * 7.5, 0.055));
          } else {
            playPadChord(musicNextTime, chord, stepDur * 16.5, state === "PLAYING" ? 0.085 : 0.095);
          }
        }
        if ((eng === "anthem" || eng === "trance") && stepInBar === 8 && state === "PLAYING") {
          playAnthemChord(musicNextTime, chord, stepDur * 7.5, 0.065);
        }
        if (eng === "guitar" && (stepInBar === 6 || stepInBar === 12)) {
          // Flamenco rasgueado offbeat chord accent
          chord.forEach((n, idx) => playNylonGuitar(musicNextTime + idx * 0.016, n, stepDur * 4.5, 0.048));
        }

        // --- Arpeggios / Counter-Textures ---
        if (eng === "celestial" || eng === "lofi") {
          const harpIdx = [0, 1, 2, 3, 2, 1, 3, 2][stepInBar % 8];
          const harpNote = chord[harpIdx] + (stepInBar >= 8 && eng === "celestial" ? 12 : 0);
          if (eng === "celestial" ? (state === "PLAYING" || stepInBar % 2 === 0) : stepInBar % 4 === 0) {
            playHarpNote(musicNextTime, harpNote, stepDur * 3.6, state === "PLAYING" ? 0.062 : 0.048);
          }
        } else if (eng === "koto") {
          // Plucked Koto pentatonic shimmer arpeggio
          if (stepInBar % 2 === 0) {
            const kNote = chord[[0, 2, 1, 3, 2, 3, 1, 2][(stepInBar / 2) % 8]];
            playKotoPluck(musicNextTime, kNote, stepDur * 3.2, state === "PLAYING" ? 0.065 : 0.05);
          }
        } else if (eng === "arabesque") {
          // Hypnotic Oud drone & Hijaz counter-pluck
          if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10 || stepInBar === 14) {
            playOudPluck(musicNextTime, chord[stepInBar === 0 ? 0 : (stepInBar % 3) + 1], stepDur * 3.0, 0.058);
          }
        } else if (eng === "marimba") {
          // Polyrhythmic sunlit marimba droplets
          if (stepInBar % 3 === 0 || stepInBar === 14) {
            const mNote = chord[(stepInBar % 4)] + (stepInBar >= 8 ? 12 : 0);
            playMarimba(musicNextTime, mNote, stepDur * 2.8, 0.068);
          }
        } else if (eng === "orchestral" && state === "PLAYING" && stepInBar % 4 === 0) {
          // Driving staccato orchestral low strings ostinato
          playBowedString(musicNextTime, chord[0], stepDur * 3.2, 0.052);
        } else if (eng === "trance" && state === "PLAYING") {
          const arpNote = chord[stepInBar % 4] + (stepInBar >= 8 ? 12 : 0);
          playLeadPluck(musicNextTime, arpNote, stepDur * 1.15, 0.055, true);
        } else if (eng === "chiptune" && (state === "PLAYING" || stepInBar % 2 === 0)) {
          const chipArp = chord[[0, 1, 2, 3, 2, 1, 3, 2][stepInBar % 8]] + 12;
          playChipNote(musicNextTime, chipArp, stepDur * 0.85, 0.045, "square");
        } else if (stepInBar === 8 && eng !== "phonk" && eng !== "guitar") {
          const bellNote = chord[2] + 12;
          playLeadPluck(musicNextTime, bellNote, stepDur * 5, state === "PLAYING" ? 0.055 : 0.05, false);
        }

        // --- Drums & Bassline per Genre Engine ---
        if (state === "PLAYING") {
          if (eng === "koto") {
            // Ceremonial Taiko drum pulse + delicate wooden clack
            if (stepInBar === 0 || stepInBar === 10) {
              playTaikoDrum(musicNextTime, 88, 0.34);
              beatPulse = 1;
            }
            if (stepInBar === 4 || stepInBar === 12 || stepInBar === 14) {
              playPercTick(musicNextTime, 1900, 0.065);
            }
            if (stepInBar === 0 || stepInBar === 8) {
              playWarmBass(musicNextTime, bassMidi, stepDur * 7.2, 0.18);
            }
          } else if (eng === "arabesque") {
            // Authentic Darbuka Maqsum rhythm (Doum - Tak - - Tak - Doum - - Tak -)
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
              playTaikoDrum(musicNextTime, 102, 0.32);
              beatPulse = 1;
            }
            if (stepInBar === 3 || stepInBar === 8 || stepInBar === 12 || stepInBar === 14) {
              playPercTick(musicNextTime, 3100, 0.08);
            }
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
              playWarmBass(musicNextTime, bassMidi, stepDur * 3.8, 0.19);
            }
          } else if (eng === "marimba") {
            // Soft aquatic sub-kick + gentle tropical shaker
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 12) {
              playTaikoDrum(musicNextTime, 76, 0.25);
              beatPulse = 0.85;
            }
            if (stepInBar % 2 === 1) {
              playPercTick(musicNextTime, 4800, stepInBar % 4 === 3 ? 0.055 : 0.03);
            }
            if (stepInBar === 0 || stepInBar === 8) {
              playWarmBass(musicNextTime, bassMidi, stepDur * 6.8, 0.17);
            }
          } else if (eng === "orchestral") {
            // Thunderous Cinematic War Drums & Timpani
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8) {
              playTaikoDrum(musicNextTime, stepInBar === 6 ? 118 : 82, 0.38);
              beatPulse = 1;
            }
            if (stepInBar === 4 || stepInBar === 12 || stepInBar === 14 || stepInBar === 15) {
              playMusicSnare(musicNextTime);
            }
            if (stepInBar === 0 || stepInBar === 8) {
              playReeseBass(musicNextTime, bassMidi, stepDur * 7.5, 0.16);
            }
          } else if (eng === "guitar") {
            // Flamenco Cajon + Castanet Palmas syncopation
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
              playTaikoDrum(musicNextTime, 96, 0.3);
              beatPulse = 0.95;
            }
            if (stepInBar === 3 || stepInBar === 4 || stepInBar === 9 || stepInBar === 12 || stepInBar === 15) {
              playPercTick(musicNextTime, 2750, 0.085);
            }
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
              playNylonGuitar(musicNextTime, bassMidi + 12, stepDur * 3.5, 0.12);
            }
          } else if (eng === "dnb") {
            // Fast Liquid DnB two-step breakbeat
            if (stepInBar === 0 || stepInBar === 10) {
              playMusicKick(musicNextTime);
              beatPulse = 1;
            }
            if (stepInBar === 4 || stepInBar === 12) {
              playMusicSnare(musicNextTime);
            }
            if (stepInBar % 2 === 0 || stepInBar === 7 || stepInBar === 15) {
              playMusicHat(musicNextTime, stepInBar % 4 === 2);
            }
            if (stepInBar === 0 || stepInBar === 10) {
              playReeseBass(musicNextTime, bassMidi, stepDur * (stepInBar === 0 ? 9.5 : 5.5), 0.17);
            }
          } else if (eng === "phonk") {
            // Hard-hitting Cosmic Phonk / Drift 808 groove
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
              playMusicKick(musicNextTime);
              beatPulse = 1;
            }
            if (stepInBar === 4 || stepInBar === 12) {
              playMusicSnare(musicNextTime);
            }
            if (stepInBar % 2 === 1 || stepInBar === 14 || stepInBar === 15) {
              playMusicHat(musicNextTime, stepInBar === 14);
            }
            if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
              playReeseBass(musicNextTime, bassMidi, stepDur * 3.8, 0.2);
            }
          } else if (eng === "trance") {
            // Four-on-the-floor + rolling 16th-note offbeat trance bass
            if (stepInBar % 4 === 0) {
              playMusicKick(musicNextTime);
              beatPulse = 1;
            }
            if (stepInBar % 4 === 2) {
              playMusicHat(musicNextTime, true);
            } else if (stepInBar % 2 === 1) {
              playMusicHat(musicNextTime, false);
            }
            if (stepInBar % 4 !== 0) {
              const oct = stepInBar % 4 === 2 ? 12 : 0;
              playWarmBass(musicNextTime, bassMidi + oct, stepDur * 0.9, 0.18);
            }
          } else if (eng === "lofi") {
            // Laid-back boom-bap cosmic groove
            if (stepInBar === 0 || stepInBar === 7 || stepInBar === 10) {
              playMusicKick(musicNextTime);
              beatPulse = 0.85;
            }
            if (stepInBar === 4 || stepInBar === 12) {
              playMusicSnare(musicNextTime);
            }
            if (stepInBar % 2 === 0) {
              playMusicHat(musicNextTime, stepInBar % 4 === 2);
            }
            if (stepInBar === 0 || stepInBar === 8) {
              playWarmBass(musicNextTime, bassMidi, stepDur * 6.5, 0.19);
            }
          } else if (eng === "chiptune") {
            // Energetic 16-bit Arcade Boss Rush rhythm
            if (stepInBar % 4 === 0 || stepInBar === 14) {
              playMusicKick(musicNextTime);
              beatPulse = 1;
            }
            if (stepInBar === 4 || stepInBar === 12) {
              playMusicSnare(musicNextTime);
            }
            if (stepInBar % 2 === 1) {
              playMusicHat(musicNextTime, stepInBar % 4 === 3);
            }
            if (stepInBar % 2 === 0) {
              const oct = stepInBar % 4 === 2 ? 12 : 0;
              playChipNote(musicNextTime, bassMidi + oct, stepDur * 1.4, 0.14, "triangle");
            }
          } else {
            // Default lush / celestial / anthem electronic groove
            if (stepInBar % 4 === 0) {
              playMusicKick(musicNextTime);
              beatPulse = 1;
            }
            if (stepInBar === 4 || stepInBar === 12) {
              playMusicSnare(musicNextTime);
            }
            if (stepInBar % 2 === 1 || (overdriveTimer > 0 && stepInBar % 2 === 0)) {
              playMusicHat(musicNextTime, stepInBar % 4 === 2);
            }
            if (stepInBar % 2 === 0) {
              const octBounce = stepInBar % 4 === 2 ? 12 : 0;
              playWarmBass(musicNextTime, bassMidi + octBounce, stepDur * 1.65, octBounce ? 0.14 : 0.21);
            }
          }
        }

        // --- Main Melody ---
        if (stepInBar % 2 === 0) {
          const melIdx = (barInCycle * 8 + stepInBar / 2) % 32;
          const melArr = isBSection ? track.melodyB : track.melodyA;
          const noteMidi = melArr[melIdx];
          if (noteMidi !== null && noteMidi !== undefined) {
            const lift = overdriveTimer > 0 ? 12 : 0;
            if (eng === "koto") {
              playFluteNote(musicNextTime, noteMidi + lift, stepDur * 4.2, state === "PLAYING" ? 0.1 : 0.075);
            } else if (eng === "arabesque") {
              playOudPluck(musicNextTime, noteMidi + lift, stepDur * 3.0, state === "PLAYING" ? 0.11 : 0.085);
            } else if (eng === "marimba") {
              playMarimba(musicNextTime, noteMidi + lift, stepDur * 3.4, state === "PLAYING" ? 0.12 : 0.09);
            } else if (eng === "orchestral") {
              playBowedString(musicNextTime, noteMidi + lift, stepDur * 4.6, state === "PLAYING" ? 0.095 : 0.072);
            } else if (eng === "guitar") {
              playNylonGuitar(musicNextTime, noteMidi + lift, stepDur * 2.8, state === "PLAYING" ? 0.115 : 0.085);
            } else if (eng === "celestial" || eng === "lofi") {
              playHarpNote(musicNextTime, noteMidi + lift, stepDur * 4.5, state === "PLAYING" ? 0.115 : 0.085);
            } else if (eng === "phonk") {
              playPhonkBell(musicNextTime, noteMidi + lift, stepDur * 2.1, state === "PLAYING" ? 0.105 : 0.075);
            } else if (eng === "chiptune") {
              playChipNote(musicNextTime, noteMidi + lift, stepDur * 1.85, state === "PLAYING" ? 0.095 : 0.07, "square");
            } else {
              playLeadPluck(
                musicNextTime,
                noteMidi + lift,
                stepDur * (state === "PLAYING" ? 2.8 : 4.2),
                state === "PLAYING" ? 0.11 : 0.08,
                overdriveTimer > 0 || isBSection || eng === "anthem" || eng === "trance" || eng === "dnb"
              );
            }
          }
        }
      }

      musicNextTime += stepDur;
      musicStep = (musicStep + 1) % (eng === "waltz" ? 96 : 128);
    }
  }

  function playTone(freq, duration, type = "sine", volume = 0.08, slideTo = null, delay = 0) {
    if (!soundEnabled || !audioCtx) return;
    const start = audioCtx.currentTime + delay;
    const safeFreq = Math.max(24, Math.min(440, freq));
    const safeSlide = slideTo ? Math.max(24, Math.min(440, slideTo)) : null;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(safeFreq, start);
    if (safeSlide) {
      osc.frequency.exponentialRampToValueAtTime(safeSlide, start + duration);
    }
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(sfxFilter || audioCtx.destination);
    osc.start(start);
    osc.stop(start + duration);
  }

  const PENTATONIC_SEMITONES = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

  // Warm low octave G3 -> G4 (196Hz - 392Hz max, zero high-pitch notes)
  const KALIMBA_SCALE_HZ = [196.0, 220.0, 246.94, 261.63, 293.66, 329.63, 349.23, 392.0];

  function playSoftTone(freq, duration, volume = 0.1, slideTo = null, delay = 0, attack = 0.005) {
    if (!soundEnabled || !audioCtx) return;
    const start = audioCtx.currentTime + delay;
    const safeFreq = Math.max(24, Math.min(440, freq));
    const safeSlide = slideTo ? Math.max(24, Math.min(440, slideTo)) : null;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(safeFreq, start);
    if (safeSlide) {
      osc.frequency.exponentialRampToValueAtTime(safeSlide, start + duration);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);
    osc.connect(gain);
    gain.connect(sfxFilter || audioCtx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.005);
  }

  function playSwapSound(toOuter) {
    // Warm soft waterdrop bloop (low-mid range)
    const jitter = 0.96 + Math.random() * 0.08;
    const startF = (toOuter ? 185 : 310) * jitter;
    const endF = (toOuter ? 340 : 165) * jitter;
    playSoftTone(startF, 0.095, 0.13, endF, 0, 0.006);
  }

  function playPickupSound(comboCount) {
    // Warm low marimba/kalimba loop (G3 -> G4, max 392Hz) + deep sub-thump on combos
    const idx = Math.max(0, comboCount) % KALIMBA_SCALE_HZ.length;
    const freq = KALIMBA_SCALE_HZ[idx];
    playSoftTone(freq, 0.24, 0.145, null, 0, 0.005);
    if (comboCount >= 4) {
      playSoftTone(freq * 0.5, 0.16, 0.09, freq * 0.42, 0, 0.004);
    }
    playSoftTone(freq, 0.22, 0.036, null, 0.115, 0.006);
  }

  function playWarpSound() {
    playTone(180, 0.16, "sine", 0.11, 380, 0);
    playTone(320, 0.18, "triangle", 0.09, 210, 0.06);
  }

  function playNearMissSound() {
    const idx = Math.min(runCloseCalls % PENTATONIC_SEMITONES.length, PENTATONIC_SEMITONES.length - 1);
    const f = 196.0 * Math.pow(2, (PENTATONIC_SEMITONES[idx] % 12) / 12);
    playSoftTone(f, 0.11, 0.1, Math.min(420, f * 1.25), 0, 0.005);
    playSoftTone(f * 0.5, 0.12, 0.07, f * 0.45, 0.01, 0.005);
  }

  function playOverdriveSound() {
    playTone(165, 0.14, "sawtooth", 0.08, 220, 0);
    playTone(220, 0.14, "sawtooth", 0.08, 330, 0.08);
    playTone(330, 0.24, "triangle", 0.11, 440, 0.16);
  }

  function playFilteredNoise(duration, volume = 0.09, cutoffHz = 420, delay = 0) {
    if (!soundEnabled || !audioCtx || !noiseBuffer) return;
    const start = audioCtx.currentTime + delay;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(Math.min(750, cutoffHz), start);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);
    src.connect(lp);
    lp.connect(gain);
    gain.connect(sfxFilter || audioCtx.destination);
    src.start(start);
    src.stop(start + duration + 0.01);
  }

  function playSmashSound() {
    // Warm Analog 808 punch + low woodblock knock
    playSoftTone(195, 0.15, 0.17, 74, 0, 0.002);
    playTone(340, 0.06, "triangle", 0.085, 210, 0);
  }

  function playBossShatterSound() {
    playTone(140, 0.35, "sawtooth", 0.14, 48, 0);
    playTone(220, 0.18, "triangle", 0.1, 330, 0.05);
    playTone(294, 0.22, "triangle", 0.11, 440, 0.14);
  }

  function playPowerupSound(type) {
    if (type === "shield") {
      playTone(220, 0.12, "triangle", 0.1, 330, 0);
      playTone(330, 0.18, "sine", 0.1, 420, 0.08);
    } else if (type === "slowmo") {
      playTone(340, 0.28, "sine", 0.1, 175, 0);
    } else {
      playTone(240, 0.12, "triangle", 0.09, 340, 0);
      playTone(320, 0.16, "triangle", 0.09, 420, 0.07);
    }
  }

  function playShieldBreakSound() {
    // Warm Analog 808 deflection thud
    playTone(320, 0.16, "triangle", 0.11, 150, 0);
    playSoftTone(240, 0.14, 0.08, 165, 0.02, 0.004);
  }

  function playMilestoneSound() {
    playTone(220, 0.12, "triangle", 0.09, 220, 0);
    playTone(277, 0.12, "triangle", 0.09, 277, 0.09);
    playTone(330, 0.18, "triangle", 0.1, 420, 0.18);
  }

  function playCrashSound() {
    // Option 4: Warm Analog 808 — deep 808 pitch-drop boom + warm filtered thud
    playSoftTone(160, 0.55, 0.22, 38, 0, 0.003);
    playTone(240, 0.24, "triangle", 0.085, 72, 0);
    playFilteredNoise(0.22, 0.085, 380, 0);
  }

  // --- Viewport & Geometry ---
  let width = 0;
  let height = 0;
  let cx = 0;
  let cy = 0;
  let innerRadius = 90;
  let outerRadius = 148;
  let playerSize = 11;

  const stars = Array.from({ length: 76 }, () => ({
    angle: Math.random() * TWO_PI,
    dist: 0.18 + Math.random() * 0.92,
    r: 0.6 + Math.random() * 1.6,
    a: 0.15 + Math.random() * 0.5,
    speed: 0.02 + Math.random() * 0.05,
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    cx = width / 2;
    cy = height / 2;
    const minDim = Math.min(width, height);
    outerRadius = Math.max(84, Math.min(minDim * 0.415, 252));
    innerRadius = outerRadius * 0.59;
    playerSize = Math.max(10, Math.min(minDim * 0.025, 14));
    if (typeof player !== "undefined" && player) {
      player.radius = laneRadius(player.lane);
      player.twinRadius = laneRadius(player.lane === 0 ? 1 : 0);
    }
    vignetteCanvas = null;
  }

  // --- Game State ---
  let state = "MENU"; // MENU | PLAYING | PAUSED | GAME_OVER | VICTORY_ANIM | VICTORY
  let score = 0;
  let runDustEarned = 0;
  let runCloseCalls = 0;
  let runSmashes = 0;
  let runOrbsCollected = 0;
  let campaignOrbProgress = 0;
  let orbSpawnCounter = 0;
  let coreExploded = false;
  let superOrbsSpawned = 0;
  let screenBlastAlpha = 0;
  let screenBlastRadius = 0;
  let screenBlastColor = "#fde047";
  const victoryAnim = {
    active: false,
    t: 0,
    duration: 2.75,
    fired: false,
    exploded: false,
    anchorX: 0,
    anchorY: 0,
    px: 0,
    py: 0,
    lift: 0,
    crackProg: 0,
    splitGap: 0,
    angle: 0,
    radius: 0,
    scale: 1,
    color: "#38bdf8",
    coreColor: "#e0f2fe",
    stars: [true, false, false],
    leapTrail: [],
    shards: [],
    faults: [],
  };
  const introAnim = {
    active: true,
    t: 0,
    duration: reducedMotion ? 1.4 : 3.15,
    ripped: false,
    exploded: false,
    splitGap: 0,
    crackProg: 0,
    orbX: 0,
    orbY: 0,
    orbAlpha: 0,
    orbScale: 1,
    trail: [],
  };
  const hudEl = document.getElementById("hud");
  function finishIntro() {
    if (!introAnim.active) return;
    introAnim.active = false;
    introAnim.trail = [];
    screenBlastAlpha = 0;
    if (hudEl) hudEl.classList.remove("intro-hidden");
    if (startOverlay) startOverlay.classList.remove("intro-hidden");
  }
  let runOverdrives = 0;
  let runShieldBroken = false;
  let usedRevive = false;
  let nextShieldRegenScore = 999999;
  let nextBossScore = 195;
  let combo = 0;
  let elapsed = 0;
  let hitStopTimer = 0;
  let shakeTime = 0;
  let shakeIntensity = 0;
  let corePulse = 0;
  let coreRot = 0;
  let flipFlash = 0;
  let hueShift = 0;
  let chainSeqId = 1;
  const activeChainRemaining = new Map();

  // Dynamic Background Animation State (10 Living Audio-Reactive Cosmic Biomes)
  const BIOME_NAMES = [
    "DEEP NEBULA",
    "ION STORM",
    "HYPERSPACE WARP",
    "SOLAR ECLIPSE",
    "CYBER TUNNEL",
    "EVENT HORIZON",
    "QUANTUM AURORA",
    "CRYSTAL PRISM",
    "PULSAR FORGE",
    "ASTRAL MATRIX",
  ];
  let bgTime = 0;
  let bgLightning = [];
  let bgLightningTimer = 1.0;
  let bgChromaFlash = 0;
  const accretionParts = Array.from({ length: 48 }, () => ({
    angle: Math.random() * TWO_PI,
    dist: 0.25 + Math.random() * 0.85,
    speed: 0.35 + Math.random() * 0.55,
    size: 1.2 + Math.random() * 2.2,
  }));
  const prismShards = Array.from({ length: 18 }, (_, i) => ({
    angle: (i / 18) * TWO_PI + Math.random() * 0.25,
    dist: 0.42 + Math.random() * 0.55,
    rot: Math.random() * TWO_PI,
    rotSpeed: (Math.random() < 0.5 ? -1 : 1) * (0.28 + Math.random() * 0.55),
    size: 10 + Math.random() * 18,
    hueOffset: (i * 22) % 360,
  }));
  const pulsarEmbers = Array.from({ length: 34 }, () => ({
    angle: Math.random() * TWO_PI,
    dist: 0.2 + Math.random() * 0.85,
    speed: 0.45 + Math.random() * 0.7,
    size: 1.4 + Math.random() * 2.3,
  }));
  const constellationNodes = Array.from({ length: 22 }, (_, i) => ({
    angle: (i / 22) * TWO_PI + (Math.random() - 0.5) * 0.2,
    dist: 0.34 + (i % 4) * 0.18 + Math.random() * 0.08,
    speed: (i % 2 === 0 ? 1 : -1) * (0.04 + Math.random() * 0.06),
    phase: Math.random() * TWO_PI,
  }));

  // Boss Surge State (Classic)
  let bossActive = false;
  let bossTimer = 0;
  let bossOrbsRemaining = 3;
  const BOSS_DURATION = 14.0;

  // TITAN SLAYER & Campaign Boss State
  const HUNTER_MAX_FUEL = 18.0;
  const MAX_PARTICLES = 220;
  const MAX_RING_WAVES = 24;
  const MAX_FLOATERS = 16;
  const MAX_GRAZE_ARCS = 16;
  let vignetteCanvas = null;
  let hudThrottleTimer = 0;
  let victoryStarTimers = [];
  let gameOverOverlayTimer = null;
  let rankUpToastTimer = null;
  let hudCache = {};
  const glowSpriteCache = new Map();

  function getGlowSprite(colorKey) {
    let spr = glowSpriteCache.get(colorKey);
    if (spr) return spr;
    if (glowSpriteCache.size >= 36) {
      const firstKey = glowSpriteCache.keys().next().value;
      glowSpriteCache.delete(firstKey);
    }
    const size = 96;
    const half = size * 0.5;
    spr = document.createElement("canvas");
    spr.width = size;
    spr.height = size;
    const sctx = spr.getContext("2d");
    const isRgbTuple = /^\d+\s*,\s*\d+\s*,\s*\d+$/.test(colorKey);
    const g = sctx.createRadialGradient(half, half, 0, half, half, half);
    if (isRgbTuple) {
      g.addColorStop(0, `rgba(${colorKey}, 1)`);
      g.addColorStop(0.38, `rgba(${colorKey}, 0.42)`);
      g.addColorStop(1, `rgba(${colorKey}, 0)`);
    } else {
      g.addColorStop(0, colorKey);
      g.addColorStop(0.45, colorKey);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
    }
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, size, size);
    if (!isRgbTuple) {
      sctx.globalCompositeOperation = "destination-in";
      const mask = sctx.createRadialGradient(half, half, 0, half, half, half);
      mask.addColorStop(0, "rgba(255,255,255,1)");
      mask.addColorStop(0.32, "rgba(255,255,255,0.55)");
      mask.addColorStop(0.68, "rgba(255,255,255,0.16)");
      mask.addColorStop(1, "rgba(255,255,255,0)");
      sctx.fillStyle = mask;
      sctx.fillRect(0, 0, size, size);
    }
    glowSpriteCache.set(colorKey, spr);
    return spr;
  }

  function clearPendingTimers() {
    for (const id of victoryStarTimers) clearTimeout(id);
    victoryStarTimers = [];
    if (gameOverOverlayTimer) {
      clearTimeout(gameOverOverlayTimer);
      gameOverOverlayTimer = null;
    }
    if (rankUpToastTimer) {
      clearTimeout(rankUpToastTimer);
      rankUpToastTimer = null;
    }
  }

  function setHudText(key, el, val) {
    if (hudCache[key] !== val) {
      hudCache[key] = val;
      el.textContent = val;
    }
  }

  function setHudHidden(key, el, hide) {
    if (hudCache[key] !== hide) {
      hudCache[key] = hide;
      el.classList.toggle("hidden", hide);
    }
  }

  let titanTier = 1;
  let titanName = "TITAN MK.I";
  let titanHp = 100;
  let titanMaxHp = 100;
  let titanCharge = 0;
  let titanLockAngle = Math.PI / 2;
  let titanLockSpan = 0.72;
  let titanBeamTimer = 0;
  let titanBeamFrom = { x: 0, y: 0 };
  let titanKillsThisRun = 0;
  let titanShieldAngle = 0;

  // CHROMA SHATTER State (Randomized High-Contrast Ring Colors + Fixed Non-Color Shapes: Inner ◆ solid, Outer ▲ dashed)
  const CHROMA_PALETTES = [
    [
      { hex: "#22d3ee", rgb: "34, 211, 238", glow: "#06b6d4", core: "#cffafe", name: "CYAN" },
      { hex: "#f472b6", rgb: "244, 114, 182", glow: "#db2777", core: "#fce7f3", name: "MAGENTA" },
    ],
    [
      { hex: "#4ade80", rgb: "74, 222, 128", glow: "#16a34a", core: "#dcfce7", name: "LIME" },
      { hex: "#fb7185", rgb: "251, 113, 133", glow: "#e11d48", core: "#ffe4e6", name: "CORAL" },
    ],
    [
      { hex: "#fde047", rgb: "253, 224, 71", glow: "#ca8a04", core: "#fef9c3", name: "GOLD" },
      { hex: "#a855f7", rgb: "168, 85, 247", glow: "#7e22ce", core: "#f3e8ff", name: "VIOLET" },
    ],
    [
      { hex: "#38bdf8", rgb: "56, 189, 248", glow: "#0284c7", core: "#e0f2fe", name: "AZURE" },
      { hex: "#fb923c", rgb: "251, 146, 60", glow: "#ea580c", core: "#ffedd5", name: "AMBER" },
    ],
    [
      { hex: "#2dd4bf", rgb: "45, 212, 191", glow: "#0d9488", core: "#ccfbf1", name: "MINT" },
      { hex: "#f43f5e", rgb: "244, 63, 94", glow: "#be123c", core: "#ffe4e6", name: "CRIMSON" },
    ],
    [
      { hex: "#818cf8", rgb: "129, 140, 248", glow: "#4f46e5", core: "#e0e7ff", name: "INDIGO" },
      { hex: "#facc15", rgb: "250, 204, 21", glow: "#ca8a04", core: "#fefce8", name: "SOLAR" },
    ],
  ];
  let chromaPaletteIdx = -1;
  const CHROMA_COLORS = [
    { ...CHROMA_PALETTES[0][0], symbol: "◆", ringLabel: "INNER" },
    { ...CHROMA_PALETTES[0][1], symbol: "▲", ringLabel: "OUTER" },
  ];

  function randomizeChromaColors(announce = false) {
    let idx = Math.floor(Math.random() * CHROMA_PALETTES.length);
    if (CHROMA_PALETTES.length > 1 && idx === chromaPaletteIdx) {
      idx = (idx + 1 + Math.floor(Math.random() * (CHROMA_PALETTES.length - 1))) % CHROMA_PALETTES.length;
    }
    chromaPaletteIdx = idx;
    const pair = CHROMA_PALETTES[idx];
    const flip = Math.random() < 0.5;
    const innerCol = flip ? pair[1] : pair[0];
    const outerCol = flip ? pair[0] : pair[1];
    CHROMA_COLORS[0] = { ...innerCol, symbol: "◆", ringLabel: "INNER" };
    CHROMA_COLORS[1] = { ...outerCol, symbol: "▲", ringLabel: "OUTER" };
    if (announce) {
      showToast("◈ CHROMA SHIFT!", `◆ ${innerCol.name} (INNER) · ▲ ${outerCol.name} (OUTER)`);
    }
  }
  let chromaWalls = [];
  let chromaTimer = 0;
  let chromaShatters = 0;
  let chromaLastColor = 0;

  // --- Interactive Skippable First-Run Tutorial (Safe Practice Moment) ---
  let tutorialDone = safeStorageGet(TUTORIAL_KEY, "") === "1";
  let tutorialActive = false;
  let tutorialSwaps = 0;
  let tutorialReadyTimer = 0;

  function isTutorialPracticeActive() {
    return tutorialActive && tutorialReadyTimer <= 0;
  }

  function getTutorialModeGoal() {
    const pm = getActivePlayMode();
    if (pm === "chroma") {
      return `Match ◆ ${CHROMA_COLORS[0].name} (inner) & ▲ ${CHROMA_COLORS[1].name} (outer) walls to shatter them.`;
    }
    if (isTitanBattle()) {
      return "Dodge red hazards to charge 100%, then enter the inner cyan zone to fire.";
    }
    if (pm === "dual") {
      return "One swap moves BOTH linked orbs — keep both clear of red hazards.";
    }
    if (pm === "hunter") {
      return "Swap rings to slam rogue drones for fuel and avoid red mines.";
    }
    if (pm === "rail") {
      return "Jump between the 2 straight rails to dodge incoming hazards and grab gold orbs from the Core!";
    }
    return "Dodge red hazards and grab gold orbs between the inner & outer rings.";
  }

  function renderTutorialBanner() {
    if (!tutorialActive) {
      tutorialBanner.classList.add("hidden");
      tutorialBanner.classList.remove("tutorial-ready");
      return;
    }
    tutorialBanner.classList.remove("hidden");
    if (tutorialReadyTimer > 0) {
      tutorialBanner.classList.add("tutorial-ready");
      tutorialStepTag.textContent = "YOU'VE GOT IT · HAZARDS INCOMING!";
      tutorialGoalText.innerHTML = `${getTutorialModeGoal()}`;
      skipTutorialBtn.classList.add("hidden");
    } else {
      tutorialBanner.classList.remove("tutorial-ready");
      tutorialStepTag.textContent = `SAFE PRACTICE · ${tutorialSwaps}/2 SWAPS`;
      tutorialGoalText.innerHTML = `${getTutorialModeGoal()} <strong>Tap / Click</strong> or press <strong>Space / ↑ ↓</strong> to try swapping.`;
      skipTutorialBtn.classList.remove("hidden");
    }
  }

  function startTutorialIfNeeded() {
    if (tutorialDone) {
      tutorialActive = false;
      tutorialReadyTimer = 0;
      renderTutorialBanner();
      return;
    }
    tutorialActive = true;
    tutorialSwaps = 0;
    tutorialReadyTimer = 0;
    renderTutorialBanner();
  }

  function finishTutorial(skipped = false) {
    tutorialDone = true;
    safeStorageSet(TUTORIAL_KEY, "1");
    if (skipped) {
      tutorialActive = false;
      tutorialReadyTimer = 0;
      renderTutorialBanner();
    } else {
      tutorialReadyTimer = 1.65;
      renderTutorialBanner();
      playTone(260, 0.08, "triangle", 0.07, 330, 0);
      playTone(330, 0.14, "sine", 0.07, 420, 0.07);
    }
    // Give a clean readable grace period before the first hazard arrives
    hazardTimer = Math.max(hazardTimer, 1.35);
    chromaTimer = Math.max(chromaTimer, 1.25);
  }

  function advanceTutorialSwap() {
    if (!isTutorialPracticeActive()) return;
    tutorialSwaps += 1;
    if (tutorialSwaps >= 2) {
      finishTutorial(false);
    } else {
      renderTutorialBanner();
    }
  }

  function hideTutorialBanner() {
    tutorialActive = false;
    tutorialReadyTimer = 0;
    tutorialBanner.classList.add("hidden");
    tutorialBanner.classList.remove("tutorial-ready");
  }

  // ORBIT HUNTER State (Escalating Waves + 7 Drone Classes + Bounty + Hunt Chain + Ace Mini-Boss)
  const DRONE_CLASSES = {
    scout:    { id: "scout",    name: "STRIDER",    color: "#4ade80", glow: "#22c55e", accent: "#22d3ee", fuel: 2.3, bonusPts: 0,  dust: 1, hp: 1, speedMult: 1.0 },
    dasher:   { id: "dasher",   name: "PHANTOM",    color: "#c084fc", glow: "#a855f7", accent: "#f0abfc", fuel: 2.8, bonusPts: 3,  dust: 1, hp: 1, speedMult: 1.24 },
    bomber:   { id: "bomber",   name: "MORTAR",     color: "#fb923c", glow: "#f97316", accent: "#fde047", fuel: 3.0, bonusPts: 4,  dust: 1, hp: 1, speedMult: 0.84 },
    aegis:    { id: "aegis",    name: "AEGIS",      color: "#fde047", glow: "#eab308", accent: "#38bdf8", fuel: 3.8, bonusPts: 10, dust: 2, hp: 2, speedMult: 0.94 },
    siphon:   { id: "siphon",   name: "SIPHON",     color: "#fb7185", glow: "#e11d48", accent: "#fda4af", fuel: 3.6, bonusPts: 7,  dust: 2, hp: 1, speedMult: 0.92 },
    splitter: { id: "splitter", name: "SPLITTER",   color: "#2dd4bf", glow: "#14b8a6", accent: "#a5f3fc", fuel: 2.2, bonusPts: 5,  dust: 1, hp: 1, speedMult: 0.96 },
    spark:    { id: "spark",    name: "MINI-SPARK", color: "#67e8f9", glow: "#06b6d4", accent: "#ecfeff", fuel: 1.4, bonusPts: 2,  dust: 1, hp: 1, speedMult: 1.32 },
    ace:      { id: "ace",      name: "ACE BOSS",   color: "#facc15", glow: "#f59e0b", accent: "#f43f5e", fuel: 6.5, bonusPts: 35, dust: 5, hp: 3, speedMult: 1.08 },
  };
  let hunterFuel = 14.0;
  let hunterSurge = 0;
  let hunterWave = 1;
  let hunterWaveKills = 0;
  let hunterWaveTarget = 4;
  let hunterChain = 0;
  let hunterChainTimer = 0;
  let hunterBountyClaimedWave = 0;
  let drones = [];
  let mines = [];

  function isTitanBattle() {
    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    if (currentMode === "titan") return true;
    if (activeLvl) {
      return campaignPlayMode === "titan" || (campaignPlayMode === "classic" && activeLvl.isBoss);
    }
    return false;
  }

  function getBiomeIndex() {
    if (state === "MENU") return menuPreviewBiome;
    if (currentMode === "campaign") {
      return CAMPAIGN_LEVELS[activeCampaignLevelIndex]?.biome || 0;
    }
    if (currentMode === "titan") {
      const seq = [1, 3, 8, 5, 7, 4, 6, 9, 2, 0];
      return seq[(Math.max(1, titanTier) - 1) % seq.length];
    }
    if (currentMode === "chroma") {
      const seq = [6, 7, 2, 4, 9, 3, 8, 1, 5, 0];
      return seq[Math.floor(chromaShatters / 8) % seq.length];
    }
    if (currentMode === "classic") {
      if (bossActive) return 5;
      const map = [0, 1, 2, 6, 8, 4, 7, 9];
      return map[currentSectorIndex] ?? 0;
    }
    if (currentMode === "hunter") {
      const seq = [4, 6, 2, 1, 7, 8, 3, 9, 5, 0];
      return seq[(Math.max(1, hunterWave) - 1) % seq.length];
    }
    // Dual-Core cycles smoothly through all 10 cosmic biomes
    return Math.floor((score / 40) + (elapsed / 28)) % 10;
  }

  // Fever / Overdrive (balanced: shorter duration, slower charge)
  let fever = 0;
  let overdriveTimer = 0;
  let modeLevel = 1;

  function getOverdriveDuration() {
    return 3.0 + (upgrades.duration || 0) * 0.4;
  }

  function getModeLevelLabel() {
    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    if (activeLvl) {
      const mLabel = campaignPlayMode === "classic" ? `SECTOR ${activeLvl.id}` : `${MODES[campaignPlayMode].name} · L${activeLvl.id}`;
      return campaignPlayMode === "classic" ? `${mLabel} · ${activeLvl.name}` : mLabel;
    }
    if (currentMode === "classic") return `LVL ${modeLevel} · ${SECTORS[currentSectorIndex].name}`;
    if (currentMode === "titan") return `TITAN · LVL ${modeLevel}`;
    if (currentMode === "chroma") return `CHROMA · LVL ${modeLevel}`;
    if (currentMode === "dual") return `DUAL-CORE · LVL ${modeLevel}`;
    if (currentMode === "hunter") return `HUNTER · LVL ${modeLevel}`;
    if (currentMode === "rail") return `HYPER RAIL · LVL ${modeLevel}`;
    if (currentMode === "drift") return `DRIFT · ${driftSubMode === "rail" ? "HYPER RAIL" : "ORBIT"} · L${modeLevel}`;
    return `${MODES[currentMode].name} · LVL ${modeLevel}`;
  }

  function advanceModeLevel(subtitle) {
    modeLevel += 1;
    sectorPill.textContent = getModeLevelLabel();
    stardust += 5;
    runDustEarned += 5;
    if (state === "PLAYING") progressionDirty = true;
    else saveProgression();
    playMilestoneSound();
    vibrate([20, 20, 40]);
    bgChromaFlash = Math.max(bgChromaFlash, 0.7);
    spawnRingWave(cx, cy, outerRadius * 1.75, "#fde047", 4);
    spawnFloatingText(cx, cy - 22, `MILESTONE ${modeLevel}!`, "#fde047");
    showToast(`⚡ MILESTONE ${modeLevel} · SPEED UP!`, subtitle || `${BIOME_NAMES[getBiomeIndex()]} · +5 ✦`);
    updateHud();
  }

  function getPowerupDuration(type) {
    return POWERUP_META[type].duration + (upgrades.duration || 0) * 0.9;
  }

  // Power-ups
  let hasShield = false;
  let invulnTimer = 0;
  let dashPhaseTimer = 0;
  let slowmoTimer = 0;
  let magnetTimer = 0;
  let echoTimer = 0;

  function shatterMirrorEcho(ex, ey) {
    if (echoTimer <= 0) return;
    echoTimer = 0;
    hitStopTimer = Math.max(hitStopTimer, 0.042);
    shakeTime = Math.max(shakeTime, 0.22);
    shakeIntensity = Math.max(shakeIntensity, 7);
    playShieldBreakSound();
    vibrate([20, 20, 35]);
    spawnParticles(ex, ey, POWERUP_META.echo.color, 22, 220);
    spawnRingWave(ex, ey, 68, POWERUP_META.echo.color, 3.0);
    spawnFloatingText(ex, ey - 14, "ECHO SHATTERED!", "#f0abfc");
    updateHud();
  }

  const player = {
    angle: -Math.PI / 2,
    lane: 1,
    radius: 0,
    twinRadius: 0,
    angularSpeed: 1.9,
    direction: 1,
    trail: [],
    twinTrail: [],
  };

  let hazards = [];
  let solarFlares = [];
  let pulseWaves = [];
  let warpGates = [];
  let orbitalHazards = [];
  let tierHazardTimer = 3.6;

  // --- HYPER RAIL Mode State (2-Line Straight Track + Smooth 90° Gravity Shifts) ---
  const RAIL_HAZARD_NAMES = [
    "RAIL BARS",
    "PHASE-BLINK BARS",
    "HOPPER BARS",
    "RAIL BEAM SURGE",
    "PLASMA MINES",
    "METEOR BOLTS",
  ];
  let railHazards = [];
  let railBeams = [];
  let railOrbs = [];
  let railTrail = [];
  let railPlayerY = 0;
  let railAngle = 0;
  let railTargetAngle = 0;
  let railShiftCooldown = 0;
  let railShiftTimer = 14.0;
  let railShiftWarnTimer = 0;
  let railSpinSpeed = 0;
  let railSpinTimer = 0;
  let railCam3D = 0;
  let railCam3DTarget = 0;
  let railCam3DTimer = 0;
  let railShiftsSince3D = 0;
  let orbitCam3D = 0;
  let orbitCam3DTarget = 0;
  let orbitCam3DTimer = 0;
  let orbitCamTimer = 9.0;
  let orbitCamAngle = 0;
  let driftSubMode = "orbit";
  let driftMorph = 0;
  let driftMorphTarget = 0;
  let driftPhaseTimer = 18.0;
  let driftMorphGrace = 0;
  let driftPendingRecoil = false;

  function isRailSubActive() {
    const pm = getActivePlayMode();
    return pm === "rail" || (pm === "drift" && driftSubMode === "rail");
  }

  function getOrbitCamParams() {
    const e = orbitCam3D * orbitCam3D * (3 - 2 * orbitCam3D);
    return { e, scaleX: 1, scaleY: 1, shiftX: 0, shiftY: 0, rot: 0, upX: 0, upY: -1 };
  }

  function buildOrbit3DCamera() {
    const e = orbitCam3D * orbitCam3D * (3 - 2 * orbitCam3D);
    const focal = Math.min(width, height) * 0.90;
    const midR = (innerRadius + outerRadius) * 0.5;
    const theta = player.angle;
    const dir = player.direction;

    // Top-down pose (e = 0): exact 1:1 pixel match with 2D canvas
    const pos0 = { x: 0, y: 0, z: focal };
    const tgt0 = { x: 0, y: 0, z: 0 };
    const up0 = { x: 0, y: 1, z: 0 };

    // Behind-the-ship 3rd-person chase pose (e = 1): behind & slightly left of ship
    const shipPos = { x: Math.cos(theta) * midR, y: -Math.sin(theta) * midR, z: 0 };
    const fwd = { x: -Math.sin(theta) * dir, y: -Math.cos(theta) * dir, z: 0 };
    const shipRight = { x: -Math.cos(theta) * dir, y: Math.sin(theta) * dir, z: 0 };
    const camBack = midR * 1.18;
    const camHeight = midR * 0.68;
    const camLeft = midR * 0.16;
    const pos1 = {
      x: shipPos.x - fwd.x * camBack - shipRight.x * camLeft,
      y: shipPos.y - fwd.y * camBack - shipRight.y * camLeft,
      z: camHeight,
    };
    const aheadAng = theta + dir * 0.60;
    const tgt1 = {
      x: Math.cos(aheadAng) * midR * 0.76,
      y: -Math.sin(aheadAng) * midR * 0.76,
      z: midR * 0.05,
    };
    const up1 = { x: 0, y: 0, z: 1 };

    const pos = {
      x: pos0.x + (pos1.x - pos0.x) * e,
      y: pos0.y + (pos1.y - pos0.y) * e,
      z: pos0.z + (pos1.z - pos0.z) * e,
    };
    const tgt = {
      x: tgt0.x + (tgt1.x - tgt0.x) * e,
      y: tgt0.y + (tgt1.y - tgt0.y) * e,
      z: tgt0.z + (tgt1.z - tgt0.z) * e,
    };
    let hx = up0.x + (up1.x - up0.x) * e;
    let hy = up0.y + (up1.y - up0.y) * e;
    let hz = up0.z + (up1.z - up0.z) * e;
    const hLen = Math.hypot(hx, hy, hz) || 1;
    hx /= hLen; hy /= hLen; hz /= hLen;

    let fx = tgt.x - pos.x;
    let fy = tgt.y - pos.y;
    let fz = tgt.z - pos.z;
    const fLen = Math.hypot(fx, fy, fz) || 1;
    fx /= fLen; fy /= fLen; fz /= fLen;

    // camRight = normalize(camFwd x upHint)
    let rx = fy * hz - fz * hy;
    let ry = fz * hx - fx * hz;
    let rz = fx * hy - fy * hx;
    const rLen = Math.hypot(rx, ry, rz) || 1;
    rx /= rLen; ry /= rLen; rz /= rLen;

    // camUp = camRight x camFwd
    const ux = ry * fz - rz * fy;
    const uy = rz * fx - rx * fz;
    const uz = rx * fy - ry * fx;

    return {
      pos,
      tgt,
      fwd: { x: fx, y: fy, z: fz },
      right: { x: rx, y: ry, z: rz },
      up: { x: ux, y: uy, z: uz },
      focal,
      e,
    };
  }

  function projectOrbit3D(wx, wy, wz, cam) {
    const dx = wx - cam.pos.x;
    const dy = wy - cam.pos.y;
    const dz = wz - cam.pos.z;
    const px = dx * cam.right.x + dy * cam.right.y + dz * cam.right.z;
    const py = dx * cam.up.x + dy * cam.up.y + dz * cam.up.z;
    const pz = dx * cam.fwd.x + dy * cam.fwd.y + dz * cam.fwd.z;
    if (pz < 10) {
      return { visible: false, depth: pz, x: cx, y: cy, scale: 0 };
    }
    const scale = cam.focal / pz;
    return { visible: true, x: cx + px * scale, y: cy - py * scale, scale, depth: pz };
  }

  function projectOrbitAngle(ang, r, wz, cam) {
    return projectOrbit3D(Math.cos(ang) * r, -Math.sin(ang) * r, wz, cam);
  }

  function applyOrbitCamTransform() {
    // Legacy no-op: true 3D perspective camera now uses buildOrbit3DCamera() + projectOrbit3D().
  }

  function orbitWorldToScreen(x, y) {
    if (orbitCam3D > 0.001) {
      const cam = buildOrbit3DCamera();
      const wx = x - cx;
      const wy = -(y - cy);
      const dx = wx - cam.pos.x;
      const dy = wy - cam.pos.y;
      const dz = -cam.pos.z;
      const px = dx * cam.right.x + dy * cam.right.y + dz * cam.right.z;
      const py = dx * cam.up.x + dy * cam.up.y + dz * cam.up.z;
      const pz = Math.max(10, dx * cam.fwd.x + dy * cam.fwd.y + dz * cam.fwd.z);
      const scale = cam.focal / pz;
      return { x: cx + px * scale, y: cy - py * scale };
    }
    return { x, y };
  }

  function unsquashInOrbitCam() {
    // No-op: 2D branch runs only when orbitCam3D <= 0.001.
  }
  let railHazardTimer = 1.25;
  let railBeamTimer = 6.0;
  let railOrbTimer = 0.8;
  let railScrollOffset = 0;
  let railMidLevelShifted = false;

  function getNextRailShiftInterval(activeLvl) {
    const base = activeLvl
      ? Math.max(5.5, 15.0 - (activeLvl.id - 1) * 0.28)
      : Math.max(5.5, 14.5 - Math.max(0, modeLevel - 1) * 1.15);
    return base * (0.72 + Math.random() * 0.56);
  }

  function triggerRailShift(reasonLabel) {
    if (railShiftWarnTimer > 0) return;
    railShiftWarnTimer = 1.05;
    playSoftTone(165, 0.22, 0.08, 220);
    showToast("⟳ SHIFT INCOMING", reasonLabel || "BRACE FOR ROTATION");
  }

  function getRailMetrics() {
    const minDim = Math.min(width, height);
    const laneOffset = Math.max(54, Math.min(92, minDim * 0.145));
    const coreR = Math.max(38, Math.min(62, minDim * 0.095));
    const edgeExtent = Math.hypot(width, height) * 0.72;

    // Angle-aware safe viewport raycast so Player & Core always sit at opposite screen ends
    const sidePad = Math.min(48, width * 0.08);
    const topPad = Math.min(92, height * 0.14);
    const botPad = Math.min(54, height * 0.09);
    const rayLimit = (rx, ry) => {
      let t = Infinity;
      if (rx > 1e-4) t = Math.min(t, (width - sidePad - cx) / rx);
      else if (rx < -1e-4) t = Math.min(t, (sidePad - cx) / rx);
      if (ry > 1e-4) t = Math.min(t, (height - botPad - cy) / ry);
      else if (ry < -1e-4) t = Math.min(t, (topPad - cy) / ry);
      return Math.max(120, t);
    };
    const dx = Math.cos(railAngle);
    const dy = Math.sin(railAngle);
    const posMax = rayLimit(dx, dy);
    const negMax = rayLimit(-dx, -dy);
    const coreX = Math.max(110, Math.min(420, posMax - coreR * 0.72));
    const playerX = -Math.max(115, Math.min(420, negMax - 24));
    const trackLen = coreX - playerX;
    const halfLen = trackLen * 0.5;
    return {
      trackLen,
      halfLen,
      edgeExtent,
      laneOffset,
      playerX,
      coreX,
      coreR,
    };
  }

  function projectRailPoint(lx, ly, lz = 0, cam3D = railCam3D, m = null) {
    const c = Math.cos(railAngle);
    const s = Math.sin(railAngle);
    const x2 = cx + lx * c - ly * s;
    const y2 = cy + lx * s + ly * c;
    if (cam3D <= 0.001) return { x: x2, y: y2, scale: 1 };
    const rm = m || getRailMetrics();
    const e = cam3D * cam3D * (3 - 2 * cam3D);
    const minDim = Math.min(width, height);
    const fwd = lx - rm.playerX;
    const coreSpan = Math.max(1, rm.coreX - rm.playerX);
    const camBack = minDim * 0.54;
    const focal = camBack * 1.15;
    const denom = Math.max(85, camBack + fwd * 0.92);
    const pScale = Math.max(0.42, Math.min(1.65, focal / denom));
    const depthF = camBack / denom;
    const coreDepthF = camBack / (camBack + coreSpan * 0.92);
    const yLerp = (depthF - coreDepthF) / Math.max(0.05, 1 - coreDepthF);
    const y3 = height * 0.25 + yLerp * (height * 0.53) - lz * pScale * 0.88;
    const camXOff = railPlayerY * 0.16;
    const x3 = cx + (ly - camXOff) * pScale * 1.12;
    return {
      x: x2 + (x3 - x2) * e,
      y: y2 + (y3 - y2) * e,
      scale: 1 + (pScale - 1) * e,
    };
  }

  function railToWorld(lx, ly, lz = 0) {
    return projectRailPoint(lx, ly, lz, railCam3D);
  }

  function spawnRailHazard(hTier, speed) {
    const m = getRailMetrics();
    const spawnX = m.coreX - m.coreR * 0.55;
    const lane = Math.random() < 0.5 ? 0 : 1;
    const oppLane = 1 - lane;
    const minGap = Math.max(105, speed * 0.34);
    for (const h of railHazards) {
      if (h.lane === oppLane && Math.abs(h.x - spawnX) < minGap) return;
      if (h.lane === lane && Math.abs(h.x - spawnX) < 76) return;
    }
    for (const o of railOrbs) {
      if (o.lane === lane && Math.abs(o.x - spawnX) < 62) return;
    }
    const pool = ["bar"];
    if (hTier >= 1) pool.push("phantom");
    if (hTier >= 2) pool.push("hopper");
    if (hTier >= 4) pool.push("mine");
    if (hTier >= 5) pool.push("bolt");
    const kind = pool[Math.floor(Math.random() * pool.length)];
    railHazards.push({
      kind,
      lane,
      x: spawnX,
      len: kind === "mine" ? 26 : kind === "bolt" ? 42 : 52 + Math.random() * 14,
      speedMult: kind === "bolt" ? 1.45 : kind === "mine" ? 0.82 : 1.0,
      phaseTimer: Math.random() * 2,
      phasedOut: false,
      hopped: false,
      hopWarn: 0,
      grazed: false,
    });
  }

  function spawnRailBeam() {
    if (railBeams.length >= 1) return;
    const lane = Math.random() < 0.65 ? player.lane : 1 - player.lane;
    railBeams.push({ lane, warmup: 1.05, maxWarmup: 1.05, duration: 0.62, maxDuration: 0.62, active: false, dodged: false });
  }

  function spawnRailOrb() {
    if (railOrbs.length >= 4) return false;
    const m = getRailMetrics();
    const spawnX = m.coreX - m.coreR * 0.55;
    const isLaneClear = (l) => {
      if (railBeams.some((b) => b.lane === l)) return false;
      for (const h of railHazards) {
        if (h.lane === l && Math.abs(h.x - spawnX) < h.len * 0.5 + 64) return false;
      }
      return true;
    };
    const first = Math.random() < 0.5 ? 0 : 1;
    const lane = isLaneClear(first) ? first : isLaneClear(1 - first) ? 1 - first : -1;
    if (lane === -1) return false;
    const isSuper = !railOrbs.some((o) => o.isSuper) && Math.random() < 0.08;
    railOrbs.push({
      lane,
      x: spawnX,
      y: lane === 0 ? -m.laneOffset : m.laneOffset,
      pulse: Math.random() * TWO_PI,
      isSuper,
      value: isSuper ? 5 : 1,
    });
    return true;
  }
  let bossOrbs = [];
  let orbs = [];
  let powerups = [];
  let particles = [];
  let ringWaves = [];
  let grazeArcs = [];
  let floatingTexts = [];

  let hazardTimer = 0;
  let flareTimer = 0;
  let pulseTimer = 0;
  let warpTimer = 0;
  let orbTimer = 0;
  let powerupTimer = 0;
  let survivalScoreTimer = 0;

  checkDailyStreak();
  updateDustDisplays();
  renderMissions(startMissionsEl);

  function normalizeAngle(a) {
    return ((a % TWO_PI) + TWO_PI) % TWO_PI;
  }

  function angleDiff(a, b) {
    let diff = Math.abs(normalizeAngle(a) - normalizeAngle(b));
    if (diff > Math.PI) diff = TWO_PI - diff;
    return diff;
  }

  function signedAngleDelta(from, to) {
    let d = normalizeAngle(to - from);
    if (d > Math.PI) d -= TWO_PI;
    return d;
  }

  function laneRadius(lane) {
    return lane === 0 ? innerRadius : outerRadius;
  }

  function awardDust(baseAmount) {
    const greedMult = Math.random() < (upgrades.greed || 0) * 0.2 ? 2 : 1;
    const trialMult = dailyTrialActive ? 2 : 1;
    const total = baseAmount * greedMult * trialMult;
    stardust += total;
    runDustEarned += total;
    if (state === "PLAYING") {
      progressionDirty = true;
    } else {
      saveProgression();
      updateDustDisplays();
    }
    return total;
  }

  function addScore(points) {
    const mult = overdriveTimer > 0 ? 2 : 1;
    const total = points * mult;
    score += total;
    if (!reducedMotion && scoreEl.animate) {
      scoreEl.animate(
        [{ transform: "scale(1.16)" }, { transform: "scale(1)" }],
        { duration: 130, easing: "ease-out" }
      );
    }
    advanceMission("score_run", score, true);
    if (currentMode !== "campaign" && score >= 250) unlockTrophy("score_250");
    if (combo >= 15) unlockTrophy("combo_15");
    checkSectorProgress();

    if ((upgrades.shield || 0) >= 2 && score >= nextShieldRegenScore) {
      const interval = Math.max(30, 80 - (upgrades.shield - 1) * 12);
      nextShieldRegenScore = score + interval;
      if (!hasShield) {
        hasShield = true;
        playPowerupSound("shield");
        spawnFloatingText(cx, cy - 26, "AEGIS SHIELD!", POWERUP_META.shield.color);
      }
    }

    if (currentMode === "classic" && !bossActive && score >= nextBossScore) {
      startBossSurge();
    }
    return total;
  }

  function startBossSurge() {
    bossActive = true;
    bossTimer = BOSS_DURATION;
    bossOrbsRemaining = 3;
    nextBossScore = score + 120;

    hazards = [];
    solarFlares = [];
    pulseWaves = [];
    bossOrbs = [];

    spawnBossOrb();
    pulseTimer = 1.4;
    flareTimer = 2.6;
    playOverdriveSound();
    vibrate([30, 30, 30, 30, 60]);
    showToast("☠ BOSS SURGE!", "GRAB 3 CORE ORBS TO SHATTER IT!");
    updateHud();
  }

  function spawnBossOrb() {
    const lane = Math.random() < 0.5 ? 0 : 1;
    const angle = normalizeAngle(player.angle + player.direction * (1.8 + Math.random() * 2.2));
    bossOrbs.push({ lane, angle, pulse: 0 });
  }

  function defeatBoss() {
    bossActive = false;
    bossOrbs = [];
    pulseWaves = [];
    solarFlares = [];
    invulnTimer = Math.max(invulnTimer, 1.0);

    const pts = addScore(40);
    stardust += 25;
    runDustEarned += 25;
    saveProgression();

    playBossShatterSound();
    vibrate([40, 30, 40, 30, 90]);
    shakeTime = 0.4;
    shakeIntensity = 12;
    spawnRingWave(cx, cy, outerRadius * 1.85, "#fde047", 5);
    spawnParticles(cx, cy, "#fde047", 36, 280);
    spawnParticles(cx, cy, "#f43f5e", 24, 240);
    spawnFloatingText(cx, cy - 18, `BOSS SHATTERED! +${pts}`, "#fde047");
    showToast("SINGULARITY SHATTERED!", "+25 ✦ BONUS STARDUST");
    updateHud();
  }

  function addFever(amount) {
    if (overdriveTimer > 0) return;
    const boost = 1 + (upgrades.fever || 0) * 0.14;
    fever = Math.min(100, fever + amount * 0.48 * boost);
    if (fever >= 100) {
      fever = 0;
      runOverdrives += 1;
      overdriveTimer = getOverdriveDuration();
      bgChromaFlash = 1;
      playOverdriveSound();
      vibrate([25, 25, 25, 25, 60]);
      shakeTime = 0.25;
      shakeIntensity = 7;
      spawnRingWave(cx, cy, outerRadius * 1.6, "#fde047", 4);
      spawnFloatingText(cx, cy - 20, "OVERDRIVE 2x!", "#fde047");
      advanceMission("overdrive", 1);
      if (runOverdrives >= 2) unlockTrophy("overdrive_2");
      updateHud();
    }
  }

  function spawnParticles(x, y, color, count = 14, speed = 180) {
    const room = MAX_PARTICLES - particles.length;
    if (room <= 0) return;
    const actualCount = Math.min(count, room);
    for (let i = 0; i < actualCount; i++) {
      const ang = Math.random() * TWO_PI;
      const spd = (0.3 + Math.random() * 0.85) * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        size: 2 + Math.random() * 3.5,
        color,
      });
    }
  }

  function spawnRingWave(x, y, maxRadius, color, lineWidth = 2.5) {
    if (ringWaves.length >= MAX_RING_WAVES) ringWaves.shift();
    ringWaves.push({
      x,
      y,
      radius: 8,
      maxRadius,
      color,
      lineWidth,
      life: 0.45,
      maxLife: 0.45,
    });
  }

  function spawnFloatingText(x, y, text, color = "#f8fafc") {
    if (floatingTexts.length >= MAX_FLOATERS) floatingTexts.shift();
    floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 0.88,
      maxLife: 0.88,
    });
  }

  function spawnGrazeArc(x1, y1, x2, y2, maxLife, color) {
    if (grazeArcs.length >= MAX_GRAZE_ARCS) grazeArcs.shift();
    grazeArcs.push({ x1, y1, x2, y2, life: maxLife, maxLife, color });
  }

  function updateHud() {
    if (currentMode === "campaign") {
      setHudText("scoreLabel", scoreLabelEl, "ORBS");
      setHudText("bestLabel", bestLabelEl, "STARS");
      setHudText("score", scoreEl, String(runOrbsCollected));
      if (state !== "PLAYING" || hudCache.starsVal === undefined) {
        const sVal = `${getTotalCampaignStars()}/750`;
        hudCache.starsVal = sVal;
        setHudText("best", bestEl, sVal);
      }
    } else {
      setHudText("scoreLabel", scoreLabelEl, "SCORE");
      setHudText("bestLabel", bestLabelEl, "BEST");
      setHudText("score", scoreEl, String(score));
      if (state !== "PLAYING" || hudCache.bestMode !== currentMode) {
        hudCache.bestMode = currentMode;
        setHudText("best", bestEl, String(getModeBest(currentMode)));
      }
    }
    setHudText("dust", dustEl, String(stardust));
    if (state !== "PLAYING") updateDustDisplays();

    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    const playMode = getActivePlayMode();
    const campCfg = activeLvl ? getCampaignLevelConfig(campaignPlayMode, activeLvl) : null;

    // Campaign 0% -> 100% Progress Bar (Orb collection / Chroma / Hunter across all 50 levels)
    if ((state === "PLAYING" || state === "VICTORY_ANIM") && activeLvl && campCfg && campCfg.goalType !== "boss") {
      const ratio =
        campCfg.goalType === "chroma"
          ? Math.min(1, chromaShatters / Math.max(1, campCfg.target))
          : campCfg.goalType === "hunter"
          ? Math.min(1, hunterWaveKills / Math.max(1, campCfg.target))
          : Math.min(1, campaignOrbProgress / Math.max(1, campCfg.target));
      setHudText("campStage", campaignStageLabel, campCfg.subtitle);
      setHudText(
        "campPct",
        campaignPctLabel,
        campCfg.goalType === "chroma"
          ? `${chromaShatters}/${campCfg.target}`
          : campCfg.goalType === "hunter"
          ? `${hunterWaveKills}/${campCfg.target}`
          : `${Math.min(campaignOrbProgress, campCfg.target)}/${campCfg.target}`
      );
      const scaleStr = ratio.toFixed(3);
      if (hudCache.campScale !== scaleStr) {
        hudCache.campScale = scaleStr;
        campaignFill.style.transform = `scaleX(${scaleStr})`;
      }
      setHudHidden("campBar", campaignProgressBar, false);
    } else {
      setHudHidden("campBar", campaignProgressBar, true);
    }

    // Titan Boss HP Bar (Titan Slayer + Campaign Boss Sectors)
    if (state === "PLAYING" && isTitanBattle()) {
      const hpPct = Math.max(0, Math.ceil((titanHp / Math.max(1, titanMaxHp)) * 100));
      setHudText("titanLbl", titanLabel, `☠ ${titanName} · HP ${hpPct}%`);
      const tScale = Math.max(0, titanHp / Math.max(1, titanMaxHp)).toFixed(3);
      if (hudCache.titanScale !== tScale) {
        hudCache.titanScale = tScale;
        titanFill.style.transform = `scaleX(${tScale})`;
      }
      setHudHidden("titanBar", titanBar, false);
    } else {
      setHudHidden("titanBar", titanBar, true);
    }

    // Mode-specific live status bar
    if (state === "PLAYING" && isTitanBattle()) {
      setHudText("msLbl", modeStatusLabel, "RAILGUN");
      setHudText("msVal", modeStatusValue, titanCharge >= 100 ? "LOCKED · GO INNER!" : `${Math.floor(titanCharge)}%`);
      const msCol = titanCharge >= 100 ? "#fde047" : "#38bdf8";
      if (hudCache.msCol !== msCol) { hudCache.msCol = msCol; modeStatusValue.style.color = msCol; }
      setHudHidden("msBar", modeStatusBar, false);
    } else if (state === "PLAYING" && playMode === "chroma") {
      const col = CHROMA_COLORS[player.lane];
      setHudText("msLbl", modeStatusLabel, "PHASE");
      setHudText("msVal", modeStatusValue, `${col.symbol} ${col.name} · ${chromaShatters} SMASH`);
      if (hudCache.msCol !== col.hex) { hudCache.msCol = col.hex; modeStatusValue.style.color = col.hex; }
      setHudHidden("msBar", modeStatusBar, false);
    } else if (state === "PLAYING" && playMode === "hunter") {
      setHudText("msLbl", modeStatusLabel, activeLvl ? `L${activeLvl.id} · FUEL` : `W${hunterWave} · FUEL`);
      const killGoal = activeLvl && campCfg ? campCfg.target : hunterWaveTarget;
      setHudText("msVal", modeStatusValue, `${Math.max(0, hunterFuel).toFixed(1)}s · ${hunterWaveKills}/${killGoal}`);
      const msCol = hunterFuel <= 5 ? "#fb7185" : "#4ade80";
      if (hudCache.msCol !== msCol) { hudCache.msCol = msCol; modeStatusValue.style.color = msCol; }
      setHudHidden("msBar", modeStatusBar, false);
    } else {
      setHudHidden("msBar", modeStatusBar, true);
    }

    const showBossBar = bossActive && state === "PLAYING" && currentMode === "classic";
    setHudHidden("bossBar", bossBar, !showBossBar);
    if (showBossBar) {
      setHudText("bossOrbs", bossOrbsLeftEl, String(bossOrbsRemaining));
      const bScale = Math.max(0, bossTimer / BOSS_DURATION).toFixed(3);
      if (hudCache.bossScale !== bScale) {
        hudCache.bossScale = bScale;
        bossFill.style.transform = `scaleX(${bScale})`;
      }
    }

    setHudHidden("overdriveBadge", overdriveBadge, overdriveTimer <= 0 || state !== "PLAYING");
    if (echoTimer > 0 && state === "PLAYING") {
      setHudText("echoText", echoBadge, `◈ ECHO ${echoTimer.toFixed(1)}s`);
      setHudHidden("echoBadge", echoBadge, false);
    } else {
      setHudHidden("echoBadge", echoBadge, true);
    }

    if (combo >= 2 && state === "PLAYING") {
      setHudText("comboText", comboBadge, `COMBO x${combo}`);
      setHudHidden("comboBadge", comboBadge, false);
    } else {
      setHudHidden("comboBadge", comboBadge, true);
    }

    if (state !== "PLAYING") {
      setHudHidden("powerupBar", powerupBar, true);
    } else if (overdriveTimer > 0) {
      const pct = Math.max(0, overdriveTimer / getOverdriveDuration()).toFixed(3);
      setHudText("puLbl", powerupLabel, "OVERDRIVE");
      if (hudCache.puStyle !== "overdrive") {
        hudCache.puStyle = "overdrive";
        powerupLabel.style.color = "#fde047";
        powerupFill.style.background = "linear-gradient(90deg, #fbbf24, #fb7185)";
      }
      if (hudCache.puScale !== pct) { hudCache.puScale = pct; powerupFill.style.transform = `scaleX(${pct})`; }
      setHudHidden("powerupBar", powerupBar, false);
    } else if (slowmoTimer > 0) {
      const pct = Math.max(0, slowmoTimer / getPowerupDuration("slowmo")).toFixed(3);
      setHudText("puLbl", powerupLabel, "SLOW-MO");
      if (hudCache.puStyle !== "slowmo") {
        hudCache.puStyle = "slowmo";
        powerupLabel.style.color = POWERUP_META.slowmo.color;
        powerupFill.style.background = POWERUP_META.slowmo.color;
      }
      if (hudCache.puScale !== pct) { hudCache.puScale = pct; powerupFill.style.transform = `scaleX(${pct})`; }
      setHudHidden("powerupBar", powerupBar, false);
    } else if (magnetTimer > 0) {
      const pct = Math.max(0, magnetTimer / getPowerupDuration("magnet")).toFixed(3);
      setHudText("puLbl", powerupLabel, "MAGNET");
      if (hudCache.puStyle !== "magnet") {
        hudCache.puStyle = "magnet";
        powerupLabel.style.color = POWERUP_META.magnet.color;
        powerupFill.style.background = POWERUP_META.magnet.color;
      }
      if (hudCache.puScale !== pct) { hudCache.puScale = pct; powerupFill.style.transform = `scaleX(${pct})`; }
      setHudHidden("powerupBar", powerupBar, false);
    } else if (echoTimer > 0) {
      const pct = Math.max(0, echoTimer / getPowerupDuration("echo")).toFixed(3);
      setHudText("puLbl", powerupLabel, "MIRROR ECHO");
      if (hudCache.puStyle !== "echo") {
        hudCache.puStyle = "echo";
        powerupLabel.style.color = POWERUP_META.echo.color;
        powerupFill.style.background = POWERUP_META.echo.color;
      }
      if (hudCache.puScale !== pct) { hudCache.puScale = pct; powerupFill.style.transform = `scaleX(${pct})`; }
      setHudHidden("powerupBar", powerupBar, false);
    } else {
      setHudHidden("powerupBar", powerupBar, true);
    }
  }

  function initTitanEncounter(tier, customName = null, customHp = null) {
    titanTier = tier;
    titanName = customName || TITAN_NAMES[Math.min(tier - 1, TITAN_NAMES.length - 1)] + (tier > TITAN_NAMES.length ? ` +${tier - TITAN_NAMES.length}` : "");
    titanMaxHp = customHp || 90 + (tier - 1) * 40;
    titanHp = titanMaxHp;
    titanCharge = 55; // Give player immediate momentum toward first railgun shot!
    titanLockAngle = normalizeAngle(player.angle + Math.PI);
    titanLockSpan = Math.max(0.56, 0.78 - tier * 0.03);
    titanBeamTimer = 0;
  }

  function resetGame() {
    clearPendingTimers();
    hudCache = {};
    hudThrottleTimer = 0;
    score = 0;
    runDustEarned = 0;
    runCloseCalls = 0;
    runSmashes = 0;
    runOrbsCollected = 0;
    campaignOrbProgress = 0;
    orbSpawnCounter = 0;
    superOrbsSpawned = 0;
    coreExploded = false;
    screenBlastAlpha = 0;
    victoryAnim.active = false;
    victoryAnim.t = 0;
    victoryAnim.fired = false;
    victoryAnim.exploded = false;
    victoryAnim.scale = 1;
    runOverdrives = 0;
    runShieldBroken = false;
    usedRevive = false;
    nextBossScore = 195;
    bossActive = false;
    bossTimer = 0;
    bossOrbsRemaining = 3;
    combo = 0;
    elapsed = 0;
    hitStopTimer = 0;
    shakeTime = 0;
    corePulse = 0;
    flipFlash = 0;
    bgChromaFlash = 0;
    bgLightning = [];
    bgLightningTimer = 0;
    cameraZoom = 1;
    grazeArcs = [];
    lastDeathCause = "blade";

    fever = 0;
    overdriveTimer = 0;
    hasShield = (upgrades.shield || 0) >= 1;
    nextShieldRegenScore =
      (upgrades.shield || 0) >= 2 ? Math.max(30, 80 - (upgrades.shield - 1) * 12) : 999999;
    invulnTimer = 0;
    dashPhaseTimer = 0;
    slowmoTimer = 0;
    magnetTimer = 0;
    echoTimer = 0;
    activeChainRemaining.clear();

    // Mode-specific resets
    titanKillsThisRun = 0;
    titanBeamTimer = 0;
    titanShieldAngle = 0;
    chromaWalls = [];
    chromaShatters = 0;
    chromaLastColor = 0;

    hunterFuel = 14.0;
    hunterSurge = 0;
    hunterWave = 1;
    hunterWaveKills = 0;
    hunterWaveTarget = 4;
    hunterChain = 0;
    hunterChainTimer = 0;
    hunterBountyClaimedWave = 0;
    drones = [];
    mines = [];

    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    const playMode = getActivePlayMode();
    const campCfg = activeLvl ? getCampaignLevelConfig(campaignPlayMode, activeLvl) : null;

    // Theme per mode / Campaign level
    const themeIdx = activeLvl
      ? activeLvl.sectorIdx
      : playMode === "classic"
      ? 0
      : playMode === "titan"
      ? 4
      : playMode === "chroma"
      ? 3
      : playMode === "dual"
      ? 2
      : 5;
    modeLevel = activeLvl ? activeLvl.id : 1;
    if (activeLvl && playMode === "hunter") {
      hunterWave = Math.max(1, Math.ceil(activeLvl.id / 3));
      hunterWaveTarget = campCfg.target;
    }
    applySector(themeIdx, false);
    sectorPill.textContent = getModeLevelLabel();
    milestoneToast.classList.add("hidden");

    player.angle = -Math.PI / 2;
    player.lane = 1;
    player.radius = laneRadius(1);
    player.twinRadius = laneRadius(0);
    player.angularSpeed = campCfg
      ? campCfg.speed
      : playMode === "hunter"
      ? 2.6
      : playMode === "chroma"
      ? 2.25
      : 1.95;
    player.direction = 1;
    player.trail = [];
    player.twinTrail = [];

    hazards = [];
    solarFlares = [];
    pulseWaves = [];
    warpGates = [];
    orbitalHazards = [];
    tierHazardTimer = 3.6;
    railHazards = [];
    railBeams = [];
    railOrbs = [];
    railTrail = [];
    railShiftCooldown = 0;
    railShiftWarnTimer = 0;
    railSpinSpeed = 0;
    railSpinTimer = 0;
    railMidLevelShifted = false;
    if (playMode === "rail" || playMode === "drift") {
      railCam3D = playMode === "drift" ? 1 : 0;
      railCam3DTarget = playMode === "drift" ? 1 : 0;
      railCam3DTimer = playMode === "drift" ? 8.0 : 0;
      railShiftsSince3D = 0;
      railAngle = activeLvl && activeLvl.id >= 6 && Math.floor((activeLvl.id - 1) / 5) % 2 === 1 ? -Math.PI / 2 : 0;
      railTargetAngle = railAngle;
      railPlayerY = player.lane === 0 ? -getRailMetrics().laneOffset : getRailMetrics().laneOffset;
      railShiftTimer = playMode === "drift" ? 4.2 + Math.random() * 2.2 : 7.5 + Math.random() * 2.5;
      railHazardTimer = 1.25;
      railBeamTimer = 6.2;
      railOrbTimer = 0.8;
    }
    driftSubMode = "orbit";
    driftMorph = 0;
    driftMorphTarget = 0;
    driftPhaseTimer = 15 + Math.random() * 7;
    driftMorphGrace = 0;
    driftPendingRecoil = false;
    if (playMode === "drift") {
      orbitCam3D = 1;
      orbitCam3DTarget = 1;
      orbitCam3DTimer = 9999;
      orbitCamAngle = Math.PI / 2 - player.angle;
    }
    bossOrbs = [];
    orbs = [];
    powerups = [];
    particles = [];
    ringWaves = [];
    floatingTexts = [];

    hazardTimer = 1.45;
    flareTimer = 4.8;
    pulseTimer = 5.6;
    warpTimer = 8.0;
    orbTimer = 0.6;
    powerupTimer = 7.5;
    chromaTimer = 1.35;
    survivalScoreTimer = 0;
    trackRotateTimer = getNextTrackRotateInterval();

    if (playMode === "titan" && !activeLvl) {
      initTitanEncounter(1);
      spawnOrb();
    } else if (playMode === "rail") {
      spawnRailOrb();
    } else if (activeLvl && campCfg && campCfg.goalType === "boss") {
      initTitanEncounter(Math.max(1, Math.ceil(activeLvl.id / 3)), campCfg.bossName, campCfg.bossHp);
      spawnOrb();
    } else if (playMode === "chroma") {
      randomizeChromaColors(false);
      if (tutorialDone) spawnChromaWall();
    } else if (playMode === "hunter") {
      spawnDrone();
      spawnDrone();
    } else {
      spawnOrb();
    }

    updateHud();
  }

  function playVictoryChargeSound() {
    if (!soundEnabled || !audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const out = sfxFilter || audioCtx.destination;
    // Duck music so the deep Seismic Rail-Cannon cuts through cinematically
    victoryDuckUntil = now + 2.6;
    lastTargetGain = -1;

    // 1. Deep Resonant Reactor Hum (zero high whine) — cuts sharply at 0.62s for the silence drop
    const carrier = audioCtx.createOscillator();
    const mod = audioCtx.createOscillator();
    const modGain = audioCtx.createGain();
    const cg = audioCtx.createGain();
    carrier.type = "sawtooth";
    carrier.frequency.setValueAtTime(85, now);
    carrier.frequency.exponentialRampToValueAtTime(360, now + 0.60);
    mod.type = "sine";
    mod.frequency.setValueAtTime(130, now);
    mod.frequency.exponentialRampToValueAtTime(420, now + 0.60);
    modGain.gain.setValueAtTime(25, now);
    modGain.gain.exponentialRampToValueAtTime(95, now + 0.58);
    const lpf = audioCtx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.Q.value = 2.4;
    lpf.frequency.setValueAtTime(320, now);
    lpf.frequency.exponentialRampToValueAtTime(900, now + 0.60);
    cg.gain.setValueAtTime(0.001, now);
    cg.gain.exponentialRampToValueAtTime(0.18, now + 0.56);
    cg.gain.exponentialRampToValueAtTime(0.0008, now + 0.62);
    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(lpf);
    lpf.connect(cg);
    cg.connect(out);
    carrier.start(now);
    mod.start(now);
    carrier.stop(now + 0.63);
    mod.stop(now + 0.63);

    // 2. Deep Air-Suction Rumble Riser
    if (longNoiseBuffer) {
      const src = audioCtx.createBufferSource();
      src.buffer = longNoiseBuffer;
      const bp = audioCtx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 2.4;
      bp.frequency.setValueAtTime(180, now);
      bp.frequency.exponentialRampToValueAtTime(780, now + 0.60);
      const ng = audioCtx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.exponentialRampToValueAtTime(0.18, now + 0.56);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.62);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(out);
      src.start(now);
      src.stop(now + 0.63);
    }
  }

  function playVictoryLaserSound() {
    if (!soundEnabled || !audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const out = sfxFilter || audioCtx.destination;
    victoryDuckUntil = Math.max(victoryDuckUntil, now + 1.85);
    lastTargetGain = -1;

    // 1. Punchy deep bass ignition thump (35ms, no sharp high click)
    const snap = audioCtx.createOscillator();
    const snapG = audioCtx.createGain();
    snap.type = "triangle";
    snap.frequency.setValueAtTime(240, now);
    snap.frequency.exponentialRampToValueAtTime(75, now + 0.035);
    snapG.gain.setValueAtTime(0.28, now);
    snapG.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    snap.connect(snapG);
    snapG.connect(out);
    snap.start(now);
    snap.stop(now + 0.06);

    // 2. Thunderous Seismic Sub-Bass Drop (soft-clipped for massive weight)
    const sub = audioCtx.createOscillator();
    const subWs = audioCtx.createWaveShaper();
    subWs.curve = makeDistortionCurve(18);
    const subG = audioCtx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(150, now);
    sub.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    sub.frequency.exponentialRampToValueAtTime(26, now + 0.95);
    subG.gain.setValueAtTime(0.36, now);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.98);
    sub.connect(subWs);
    subWs.connect(subG);
    subG.connect(out);
    sub.start(now);
    sub.stop(now + 1.0);

    // 3. Deep Metallic Seismic-Charge FM Hum
    const fmCar = audioCtx.createOscillator();
    const fmMod = audioCtx.createOscillator();
    const fmDepth = audioCtx.createGain();
    const fmG = audioCtx.createGain();
    fmCar.type = "sine";
    fmCar.frequency.setValueAtTime(95, now);
    fmCar.frequency.exponentialRampToValueAtTime(58, now + 0.92);
    fmMod.type = "sine";
    fmMod.frequency.setValueAtTime(185, now);
    fmDepth.gain.setValueAtTime(150, now);
    fmDepth.gain.exponentialRampToValueAtTime(30, now + 0.90);
    fmG.gain.setValueAtTime(0.001, now);
    fmG.gain.linearRampToValueAtTime(0.20, now + 0.03);
    fmG.gain.exponentialRampToValueAtTime(0.001, now + 0.94);
    fmMod.connect(fmDepth);
    fmDepth.connect(fmCar.frequency);
    fmCar.connect(fmG);
    fmG.connect(out);
    if (musicDelaySend) fmG.connect(musicDelaySend);
    fmCar.start(now);
    fmMod.start(now);
    fmCar.stop(now + 0.96);
    fmMod.stop(now + 0.96);

    // 4. Deep Roaring Plasma Rumble (warm 720->320Hz bandpass + 30Hz flutter)
    if (longNoiseBuffer) {
      const src = audioCtx.createBufferSource();
      src.buffer = longNoiseBuffer;
      const bp = audioCtx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 3.0;
      bp.frequency.setValueAtTime(720, now);
      bp.frequency.exponentialRampToValueAtTime(320, now + 0.95);
      const ws = audioCtx.createWaveShaper();
      ws.curve = makeDistortionCurve(26);
      const nGain = audioCtx.createGain();
      nGain.gain.setValueAtTime(0.26, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.96);
      const lfo = audioCtx.createOscillator();
      const lfoG = audioCtx.createGain();
      lfo.type = "square";
      lfo.frequency.value = 30;
      lfoG.gain.value = 0.06;
      lfo.connect(lfoG);
      lfoG.connect(nGain.gain);
      src.connect(bp);
      bp.connect(ws);
      ws.connect(nGain);
      nGain.connect(out);
      if (musicDelaySend) nGain.connect(musicDelaySend);
      src.start(now);
      lfo.start(now);
      src.stop(now + 0.98);
      lfo.stop(now + 0.98);
    }
  }

  let lastCoreExplosionIdx = -1;

  function playVictoryCoreDestroySound() {
    if (!soundEnabled || !audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const out = sfxFilter || audioCtx.destination;
    victoryDuckUntil = Math.max(victoryDuckUntil, now + 1.35);
    lastTargetGain = -1;

    // Pick a different creative deep-bass core explosion each time (6 variants, zero high pitch)
    let variant = Math.floor(Math.random() * 6);
    if (variant === lastCoreExplosionIdx) variant = (variant + 1 + Math.floor(Math.random() * 5)) % 6;
    lastCoreExplosionIdx = variant;

    const addChordBloom = (midis, startOffset, dur, vol = 0.08) => {
      midis.forEach((m, idx) => {
        const t = now + startOffset + idx * 0.05;
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = idx === 0 ? "sine" : "triangle";
        o.frequency.setValueAtTime(Math.min(440, midiToFreq(m)), t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g);
        g.connect(out);
        if (musicDelaySend) g.connect(musicDelaySend);
        o.start(t);
        o.stop(t + dur + 0.03);
      });
    };

    const addSubDrop = (startF, endF, startOffset, dur, vol = 0.36, dist = 24) => {
      const t = now + startOffset;
      const o = audioCtx.createOscillator();
      const ws = audioCtx.createWaveShaper();
      ws.curve = makeDistortionCurve(dist);
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(startF, t);
      o.frequency.exponentialRampToValueAtTime(endF, t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.04);
      o.connect(ws);
      ws.connect(g);
      g.connect(out);
      o.start(t);
      o.stop(t + dur + 0.06);
    };

    if (variant === 0) {
      // 1. Seismic Supernova Slam
      addSubDrop(125, 24, 0, 0.88, 0.38, 24);
      if (longNoiseBuffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = longNoiseBuffer;
        const nf = audioCtx.createBiquadFilter();
        nf.type = "lowpass";
        nf.frequency.setValueAtTime(900, now);
        nf.frequency.exponentialRampToValueAtTime(110, now + 1.1);
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.30, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.12);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(out);
        if (musicDelaySend) ng.connect(musicDelaySend);
        src.start(now);
        src.stop(now + 1.14);
      }
      const shardFreqs = [175, 220, 260, 195, 310, 240, 355, 205];
      shardFreqs.forEach((freq, idx) => {
        const t = now + idx * 0.036 + Math.random() * 0.018;
        const dur = 0.09 + Math.random() * 0.09;
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = idx % 2 === 0 ? "triangle" : "sine";
        o.frequency.setValueAtTime(freq, t);
        o.frequency.exponentialRampToValueAtTime(freq * 0.65, t + dur);
        g.gain.setValueAtTime(0.095, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g);
        g.connect(out);
        if (musicDelaySend) g.connect(musicDelaySend);
        o.start(t);
        o.stop(t + dur + 0.02);
      });
      addChordBloom([48, 55, 62], 0.18, 0.92, 0.085);
    } else if (variant === 1) {
      // 2. Gravity Well Implosion — inward vacuum suck then delayed double sub detonation
      const suck = audioCtx.createOscillator();
      const suckG = audioCtx.createGain();
      suck.type = "sine";
      suck.frequency.setValueAtTime(55, now);
      suck.frequency.exponentialRampToValueAtTime(115, now + 0.18);
      suckG.gain.setValueAtTime(0.001, now);
      suckG.gain.linearRampToValueAtTime(0.24, now + 0.16);
      suckG.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      suck.connect(suckG);
      suckG.connect(out);
      suck.start(now);
      suck.stop(now + 0.2);

      if (longNoiseBuffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = longNoiseBuffer;
        const nf = audioCtx.createBiquadFilter();
        nf.type = "lowpass";
        nf.frequency.setValueAtTime(140, now);
        nf.frequency.exponentialRampToValueAtTime(650, now + 0.18);
        nf.frequency.exponentialRampToValueAtTime(95, now + 1.15);
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.04, now);
        ng.gain.linearRampToValueAtTime(0.32, now + 0.19);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.18);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(out);
        if (musicDelaySend) ng.connect(musicDelaySend);
        src.start(now);
        src.stop(now + 1.2);
      }
      addSubDrop(110, 22, 0.19, 0.92, 0.4, 28);
      addSubDrop(82, 26, 0.24, 0.86, 0.26, 18);
      addChordBloom([50, 57], 0.3, 1.0, 0.09); // D3 A3 cavernous fifth
    } else if (variant === 2) {
      // 3. Tectonic Quake Cascade — 3 rolling earthquake tremors + rockslide roar
      addSubDrop(140, 26, 0.0, 0.65, 0.34, 26);
      addSubDrop(95, 24, 0.13, 0.72, 0.32, 30);
      addSubDrop(65, 22, 0.26, 0.85, 0.36, 22);
      if (longNoiseBuffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = longNoiseBuffer;
        const nf = audioCtx.createBiquadFilter();
        nf.type = "lowpass";
        nf.frequency.setValueAtTime(520, now);
        nf.frequency.exponentialRampToValueAtTime(95, now + 1.15);
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.32, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.18);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(out);
        if (musicDelaySend) ng.connect(musicDelaySend);
        src.start(now);
        src.stop(now + 1.2);
      }
      addChordBloom([41, 48, 55], 0.28, 0.96, 0.09); // F2 C3 G3
    } else if (variant === 3) {
      // 4. Plasma Thunderclap — low-mid crack + rolling 6Hz thundercloud + marimba drops
      const crack = audioCtx.createOscillator();
      const crackG = audioCtx.createGain();
      crack.type = "triangle";
      crack.frequency.setValueAtTime(260, now);
      crack.frequency.exponentialRampToValueAtTime(58, now + 0.16);
      crackG.gain.setValueAtTime(0.30, now);
      crackG.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      crack.connect(crackG);
      crackG.connect(out);
      crack.start(now);
      crack.stop(now + 0.21);
      addSubDrop(120, 25, 0.02, 0.95, 0.38, 22);

      if (longNoiseBuffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = longNoiseBuffer;
        const nf = audioCtx.createBiquadFilter();
        nf.type = "lowpass";
        nf.frequency.setValueAtTime(820, now);
        nf.frequency.exponentialRampToValueAtTime(110, now + 1.25);
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.28, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.28);
        const lfo = audioCtx.createOscillator();
        const lfoG = audioCtx.createGain();
        lfo.type = "sine";
        lfo.frequency.value = 6;
        lfoG.gain.value = 0.09;
        lfo.connect(lfoG);
        lfoG.connect(ng.gain);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(out);
        if (musicDelaySend) ng.connect(musicDelaySend);
        src.start(now);
        lfo.start(now);
        src.stop(now + 1.3);
        lfo.stop(now + 1.3);
      }
      addChordBloom([55, 50, 43], 0.2, 0.78, 0.085); // G3 -> D3 -> G2
    } else if (variant === 4) {
      // 5. Abyssal Gong Shatter — deep resonant cosmic temple gong + 808 impact
      addSubDrop(118, 25, 0, 0.85, 0.36, 20);
      const gongPartials = [
        [78, 0.22, 1.35],
        [117, 0.14, 1.25],
        [162, 0.10, 1.05],
        [218, 0.075, 0.90],
      ];
      gongPartials.forEach(([freq, vol, dur]) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(freq, now);
        o.frequency.exponentialRampToValueAtTime(freq * 0.97, now + dur);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(vol, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);
        o.connect(g);
        g.connect(out);
        if (musicDelaySend) g.connect(musicDelaySend);
        o.start(now);
        o.stop(now + dur + 0.04);
      });
      if (longNoiseBuffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = longNoiseBuffer;
        const nf = audioCtx.createBiquadFilter();
        nf.type = "lowpass";
        nf.frequency.setValueAtTime(640, now);
        nf.frequency.exponentialRampToValueAtTime(120, now + 1.05);
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.22, now);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
        src.connect(nf);
        nf.connect(ng);
        ng.connect(out);
        if (musicDelaySend) ng.connect(musicDelaySend);
        src.start(now);
        src.stop(now + 1.1);
      }
    } else {
      // 6. Warp-Core Detonation — triple descending pulses -> huge sub drop & bandpass whoosh
      [210, 155, 105].forEach((f, idx) => {
        const t = now + idx * 0.085;
        const o = audioCtx.createOscillator();
        const lp = audioCtx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 480;
        const g = audioCtx.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.65, t + 0.075);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        o.connect(lp);
        lp.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + 0.085);
      });
      addSubDrop(130, 22, 0.22, 0.92, 0.4, 28);
      if (longNoiseBuffer) {
        const src = audioCtx.createBufferSource();
        src.buffer = longNoiseBuffer;
        const bp = audioCtx.createBiquadFilter();
        bp.type = "bandpass";
        bp.Q.value = 1.8;
        bp.frequency.setValueAtTime(680, now + 0.2);
        bp.frequency.exponentialRampToValueAtTime(140, now + 1.18);
        const ng = audioCtx.createGain();
        ng.gain.setValueAtTime(0.001, now + 0.2);
        ng.gain.linearRampToValueAtTime(0.30, now + 0.23);
        ng.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(out);
        if (musicDelaySend) ng.connect(musicDelaySend);
        src.start(now + 0.2);
        src.stop(now + 1.22);
      }
      addChordBloom([45, 52, 59, 61], 0.34, 0.95, 0.075); // A2 E3 B3 C#4
    }
  }

  function startGame() {
    if (introAnim.active) finishIntro();
    initAudio();
    resetGame();
    pickRandomTrack(true);
    state = "PLAYING";
    lastTime = performance.now();
    pushNavState("game");
    startOverlay.classList.add("hidden");
    campaignOverlay.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
    trophiesOverlay.classList.add("hidden");
    chestOverlay.classList.add("hidden");
    leaderboardOverlay.classList.add("hidden");
    gameOverOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    hangarOverlay.classList.add("hidden");
    pauseBtn.classList.remove("hidden");
    pauseBtn.textContent = "⏸";
    pauseBtn.setAttribute("aria-label", "Pause game");
    startTutorialIfNeeded();
  }

  function returnToMenu() {
    const wasInRun = state !== "MENU";
    clearPendingTimers();
    flushProgressionIfDirty();
    state = "MENU";
    if (wasInRun) {
      pickRandomTrack(false, true);
    }
    coreExploded = false;
    victoryAnim.active = false;
    combo = 0;
    overdriveTimer = 0;
    slowmoTimer = 0;
    magnetTimer = 0;
    echoTimer = 0;
    bossActive = false;
    shakeTime = 0;
    hitStopTimer = 0;
    screenBlastAlpha = 0;
    hazards = [];
    solarFlares = [];
    pulseWaves = [];
    warpGates = [];
    orbitalHazards = [];
    tierHazardTimer = 3.6;
    railHazards = [];
    railBeams = [];
    railOrbs = [];
    railTrail = [];
    railAngle = 0;
    railTargetAngle = 0;
    railShiftCooldown = 0;
    railShiftWarnTimer = 0;
    railSpinSpeed = 0;
    railSpinTimer = 0;
    railCam3D = 0;
    railCam3DTarget = 0;
    railCam3DTimer = 0;
    railShiftsSince3D = 0;
    orbitCam3D = 0;
    orbitCam3DTarget = 0;
    orbitCam3DTimer = 0;
    orbitCamAngle = 0;
    orbitCamTimer = 8.0 + Math.random() * 3.0;
    driftSubMode = "orbit";
    driftMorph = 0;
    driftMorphTarget = 0;
    driftPendingRecoil = false;
    driftMorphGrace = 0;
    railMidLevelShifted = false;
    bossOrbs = [];
    chromaWalls = [];
    drones = [];
    mines = [];
    orbs = [];
    powerups = [];
    grazeArcs = [];
    particles = [];
    ringWaves = [];
    floatingTexts = [];
    hudCache = {};
    hideTutorialBanner();
    pauseBtn.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    gameOverOverlay.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
    campaignOverlay.classList.add("hidden");
    trophiesOverlay.classList.add("hidden");
    chestOverlay.classList.add("hidden");
    leaderboardOverlay.classList.add("hidden");
    hangarOverlay.classList.add("hidden");
    renderMissions(startMissionsEl);
    selectMode(currentMode);
    syncMenuClutter();
    startOverlay.classList.remove("hidden");
    updateHud();
  }

  function reviveRun() {
    if (state !== "GAME_OVER" || usedRevive || stardust < REVIVE_COST) return;
    clearPendingTimers();
    initAudio();
    stardust -= REVIVE_COST;
    usedRevive = true;
    saveProgression();

    state = "PLAYING";
    gameOverOverlay.classList.add("hidden");
    pauseBtn.classList.remove("hidden");
    pauseBtn.textContent = "⏸";

    hazards = [];
    solarFlares = [];
    pulseWaves = [];
    orbitalHazards = [];
    railHazards = [];
    railBeams = [];
    railShiftWarnTimer = 0;
    railSpinSpeed = 0;
    railSpinTimer = 0;
    railShiftCooldown = 0.9;
    railCam3D = 0;
    railCam3DTarget = 0;
    railCam3DTimer = 0;
    railShiftsSince3D = 0;
    orbitCam3D = 0;
    orbitCam3DTarget = 0;
    orbitCam3DTimer = 0;
    orbitCamAngle = 0;
    orbitCamTimer = 8.0 + Math.random() * 3.0;
    driftSubMode = "orbit";
    driftMorph = 0;
    driftMorphTarget = 0;
    driftPendingRecoil = false;
    driftMorphGrace = 0;
    chromaWalls = [];
    mines = [];
    if (getActivePlayMode() === "hunter") hunterFuel = 12.0;

    invulnTimer = 1.6;
    hasShield = true;
    playOverdriveSound();
    vibrate([25, 25, 50]);
    spawnRingWave(cx, cy, outerRadius * 1.6, "#fde047", 4);
    spawnFloatingText(cx, cy - 20, "SECOND CHANCE!", "#fde047");
    lastTime = performance.now();
    updateHud();
  }

  function pauseGame() {
    if (state !== "PLAYING") return;
    flushProgressionIfDirty();
    state = "PAUSED";
    pauseOverlay.classList.remove("hidden");
    pauseBtn.textContent = "▶";
    pauseBtn.setAttribute("aria-label", "Resume game");
  }

  function resumeGame() {
    if (state !== "PAUSED") return;
    initAudio();
    state = "PLAYING";
    pauseOverlay.classList.add("hidden");
    pauseBtn.textContent = "⏸";
    pauseBtn.setAttribute("aria-label", "Pause game");
    lastTime = performance.now();
  }

  function togglePause() {
    if (state === "PLAYING") pauseGame();
    else if (state === "PAUSED") resumeGame();
  }

  function handlePlayerHit(px, py, clearFn, cause = "blade") {
    if (invulnTimer > 0) return false;
    if (hasShield) {
      hasShield = false;
      runShieldBroken = true;
      invulnTimer = 0.8;
      shakeTime = 0.22;
      shakeIntensity = 8;
      playShieldBreakSound();
      vibrate([45, 35, 65]);
      spawnParticles(px, py, POWERUP_META.shield.color, 20, 210);
      spawnRingWave(px, py, 76, POWERUP_META.shield.color, 3);
      spawnFloatingText(px, py - 14, "SHIELD SAVED!", POWERUP_META.shield.color);
      if (clearFn) clearFn();
      updateHud();
      return false;
    }
    lastDeathCause = cause;
    triggerGameOver();
    return true;
  }

  function triggerCampaignVictory() {
    if (state === "VICTORY_ANIM" || state === "VICTORY") return;
    state = "VICTORY_ANIM";
    hideTutorialBanner();
    markFirstRunCompleted();
    pauseBtn.classList.add("hidden");
    pauseOverlay.classList.add("hidden");

    // Clear hazards/enemies into harmless sparkles for the cinematic finisher
    for (const h of hazards) {
      const hx = cx + Math.cos(h.angle) * laneRadius(h.lane);
      const hy = cy + Math.sin(h.angle) * laneRadius(h.lane);
      spawnParticles(hx, hy, "#38bdf8", 5, 110);
    }
    hazards = [];
    solarFlares = [];
    pulseWaves = [];
    warpGates = [];
    orbitalHazards = [];
    tierHazardTimer = 3.6;
    railHazards = [];
    railBeams = [];
    railOrbs = [];
    railTrail = [];
    railShiftCooldown = 0;
    railShiftWarnTimer = 0;
    railSpinSpeed = 0;
    railSpinTimer = 0;
    railCam3DTarget = railCam3D;
    railCam3DTimer = 0;
    orbitCam3D = 0;
    orbitCam3DTarget = 0;
    orbitCam3DTimer = 0;
    orbitCamAngle = 0;
    railMidLevelShifted = false;
    bossOrbs = [];
    grazeArcs = [];
    chromaWalls = [];
    drones = [];
    mines = [];
    orbs = [];
    powerups = [];

    const sector = SECTORS[currentSectorIndex];
    const playMode = getActivePlayMode();
    victoryAnim.active = true;
    victoryAnim.t = 0;
    victoryAnim.duration = reducedMotion ? 2.15 : 2.85;
    victoryAnim.fired = false;
    victoryAnim.exploded = false;
    victoryAnim.centerArrived = false;
    victoryAnim.diveStartX = 0;
    victoryAnim.diveStartY = 0;
    victoryAnim.diveTrail = [];
    victoryAnim.angle = player.angle;
    victoryAnim.radius = player.radius;
    const mRail = playMode === "rail" ? getRailMetrics() : null;
    const vCoreWorld = mRail ? railToWorld(mRail.coreX, 0) : { x: cx, y: cy };
    const vAnchorWorld = mRail ? railToWorld(mRail.playerX, railPlayerY) : { x: cx + Math.cos(player.angle) * player.radius, y: cy + Math.sin(player.angle) * player.radius };
    const vRailCenter = mRail ? railToWorld(mRail.playerX, 0) : null;
    victoryAnim.isRail = playMode === "rail";
    victoryAnim.coreX = vCoreWorld.x;
    victoryAnim.coreY = vCoreWorld.y;
    victoryAnim.anchorX = vAnchorWorld.x;
    victoryAnim.anchorY = vAnchorWorld.y;
    victoryAnim.railCenterX = vRailCenter ? vRailCenter.x : vAnchorWorld.x;
    victoryAnim.railCenterY = vRailCenter ? vRailCenter.y : vAnchorWorld.y;
    if (mRail && vRailCenter) {
      const rdx = vCoreWorld.x - vRailCenter.x;
      const rdy = vCoreWorld.y - vRailCenter.y;
      const rdLen = Math.max(1, Math.hypot(rdx, rdy));
      victoryAnim.railDirX = rdx / rdLen;
      victoryAnim.railDirY = rdy / rdLen;
    } else {
      victoryAnim.railDirX = Math.cos(railAngle);
      victoryAnim.railDirY = Math.sin(railAngle);
    }
    victoryAnim.px = victoryAnim.anchorX;
    victoryAnim.py = victoryAnim.anchorY;
    victoryAnim.lift = 0;
    victoryAnim.crackProg = 0;
    victoryAnim.splitGap = 0;
    victoryAnim.scale = 1;
    victoryAnim.skin = equippedSkin || "default";
    victoryAnim.color = playMode === "chroma" ? CHROMA_COLORS[player.lane].hex : getSkinColor(sector);
    victoryAnim.coreColor = playMode === "chroma" ? CHROMA_COLORS[player.lane].core : sector.playerCore;
    victoryAnim.leapTrail = [{ x: victoryAnim.anchorX, y: victoryAnim.anchorY }];
    victoryAnim.shards = [];
    victoryAnim.faults = Array.from({ length: 7 }, (_, i) => ({
      angle: (i / 7) * TWO_PI + (Math.random() - 0.5) * 0.35,
      bend1: (Math.random() - 0.5) * 0.42,
      bend2: (Math.random() - 0.5) * 0.48,
      branchAngle: (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.35),
      lenScale: 0.92 + Math.random() * 0.38,
    }));

    // Seismic Orbital Rail-Cannon charge-up + brief silence before firing
    playVictoryChargeSound();
    vibrate([20, 25, 35]);

    const lvl = CAMPAIGN_LEVELS[activeCampaignLevelIndex];
    const campCfg = getCampaignLevelConfig(campaignPlayMode, lvl);
    const md = getCampaignModeData(campaignPlayMode);
    const star1 = true;
    const star2 = !runShieldBroken && !usedRevive;
    const star3 =
      campCfg.goalType === "boss"
        ? elapsed <= (lvl.star3Target || 55)
        : campCfg.goalType === "chroma"
        ? runOrbsCollected >= Math.max(3, Math.floor(lvl.id / 2) + 2)
        : campCfg.goalType === "hunter"
        ? hunterFuel >= 8
        : lvl.star3Type === "clearTime"
        ? elapsed <= lvl.star3Target
        : runCloseCalls >= lvl.star3Target;
    const earnedStars = 1 + (star2 ? 1 : 0) + (star3 ? 1 : 0);
    victoryAnim.stars = [star1, star2, star3];

    const prevStars = Number(md.stars[lvl.id] || 0);
    const newStars = Math.max(0, earnedStars - prevStars);
    if (earnedStars > prevStars) md.stars[lvl.id] = earnedStars;
    if (lvl.id >= md.unlocked && lvl.id < CAMPAIGN_LEVELS.length) {
      md.unlocked = lvl.id + 1;
    }
    saveCampaign();

    const reward = ((prevStars === 0 ? lvl.dustReward : Math.round(lvl.dustReward * 0.35)) + newStars * 15) * (dailyTrialActive ? 2 : 1);
    stardust += reward;
    runDustEarned += reward;
    pilotXp += 50 + earnedStars * 25;
    if (!chestData.ready) {
      chestData.runs = Math.min(3, chestData.runs + (campCfg.goalType === "boss" || campCfg.isMilestone ? 3 : 1));
      if (chestData.runs >= 3) chestData.ready = true;
      saveChest();
    }
    saveProgression();

    // Trophy checks
    if (lvl.id === 1) unlockTrophy("first_clear");
    if (earnedStars === 3) unlockTrophy("flawless");
    if (campCfg.goalType === "boss") unlockTrophy("titan_slayer");
    if (lvl.id === 50) unlockTrophy("campaign_done");
    const totalStars = getTotalCampaignStars();
    if (totalStars >= 15) unlockTrophy("star_15");
    if (totalStars >= 150) unlockTrophy("star_45");

    const modeName = MODES[campaignPlayMode]?.name || "CAMPAIGN";
    victorySectorLabel.textContent = `${modeName} · LEVEL ${lvl.id} CLEARED`;
    victoryRewardText.textContent = `+${reward.toLocaleString()} ✦ Stardust Chest${newStars > 0 ? ` (+${newStars} NEW ★!)` : ""}`;
    const star3Desc =
      campCfg.goalType === "boss"
        ? `Beat in under ${lvl.star3Target || 55}s`
        : campCfg.goalType === "chroma"
        ? `Collect ${Math.max(3, Math.floor(lvl.id / 2) + 2)} Orbs`
        : campCfg.goalType === "hunter"
        ? "Finish with 8s+ Fuel left"
        : lvl.star3Text;
    victoryChecklistEl.innerHTML = `
      <div class="star-check-row done">★ Level ${lvl.id} Cleared</div>
      <div class="star-check-row ${star2 ? "done" : ""}">${star2 ? "★" : "☆"} Flawless Run (No Shield Break / Revive)</div>
      <div class="star-check-row ${star3 ? "done" : ""}">${star3 ? "★" : "☆"} ${star3Desc}</div>
    `;
    nextLevelBtn.classList.toggle("hidden", activeCampaignLevelIndex >= CAMPAIGN_LEVELS.length - 1);

    [vStar1, vStar2, vStar3].forEach((el) => el.classList.remove("earned"));
    updateHud();
  }

  function triggerGameOver() {
    if (state === "GAME_OVER" || state === "VICTORY_ANIM" || state === "VICTORY") return;
    state = "GAME_OVER";
    hideTutorialBanner();
    markFirstRunCompleted();
    pauseBtn.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    playCrashSound();
    vibrate([70, 40, 120]);
    shakeTime = 0.32;
    shakeIntensity = 13;

    const sector = SECTORS[currentSectorIndex];
    const deathPos =
      isRailSubActive()
        ? railToWorld(getRailMetrics().playerX, railPlayerY)
        : {
            x: cx + Math.cos(player.angle) * player.radius,
            y: cy + Math.sin(player.angle) * player.radius,
          };
    const px = deathPos.x;
    const py = deathPos.y;
    spawnParticles(px, py, sector.accent, 26, 250);
    spawnParticles(px, py, sector.hazard, 20, 210);
    spawnRingWave(px, py, 95, sector.hazard, 3);

    const scoreDust = Math.floor(score / 10);
    if (scoreDust > 0) {
      stardust += scoreDust;
      runDustEarned += scoreDust;
    }

    const prevRank = getRankInfo(pilotXp);
    const xpEarned = Math.max(8, score + runCloseCalls * 6 + runSmashes * 8);
    pilotXp += xpEarned;
    const newRank = getRankInfo(pilotXp);
    if (newRank.lvl > prevRank.lvl) {
      const rankBonus = 40;
      stardust += rankBonus;
      runDustEarned += rankBonus;
      if (rankUpToastTimer) clearTimeout(rankUpToastTimer);
      rankUpToastTimer = setTimeout(() => {
        rankUpToastTimer = null;
        showToast(`RANK UP · LVL ${newRank.lvl}`, `${newRank.title} (+${rankBonus} ✦)`);
        playMilestoneSound();
      }, 320);
    }
    saveProgression();

    let isNewBest = false;
    const prevBest = getModeBest(currentMode);
    if (score > prevBest) {
      setModeBest(score, currentMode);
      isNewBest = true;
    }
    const modeBest = getModeBest(currentMode);

    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    if (activeLvl) {
      const campCfg = getCampaignLevelConfig(campaignPlayMode, activeLvl);
      const md = getCampaignModeData(campaignPlayMode);
      const pct =
        campCfg.goalType === "boss"
          ? Math.max(0, Math.round((1 - titanHp / Math.max(1, titanMaxHp)) * 100))
          : campCfg.goalType === "chroma"
          ? Math.min(99, Math.floor((chromaShatters / Math.max(1, campCfg.target)) * 100))
          : campCfg.goalType === "hunter"
          ? Math.min(99, Math.floor((hunterWaveKills / Math.max(1, campCfg.target)) * 100))
          : Math.min(99, Math.floor((campaignOrbProgress / Math.max(1, campCfg.target)) * 100));
      gameOverSectorEl.textContent = `${MODES[campaignPlayMode].name} · LEVEL ${activeLvl.id}`;
      finalScoreLabelEl.textContent = "PROGRESS";
      finalBestLabelEl.textContent = "STARS";
      finalScoreEl.textContent = `${pct}%`;
      finalBestEl.textContent = `${Number(md.stars[activeLvl.id] || 0)}/3 ★`;
      if (pct >= 75) {
        nudgeTag.textContent = `SO CLOSE! YOU REACHED ${pct}% — TRY AGAIN!`;
        nudgeTag.classList.remove("hidden");
      } else {
        nudgeTag.classList.add("hidden");
      }
    } else {
      gameOverSectorEl.textContent =
        currentMode === "classic"
          ? `LVL ${modeLevel} · ${sector.name}`
          : `${MODES[currentMode].name} · LVL ${modeLevel}`;
      finalScoreLabelEl.textContent = "SCORE";
      finalBestLabelEl.textContent = "BEST";
      finalScoreEl.textContent = String(score);
      finalBestEl.textContent = String(modeBest);
      if (isNewBest) {
        nudgeTag.textContent = `NEW ${MODES[currentMode].name} RECORD!`;
        nudgeTag.classList.remove("hidden");
      } else if (prevBest > 0 && prevBest - score > 0 && prevBest - score <= 15) {
        nudgeTag.textContent = `SO CLOSE! ONLY ${prevBest - score} AWAY FROM BEST!`;
        nudgeTag.classList.remove("hidden");
      } else {
        nudgeTag.classList.add("hidden");
      }
    }
    runSummaryEl.textContent = `+${runDustEarned} ✦ Stardust earned${dailyTrialActive ? " (2x Daily Trial!)" : ""}`;

    // Increment Mystery Chest open loop (every 3 runs)
    if (!chestData.ready) {
      chestData.runs = Math.min(3, chestData.runs + 1);
      if (chestData.runs >= 3) chestData.ready = true;
      saveChest();
    }

    // Rival leaderboard chase nudge
    const nextRival = getNextRival(currentMode, currentMode === "campaign" ? getTotalCampaignStars() : modeBest);
    if (nextRival && currentMode !== "campaign") {
      const gap = nextRival.score - score;
      if (gap > 0) {
        rivalNudgeEl.textContent = `🏅 ${gap} pts away from overtaking ${nextRival.name} (${nextRival.score})!`;
        rivalNudgeEl.classList.remove("hidden");
      } else {
        rivalNudgeEl.textContent = `🏅 You beat ${nextRival.name}'s score!`;
        rivalNudgeEl.classList.remove("hidden");
      }
    } else {
      rivalNudgeEl.classList.add("hidden");
    }

    // Fail-better actionable tactical tip
    failTipEl.textContent = getFailBetterTip(lastDeathCause);
    failTipEl.classList.remove("hidden");

    overRankLabel.textContent = `LVL ${newRank.lvl} · ${newRank.title}`;
    overXpGain.textContent = `+${xpEarned} XP`;
    overXpFill.style.width = `${prevRank.lvl === newRank.lvl ? prevRank.pct : 0}%`;
    requestAnimationFrame(() => {
      overXpFill.style.width = `${newRank.pct}%`;
    });

    reviveBtn.classList.toggle("hidden", usedRevive || (currentMode !== "campaign" && score < 20) || stardust < REVIVE_COST);

    renderMissions(gameOverMissionsEl);
    syncRetentionBadges();
    updateHud();

    if (gameOverOverlayTimer) clearTimeout(gameOverOverlayTimer);
    gameOverOverlayTimer = setTimeout(() => {
      gameOverOverlayTimer = null;
      if (state === "GAME_OVER") {
        gameOverOverlay.classList.remove("hidden");
      }
    }, 240);
  }

  function switchLane() {
    if (state !== "PLAYING") return;
    firstTapDone = true;
    advanceTutorialSwap();
    initAudio();
    const sector = SECTORS[currentSectorIndex];
    const oldLane = player.lane;
    player.lane = player.lane === 0 ? 1 : 0;
    dashPhaseTimer = 0.24;
    playSwapSound(player.lane === 1);
    vibrate(12);
    corePulse = 1;
    if (!reducedMotion) cameraZoom = Math.max(cameraZoom, 1.012);

    const playMode = getActivePlayMode();
    const railSwapActive = isRailSubActive();
    const mRailSwap = railSwapActive ? getRailMetrics() : null;
    const swapPos = mRailSwap ? railToWorld(mRailSwap.playerX, railPlayerY) : { x: cx + Math.cos(player.angle) * player.radius, y: cy + Math.sin(player.angle) * player.radius };
    const px = swapPos.x;
    const py = swapPos.y;
    const swapColor = playMode === "chroma" ? CHROMA_COLORS[player.lane].hex : railSwapActive ? (player.lane === 0 ? "#22d3ee" : "#fbbf24") : playMode === "drift" ? "#38bdf8" : sector.accent;
    spawnParticles(px, py, swapColor, 9, 125);
    spawnRingWave(px, py, 40, swapColor, 2.2);

    // Hunter mode: brief dash-surge when switching rings!
    if (playMode === "hunter") {
      hunterSurge = 0.24;
    }

    // Close Call dodge detection (Classic, Dual-Core, Campaign, Titan Slayer)
    if (playMode !== "hunter" && playMode !== "chroma") {
      const twinOldLane = 1 - oldLane;
      const twinAngleNow = normalizeAngle(player.angle + Math.PI);
      for (const h of hazards) {
        if (!h.active || h.phasedOut || h.grazed) continue;
        let matchedPx = px;
        let matchedPy = py;
        let hitClose = false;
        if (h.lane === oldLane) {
          const ahead = normalizeAngle((h.angle - player.angle) * player.direction);
          if (ahead < h.arcSpan * 0.5 + 0.44 || angleDiff(player.angle, h.angle) < h.arcSpan * 0.5 + 0.25) {
            hitClose = true;
          }
        }
        if (!hitClose && playMode === "dual" && h.lane === twinOldLane) {
          const tAhead = normalizeAngle((h.angle - twinAngleNow) * player.direction);
          if (tAhead < h.arcSpan * 0.5 + 0.44 || angleDiff(twinAngleNow, h.angle) < h.arcSpan * 0.5 + 0.25) {
            hitClose = true;
            matchedPx = cx + Math.cos(twinAngleNow) * player.twinRadius;
            matchedPy = cy + Math.sin(twinAngleNow) * player.twinRadius;
          }
        }
        if (hitClose) {
          h.grazed = true;
          runCloseCalls += 1;
          const pts = addScore(3);
          addFever(20);
          hitStopTimer = Math.max(hitStopTimer, 0.026);
          cameraZoom = Math.max(cameraZoom, 1.035);
          const hr = laneRadius(h.lane);
          const hx = cx + Math.cos(h.angle) * hr;
          const hy = cy + Math.sin(h.angle) * hr;
          spawnGrazeArc(matchedPx, matchedPy, hx, hy, 0.28, "#fde047");
          if (isTitanBattle()) {
            titanCharge = Math.min(100, titanCharge + 28);
          }
          playNearMissSound();
          vibrate(16);
          spawnParticles(matchedPx, matchedPy, "#fde047", 12, 165);
          spawnRingWave(matchedPx, matchedPy, 50, "#fde047", 2.2);
          spawnFloatingText(matchedPx, matchedPy - 16, `CLOSE CALL +${pts}`, "#fde047");
          advanceMission("near_miss", 1);
          if (runCloseCalls >= 5) unlockTrophy("close_call_5");
          updateHud();
          break;
        }
      }
    }
  }

  // --- Fairness & Anti-Pinch Solver (Classic & Dual-Core, adaptive to high speeds) ---
  function getMinCrossLaneGap(arcA, arcB) {
    return (arcA + arcB) * 0.5 + Math.max(0.76, player.angularSpeed * 0.36);
  }

  function getMinSameLaneGap(arcA, arcB) {
    return (arcA + arcB) * 0.5 + Math.max(0.50, player.angularSpeed * 0.22);
  }

  function isHazardSpotFair(lane, angle, arcSpan) {
    const playMode = getActivePlayMode();
    const minSpawnDist = Math.max(1.18, Math.min(2.1, player.angularSpeed * 0.44));
    if (angleDiff(angle, player.angle) < minSpawnDist) return false;
    if (playMode === "dual") {
      // Never spawn right on top of the twin orb either!
      const twinAngle = normalizeAngle(player.angle + Math.PI);
      if (angleDiff(angle, twinAngle) < minSpawnDist) return false;
    }
    if (lane === 1) {
      for (const f of solarFlares) {
        if (angleDiff(f.angle, angle) < 0.78) return false;
      }
    }
    for (const h of hazards) {
      const dist = angleDiff(h.angle, angle);
      const minGap =
        h.lane === lane
          ? getMinSameLaneGap(h.arcSpan, arcSpan)
          : getMinCrossLaneGap(h.arcSpan, arcSpan);
      if (dist < minGap) return false;

      // Dual-Core antipodal fairness: never trap Orb A on lane X and Orb B on lane X at exact opposite angles!
      if (playMode === "dual" && h.lane === lane) {
        const oppAngle = normalizeAngle(angle + Math.PI);
        if (angleDiff(h.angle, oppAngle) < getMinCrossLaneGap(h.arcSpan, arcSpan)) {
          return false;
        }
      }
    }
    return true;
  }

  function resolveHazardPinches() {
    const isDual = getActivePlayMode() === "dual";
    const twinAngle = normalizeAngle(player.angle + Math.PI);
    const safePush = (h, nextAng) => {
      if (angleDiff(nextAng, player.angle) < 0.55) return false;
      if (isDual && angleDiff(nextAng, twinAngle) < 0.55) return false;
      h.angle = nextAng;
      return true;
    };
    for (let i = 0; i < hazards.length; i++) {
      for (let j = i + 1; j < hazards.length; j++) {
        const a = hazards[i];
        const b = hazards[j];
        const minGap =
          a.lane === b.lane
            ? getMinSameLaneGap(a.arcSpan, b.arcSpan)
            : getMinCrossLaneGap(a.arcSpan, b.arcSpan);

        const delta = signedAngleDelta(a.angle, b.angle);
        const absDist = Math.abs(delta);
        if (absDist < minGap) {
          const dir = delta >= 0 ? 1 : -1;
          const push = (minGap - absDist) * 0.52;
          if (a.driftSpeed !== 0 && b.driftSpeed === 0) {
            if (safePush(a, normalizeAngle(a.angle - dir * push * 2))) {
              a.driftSpeed = -dir * Math.abs(a.driftSpeed);
            }
          } else if (b.driftSpeed !== 0 && a.driftSpeed === 0) {
            if (safePush(b, normalizeAngle(b.angle + dir * push * 2))) {
              b.driftSpeed = dir * Math.abs(b.driftSpeed);
            }
          } else {
            if (safePush(a, normalizeAngle(a.angle - dir * push)) && a.driftSpeed !== 0) {
              a.driftSpeed = -dir * Math.abs(a.driftSpeed);
            }
            if (safePush(b, normalizeAngle(b.angle + dir * push)) && b.driftSpeed !== 0) {
              b.driftSpeed = dir * Math.abs(b.driftSpeed);
            }
          }
        }
      }
    }
  }

  function spawnHazard() {
    const sector = SECTORS[currentSectorIndex];
    const playMode = getActivePlayMode();
    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    const hTier = getUnlockedHazardTier(activeLvl);
    const difficulty = Math.min(1, elapsed / 85);
    const arcSpan = playMode === "dual" ? 0.17 + Math.random() * 0.07 : 0.18 + Math.random() * 0.1;

    for (let attempt = 0; attempt < 14; attempt++) {
      const lane = Math.random() < 0.5 ? 0 : 1;
      const leadAngle = 1.35 + Math.random() * 2.5;
      const angle = normalizeAngle(player.angle + player.direction * leadAngle);

      if (!isHazardSpotFair(lane, angle, arcSpan)) continue;

      const moves = playMode === "classic" && elapsed > 14 && Math.random() < 0.35 + difficulty * 0.3;
      const driftSpeed = moves
        ? (0.28 + difficulty * 0.34) * (Math.random() < 0.5 ? -1 : 1)
        : 0;

      const allowPhantom = hTier >= 3;
      const isPhantom = playMode === "classic" && allowPhantom && Math.random() < 0.28;
      const isHopper = !isPhantom && hTier >= 4 && playMode !== "dual" && Math.random() < 0.24;
      const isSplitter = !isPhantom && !isHopper && hTier >= 7 && Math.random() < 0.22;
      const warmup = 0.9 - difficulty * 0.18;

      hazards.push({
        lane,
        angle,
        arcSpan,
        driftSpeed,
        warmup,
        maxWarmup: warmup,
        life: 5.8 + Math.random() * 2.2,
        active: false,
        grazed: false,
        isPhantom,
        phaseTimer: Math.random() * 2,
        phasedOut: false,
        isHopper,
        hopTimer: isHopper ? 1.55 : 0,
        hopWarn: 0,
        isSplitter,
        splitTimer: isSplitter ? 1.45 : 0,
        hasSplit: false,
      });
      return;
    }
  }

  function spawnTierHazard(hTier, playMode) {
    if (hTier < 5) return;
    const maxOH = hTier >= 8 ? 2 : 1;
    if (orbitalHazards.length >= maxOH) return;
    const compatible = playMode === "chroma" || playMode === "hunter";
    const pool = compatible ? ["bomb", "meteor"] : ["bomb"];
    if (!compatible && hTier >= 6) pool.push("meteor");
    if (!compatible && hTier >= 8) pool.push("vortex");
    if (!compatible && hTier >= 9) pool.push("tether");
    if (!compatible && hTier >= 10) pool.push("apex");
    const type = pool[Math.floor(Math.random() * pool.length)];
    const lane = Math.random() < 0.5 ? 0 : 1;
    const angle = normalizeAngle(player.angle + player.direction * (1.45 + Math.random() * 2.2));
    if (type === "bomb") {
      orbitalHazards.push({ type: "bomb", lane, angle, warmup: 1.55, maxWarmup: 1.55, blastTimer: 0.45, active: false, exploded: false });
    } else if (type === "meteor") {
      orbitalHazards.push({ type: "meteor", angle, radius: Math.max(18, innerRadius * 0.34), warmup: 0.85, maxWarmup: 0.85, speed: (outerRadius - innerRadius * 0.34) / 0.52, active: false });
    } else if (type === "vortex") {
      orbitalHazards.push({ type: "vortex", lane, angle, life: 4.8, maxLife: 4.8, pulse: 0 });
    } else if (type === "tether") {
      orbitalHazards.push({ type: "tether", lane, angle, span: 0.34, life: 4.6, cycle: 0, on: false });
    } else {
      orbitalHazards.push({ type: "apex", lane, angle, oppAngle: normalizeAngle(angle + Math.PI), speed: 1.15, life: 4.2, warmup: 0.85, active: false });
    }
  }

  function updateOrbitalHazards(dt, rawDt, px, py, tx, ty, ex, ey, playMode) {
    const playerLaneApprox = Math.abs(player.radius - innerRadius) < Math.abs(player.radius - outerRadius) ? 0 : 1;
    const laneDist = Math.abs(player.radius - laneRadius(playerLaneApprox));
    const twinAngle = normalizeAngle(player.angle + Math.PI);
    const twinLaneApprox = Math.abs(player.twinRadius - innerRadius) < Math.abs(player.twinRadius - outerRadius) ? 0 : 1;
    const twinLaneDist = Math.abs(player.twinRadius - laneRadius(twinLaneApprox));
    const echoAngle = normalizeAngle(player.angle + Math.PI);
    const echoLane = player.lane === 0 ? 1 : 0;

    for (let i = orbitalHazards.length - 1; i >= 0; i--) {
      const o = orbitalHazards[i];
      if (o.type === "bomb") {
        if (!o.exploded) {
          o.warmup -= dt;
          if (o.warmup <= 0) {
            o.exploded = true;
            o.active = true;
            const r = laneRadius(o.lane);
            spawnRingWave(cx + Math.cos(o.angle) * r, cy + Math.sin(o.angle) * r, 58, "#fb923c", 3.2);
            playTone(155, 0.2, "triangle", 0.11, 58);
          }
        } else {
          o.blastTimer -= dt;
          const hitP = o.lane === playerLaneApprox && laneDist < playerSize * 1.25 && angleDiff(player.angle, o.angle) < 0.28;
          const hitT = playMode === "dual" && o.lane === twinLaneApprox && twinLaneDist < playerSize * 1.25 && angleDiff(twinAngle, o.angle) < 0.28;
          if ((hitP || hitT) && dashPhaseTimer <= 0) {
            if (overdriveTimer > 0) {
              addScore(5); playSmashSound(); orbitalHazards.splice(i, 1); continue;
            }
            if (handlePlayerHit(hitP ? px : tx, hitP ? py : ty, () => orbitalHazards.splice(i, 1), "bomb")) return true;
            continue;
          }
          if (echoTimer > 0 && overdriveTimer <= 0 && o.lane === echoLane && angleDiff(echoAngle, o.angle) < 0.28) {
            shatterMirrorEcho(ex, ey);
          }
          if (o.blastTimer <= 0) orbitalHazards.splice(i, 1);
        }
      } else if (o.type === "meteor") {
        if (!o.active) {
          o.warmup -= dt;
          if (o.warmup <= 0) { o.active = true; playTone(210, 0.16, "sawtooth", 0.06, 95); }
        } else {
          o.radius += o.speed * dt;
          const mx = cx + Math.cos(o.angle) * o.radius;
          const my = cy + Math.sin(o.angle) * o.radius;
          const hitP = Math.hypot(px - mx, py - my) < playerSize * 1.55;
          const hitT = playMode === "dual" && Math.hypot(tx - mx, ty - my) < playerSize * 1.55;
          if ((hitP || hitT) && dashPhaseTimer <= 0) {
            if (overdriveTimer > 0) {
              addScore(5); playSmashSound(); spawnParticles(mx, my, "#fde047", 14, 170); orbitalHazards.splice(i, 1); continue;
            }
            if (handlePlayerHit(hitP ? px : tx, hitP ? py : ty, () => orbitalHazards.splice(i, 1), "meteor")) return true;
            continue;
          }
          if (o.radius > outerRadius + 44) orbitalHazards.splice(i, 1);
        }
      } else if (o.type === "vortex") {
        o.life -= dt;
        o.pulse += rawDt * 6;
        const hitP = o.lane === playerLaneApprox && laneDist < playerSize * 1.2 && angleDiff(player.angle, o.angle) < 0.12;
        const hitT = playMode === "dual" && o.lane === twinLaneApprox && twinLaneDist < playerSize * 1.2 && angleDiff(twinAngle, o.angle) < 0.12;
        if ((hitP || hitT) && dashPhaseTimer <= 0) {
          if (overdriveTimer > 0) { addScore(5); playSmashSound(); orbitalHazards.splice(i, 1); continue; }
          if (handlePlayerHit(hitP ? px : tx, hitP ? py : ty, () => orbitalHazards.splice(i, 1), "vortex")) return true;
          continue;
        }
        if (o.life <= 0) orbitalHazards.splice(i, 1);
      } else if (o.type === "tether") {
        o.life -= dt;
        o.cycle += dt;
        o.on = (o.cycle % 2.0) > 0.9;
        if (o.on) {
          const hitP = o.lane === playerLaneApprox && laneDist < playerSize * 1.2 && angleDiff(player.angle, o.angle) < o.span * 0.5;
          const hitT = playMode === "dual" && o.lane === twinLaneApprox && twinLaneDist < playerSize * 1.2 && angleDiff(twinAngle, o.angle) < o.span * 0.5;
          if ((hitP || hitT) && dashPhaseTimer <= 0) {
            if (overdriveTimer > 0) { addScore(5); playSmashSound(); orbitalHazards.splice(i, 1); continue; }
            if (handlePlayerHit(hitP ? px : tx, hitP ? py : ty, () => orbitalHazards.splice(i, 1), "tether")) return true;
            continue;
          }
        }
        if (o.life <= 0) orbitalHazards.splice(i, 1);
      } else if (o.type === "apex") {
        if (!o.active) {
          o.warmup -= dt;
          if (o.warmup <= 0) o.active = true;
        } else {
          o.life -= dt;
          o.angle = normalizeAngle(o.angle + o.speed * dt);
          o.oppAngle = normalizeAngle(o.oppAngle - o.speed * dt);
          const minP = Math.min(angleDiff(player.angle, o.angle), angleDiff(player.angle, o.oppAngle));
          const minT = Math.min(angleDiff(twinAngle, o.angle), angleDiff(twinAngle, o.oppAngle));
          const hitP = o.lane === playerLaneApprox && laneDist < playerSize * 1.2 && minP < 0.14;
          const hitT = playMode === "dual" && o.lane === twinLaneApprox && twinLaneDist < playerSize * 1.2 && minT < 0.14;
          if ((hitP || hitT) && dashPhaseTimer <= 0) {
            if (overdriveTimer > 0) { addScore(5); playSmashSound(); orbitalHazards.splice(i, 1); continue; }
            if (handlePlayerHit(hitP ? px : tx, hitP ? py : ty, () => orbitalHazards.splice(i, 1), "apex")) return true;
            continue;
          }
          if (o.life <= 0) orbitalHazards.splice(i, 1);
        }
      }
    }
    return false;
  }

  function renderOrbitalHazards() {
    for (const o of orbitalHazards) {
      ctx.save();
      if (o.type === "bomb") {
        const r = laneRadius(o.lane);
        const bx = cx + Math.cos(o.angle) * r;
        const by = cy + Math.sin(o.angle) * r;
        if (!o.exploded) {
          const prog = 1 - Math.max(0, o.warmup / o.maxWarmup);
          const blink = prog > 0.6 && Math.floor(bgTime * (10 + prog * 14)) % 2 === 0;
          const diodeCol = prog > 0.65 ? (blink ? "#ffe4e6" : "#f43f5e") : "#fb923c";
          const ringR = 16 + (1 - prog) * 14;
          ctx.save();
          ctx.translate(bx, by);
          unsquashInOrbitCam();

          // CRT segmented countdown reticle + 8 tick marks
          ctx.strokeStyle = `rgba(251, 146, 60, ${0.28 + prog * 0.6})`;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.arc(0, 0, ringR, -Math.PI * 0.5, -Math.PI * 0.5 + TWO_PI * Math.max(0.08, 1 - prog));
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = `rgba(148, 163, 184, ${0.35 + prog * 0.4})`;
          ctx.lineWidth = 1.2;
          for (let k = 0; k < 8; k++) {
            const ka = (k * TWO_PI) / 8;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ka) * (ringR - 2.5), Math.sin(ka) * (ringR - 2.5));
            ctx.lineTo(Math.cos(ka) * (ringR + 2.5), Math.sin(ka) * (ringR + 2.5));
            ctx.stroke();
          }

          // 4 radial stabilizer fins
          ctx.rotate(o.angle + Math.PI * 0.25);
          ctx.fillStyle = "#334155";
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 1.2;
          for (let f = 0; f < 4; f++) {
            const fa = f * Math.PI * 0.5;
            ctx.save();
            ctx.rotate(fa);
            ctx.beginPath();
            ctx.moveTo(7, -3.2);
            ctx.lineTo(13.5, -2);
            ctx.lineTo(13.5, 2);
            ctx.lineTo(7, 3.2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }

          // Octagonal gunmetal casing + steel bevel
          const hr = 9.5 + prog * 2.2;
          ctx.fillStyle = "#111827";
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const sa = (s * TWO_PI) / 8 + Math.PI / 8;
            const px = Math.cos(sa) * hr;
            const py = Math.sin(sa) * hr;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Inner recessed ring & pulsing thermal diode
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(0, 0, hr * 0.62, 0, TWO_PI);
          ctx.stroke();
          ctx.fillStyle = `rgba(244, 63, 94, ${0.25 + prog * 0.35})`;
          ctx.beginPath();
          ctx.arc(0, 0, hr * 0.55, 0, TWO_PI);
          ctx.fill();
          ctx.fillStyle = diodeCol;
          ctx.beginPath();
          ctx.arc(0, 0, hr * 0.32, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        } else {
          // Multi-layered thermal shock-arc blast
          const fade = Math.max(0, o.blastTimer / 0.45);
          const span = 0.3 + (1 - fade) * 0.08;
          ctx.lineCap = "butt";
          ctx.beginPath();
          ctx.arc(cx, cy, r, o.angle - span, o.angle + span);
          ctx.lineWidth = 26 * fade;
          ctx.strokeStyle = `rgba(249, 115, 22, ${0.28 * fade})`;
          ctx.stroke();
          ctx.lineWidth = 16 * fade;
          ctx.strokeStyle = `rgba(244, 63, 94, ${0.65 * fade})`;
          ctx.stroke();
          ctx.lineWidth = 9 * fade;
          ctx.strokeStyle = "#fb923c";
          ctx.stroke();
          ctx.lineWidth = 3.5 * fade;
          ctx.strokeStyle = "#fef9c3";
          ctx.stroke();
          // Shockwave containment brackets
          for (const edge of [o.angle - span, o.angle + span]) {
            const ex1 = cx + Math.cos(edge) * (r - 12 * fade);
            const ey1 = cy + Math.sin(edge) * (r - 12 * fade);
            const ex2 = cx + Math.cos(edge) * (r + 12 * fade);
            const ey2 = cy + Math.sin(edge) * (r + 12 * fade);
            ctx.strokeStyle = `rgba(203, 213, 225, ${0.8 * fade})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(ex1, ey1);
            ctx.lineTo(ex2, ey2);
            ctx.stroke();
          }
        }
      } else if (o.type === "meteor") {
        const startR = Math.max(18, innerRadius * 0.34);
        const endR = outerRadius + 24;
        const cosA = Math.cos(o.angle);
        const sinA = Math.sin(o.angle);
        const sx = cx + cosA * startR;
        const sy = cy + sinA * startR;
        const ex = cx + cosA * endR;
        const ey = cy + sinA * endR;
        if (!o.active) {
          const prog = 1 - Math.max(0, o.warmup / o.maxWarmup);
          // Tactical dotted rangefinder sightline
          ctx.strokeStyle = `rgba(253, 224, 71, ${0.22 + prog * 0.55})`;
          ctx.lineWidth = 1.6 + prog * 1.4;
          ctx.setLineDash([4, 6]);
          ctx.lineDashOffset = -bgTime * 48;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          ctx.setLineDash([]);
          // Rangefinder perpendicular calibration ticks
          ctx.strokeStyle = `rgba(251, 146, 60, ${0.35 + prog * 0.5})`;
          ctx.lineWidth = 1.4;
          for (let t = 1; t <= 4; t++) {
            const tr = startR + ((endR - startR) * t) / 5;
            const tx = cx + cosA * tr;
            const ty = cy + sinA * tr;
            ctx.beginPath();
            ctx.moveTo(tx - sinA * 5, ty + cosA * 5);
            ctx.lineTo(tx + sinA * 5, ty - cosA * 5);
            ctx.stroke();
          }
        } else {
          const mx = cx + cosA * o.radius;
          const my = cy + sinA * o.radius;
          ctx.translate(mx, my);
          ctx.rotate(o.angle);
          // Twin heated reentry wake streaks
          ctx.strokeStyle = "rgba(251, 146, 60, 0.55)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-6, -4.5); ctx.lineTo(-24, -6.5);
          ctx.moveTo(-6, 4.5); ctx.lineTo(-24, 6.5);
          ctx.stroke();
          ctx.strokeStyle = "rgba(253, 224, 71, 0.45)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(-8, 0); ctx.lineTo(-28, 0);
          ctx.stroke();

          // Faceted metallic-slate dart chassis
          ctx.fillStyle = "#1e293b";
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(15, 0);
          ctx.lineTo(2, -6.5);
          ctx.lineTo(-10, -8);
          ctx.lineTo(-6, 0);
          ctx.lineTo(-10, 8);
          ctx.lineTo(2, 6.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Spine bevel highlight
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-6, 0);
          ctx.lineTo(8, 0);
          ctx.stroke();

          // Superheated molten-amber nose cone
          ctx.fillStyle = "#fb923c";
          ctx.beginPath();
          ctx.moveTo(16, 0);
          ctx.lineTo(5, -4);
          ctx.lineTo(7, 0);
          ctx.lineTo(5, 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.moveTo(15, 0);
          ctx.lineTo(8, -2.2);
          ctx.lineTo(8, 2.2);
          ctx.closePath();
          ctx.fill();
        }
      } else if (o.type === "vortex") {
        const r = laneRadius(o.lane);
        const vx = cx + Math.cos(o.angle) * r;
        const vy = cy + Math.sin(o.angle) * r;
        ctx.translate(vx, vy);
        unsquashInOrbitCam();

        // Outer counter-rotating CRT phase ring (sky)
        ctx.save();
        ctx.rotate(-o.pulse * 0.85);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, TWO_PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Mid counter-rotating CRT phase ring (violet)
        ctx.save();
        ctx.rotate(o.pulse * 1.25);
        ctx.strokeStyle = "rgba(168, 85, 247, 0.88)";
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, TWO_PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Dark machined steel aperture ring with 4 bolts
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, TWO_PI);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#cbd5e1";
        for (let b = 0; b < 4; b++) {
          const ba = b * Math.PI * 0.5 + o.pulse * 0.25;
          ctx.beginPath();
          ctx.arc(Math.cos(ba) * 11, Math.sin(ba) * 11, 1.3, 0, TWO_PI);
          ctx.fill();
        }

        // Recessed glowing phosphor singularity pinpoint
        ctx.fillStyle = "rgba(168, 85, 247, 0.45)";
        ctx.beginPath();
        ctx.arc(0, 0, 6.2, 0, TWO_PI);
        ctx.fill();
        ctx.fillStyle = "#e9d5ff";
        ctx.beginPath();
        ctx.arc(0, 0, 2.8, 0, TWO_PI);
        ctx.fill();
      } else if (o.type === "tether") {
        const r = laneRadius(o.lane);
        const a1 = o.angle - o.span * 0.5;
        const a2 = o.angle + o.span * 0.5;
        if (o.on) {
          // Glow envelope along curved arc
          ctx.beginPath();
          ctx.arc(cx, cy, r, a1, a2);
          ctx.lineWidth = 10;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.26)";
          ctx.stroke();
          // Jagged high-voltage arc segments
          const segs = 9;
          ctx.beginPath();
          for (let s = 0; s <= segs; s++) {
            const t = s / segs;
            const aa = a1 + (a2 - a1) * t;
            const jitter = (s === 0 || s === segs) ? 0 : Math.sin(bgTime * 48 + s * 2.7 + o.angle * 5) * 4.5;
            const px = cx + Math.cos(aa) * (r + jitter);
            const py = cy + Math.sin(aa) * (r + jitter);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.lineWidth = 3.2;
          ctx.strokeStyle = "#38bdf8";
          ctx.stroke();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = "#e0f2fe";
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy, r, a1, a2);
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = "rgba(100, 116, 139, 0.5)";
          ctx.setLineDash([4, 6]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        // Two machined gunmetal pylon housings with steel flanges & amber coil caps
        for (const a of [a1, a2]) {
          ctx.save();
          ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
          unsquashInOrbitCam();
          ctx.rotate(a);
          // Steel flange collar
          ctx.fillStyle = "#334155";
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.rect(-7, -3.5, 14, 7);
          ctx.fill();
          ctx.stroke();
          // Gunmetal housing cap
          ctx.fillStyle = "#0f172a";
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.rect(-4.5, -5.5, 9, 11);
          ctx.fill();
          ctx.stroke();
          // Coil diode indicator
          ctx.fillStyle = o.on ? "#38bdf8" : "#fb923c";
          ctx.beginPath();
          ctx.arc(0, 0, 2.6, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }
      } else if (o.type === "apex") {
        const r = laneRadius(o.lane);
        for (const ang of [o.angle, o.oppAngle]) {
          const sx = cx + Math.cos(ang) * r;
          const sy = cy + Math.sin(ang) * r;
          ctx.save();
          ctx.translate(sx, sy);
          unsquashInOrbitCam();
          ctx.rotate(bgTime * (o.active ? 7.5 : 2));
          // Precision 10-tooth beveled circular steel sawblade
          const teeth = 10;
          const outerT = o.active ? 14.5 : 12.5;
          const innerT = o.active ? 9.5 : 8.5;
          ctx.fillStyle = o.active ? "#1e293b" : "rgba(30, 41, 59, 0.72)";
          ctx.strokeStyle = o.active ? "#f43f5e" : "rgba(251, 146, 60, 0.65)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let p = 0; p < teeth * 2; p++) {
            const pa = (p * TWO_PI) / (teeth * 2);
            const pr = p % 2 === 0 ? outerT : innerT;
            const skew = p % 2 === 0 ? 0.12 : 0;
            const px = Math.cos(pa + skew) * pr;
            const py = Math.sin(pa + skew) * pr;
            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Brushed steel inner hub
          ctx.fillStyle = "#334155";
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(0, 0, 6.2, 0, TWO_PI);
          ctx.fill();
          ctx.stroke();

          // Riveted center bolt
          ctx.fillStyle = o.active ? "#fde047" : "#cbd5e1";
          ctx.beginPath();
          ctx.arc(0, 0, 2.3, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  function spawnSolarFlare() {
    if (solarFlares.length >= 1) return;
    const angle = normalizeAngle(player.angle + player.direction * (1.7 + Math.random() * 1.4));
    for (let i = hazards.length - 1; i >= 0; i--) {
      if (hazards[i].lane === 1 && angleDiff(hazards[i].angle, angle) < 0.85) {
        hazards.splice(i, 1);
      }
    }
    solarFlares.push({
      angle,
      warmup: 0.95,
      maxWarmup: 0.95,
      duration: 1.35,
      active: false,
    });
  }

  function spawnPulseWave() {
    if (pulseWaves.length >= 1) return;
    const targetLane = Math.random() < 0.7 ? player.lane : (1 - player.lane);
    const safeLane = 1 - targetLane;
    // Guarantee the safe ring has an open escape window near the player
    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      if (h.lane === safeLane && angleDiff(h.angle, player.angle) < 0.95) {
        hazards.splice(i, 1);
      }
    }
    const beamAngle = normalizeAngle(player.angle + player.direction * (1.2 + Math.random() * 0.75));
    const sweepSpd = (0.42 + Math.min(0.38, (modeLevel - 1) * 0.045 + elapsed / 260)) * (Math.random() < 0.5 ? 1 : -1);
    pulseWaves.push({
      lane: targetLane,
      angle: beamAngle,
      sweepSpeed: sweepSpd,
      warmup: 1.05,
      maxWarmup: 1.05,
      duration: 1.4,
      maxDuration: 1.4,
      active: false,
      dodged: false,
    });
  }

  function spawnWarpGate() {
    if (warpGates.length >= 1) return;
    const lane = Math.random() < 0.5 ? 0 : 1;
    const angle = normalizeAngle(player.angle + player.direction * (1.8 + Math.random() * 1.8));
    const blocked = hazards.some((h) => h.lane === lane && angleDiff(h.angle, angle) < 0.55);
    if (blocked) return;
    warpGates.push({ lane, angle, pulse: 0, life: 9.0 });
  }

  // --- Mode-Specific Spawners ---
  function spawnChromaWall() {
    if (chromaWalls.length >= 4) return;
    const difficulty = Math.min(1, elapsed / 70);
    // Alternate frequently so the player stays in snappy tap-rhythm flow
    const colorType = Math.random() < 0.68 ? (chromaLastColor === 0 ? 1 : 0) : chromaLastColor;
    chromaLastColor = colorType;
    const lead = Math.max(1.75, 2.55 - difficulty * 0.5);
    const angle = normalizeAngle(player.angle + player.direction * lead);
    // Guarantee spacing from existing chroma walls
    for (const w of chromaWalls) {
      if (angleDiff(w.angle, angle) < 1.05) return;
    }
    const driftSpeed = -(0.36 + difficulty * 0.68) * player.direction;
    const wallWarmup = elapsed < 10 ? 0.48 : 0.32;
    chromaWalls.push({
      angle,
      colorType, // 0 = ◆ CYAN (Inner Ring), 1 = ▲ MAGENTA (Outer Ring)
      driftSpeed,
      warmup: wallWarmup,
      maxWarmup: wallWarmup,
      active: false,
      life: 7.5,
    });
  }

  function fireTitanRailgun(px, py) {
    titanCharge = 0;
    const dmg = overdriveTimer > 0 ? 40 : 25;
    titanHp = Math.max(0, titanHp - dmg);
    titanBeamTimer = 0.32;
    titanBeamFrom = { x: px, y: py };
    titanLockAngle = normalizeAngle(player.angle + Math.PI * (0.75 + Math.random() * 0.5));

    hitStopTimer = 0.048;
    shakeTime = 0.32;
    shakeIntensity = 12;
    cameraZoom = 1.06;
    bgChromaFlash = 0.9;
    corePulse = 1.4;

    playBossShatterSound();
    vibrate([25, 20, 55]);
    spawnParticles(cx, cy, "#fde047", 28, 250);
    spawnParticles(cx, cy, "#38bdf8", 18, 200);
    spawnRingWave(cx, cy, outerRadius * 1.45, "#fde047", 4);
    const pts = addScore(dmg);
    addFever(28);
    advanceMission("titan_hit", 1);
    spawnFloatingText(cx, cy - 28, `RAILGUN -${dmg} HP!`, "#fde047");

    // Clear nearby inner hazards briefly so the player is rewarded for firing!
    hazards = hazards.filter((h) => angleDiff(h.angle, player.angle) > 0.9);
    invulnTimer = Math.max(invulnTimer, 0.45);

    if (titanHp <= 0) {
      if (currentMode === "campaign") {
        triggerCampaignVictory();
        return;
      }
      // Endless Titan Slayer: Boss Defeated -> Next Tier!
      titanKillsThisRun += 1;
      const bonusPts = addScore(100);
      stardust += 20;
      runDustEarned += 20;
      saveProgression();
      unlockTrophy("titan_slayer");
      if (titanKillsThisRun >= 3) unlockTrophy("titan_3");

      hazards = [];
      solarFlares = [];
      pulseWaves = [];
      invulnTimer = 1.5;
      spawnRingWave(cx, cy, outerRadius * 1.95, "#fde047", 5);
      spawnParticles(cx, cy, "#fde047", 42, 300);
      spawnFloatingText(cx, cy - 12, `${titanName} DESTROYED! +${bonusPts}`, "#fde047");
      modeLevel = titanTier + 1;
      sectorPill.textContent = getModeLevelLabel();
      showToast(`☠ ${titanName} SLAIN! · LVL ${modeLevel}`, `+20 ✦ · SUMMONING TIER ${modeLevel}`);
      initTitanEncounter(titanTier + 1);
    }
    updateHud();
  }

  function getHunterMaxDrones() {
    return hunterWave >= 6 ? 4 : hunterWave >= 3 ? 3 : 2;
  }

  function pickDroneClass(forceType = null) {
    if (forceType && DRONE_CLASSES[forceType]) return forceType;
    if (hunterWave === 1) return Math.random() < 0.72 ? "scout" : "splitter";
    const r = Math.random();
    if (hunterWave === 2) return r < 0.42 ? "scout" : r < 0.74 ? "dasher" : "splitter";
    if (hunterWave === 3) return r < 0.28 ? "scout" : r < 0.54 ? "dasher" : r < 0.78 ? "bomber" : "siphon";
    // Wave 4+: all standard + new classes active, with caps on Aegis & Siphon
    const hasAegis = drones.some((d) => d.type === "aegis");
    const hasSiphon = drones.some((d) => d.type === "siphon");
    if (!hasAegis && r < 0.18) return "aegis";
    if (!hasSiphon && r < 0.36) return "siphon";
    if (r < 0.54) return "splitter";
    if (r < 0.72) return "bomber";
    if (r < 0.88) return "dasher";
    return "scout";
  }

  function spawnDrone(forceType = null, customLane = null, customAngle = null) {
    if (!forceType && drones.length >= getHunterMaxDrones()) return;
    const type = pickDroneClass(forceType);
    const cfg = DRONE_CLASSES[type];
    const lane = customLane !== null ? customLane : (Math.random() < 0.5 ? 0 : 1);
    // Pick an angle separated from player and other drones
    let angle = customAngle !== null ? customAngle : normalizeAngle(player.angle + player.direction * (2.1 + Math.random() * 2.1));
    if (customAngle === null) {
      for (let attempt = 0; attempt < 5; attempt++) {
        if (!drones.some((d) => angleDiff(d.angle, angle) < 0.65)) break;
        angle = normalizeAngle(angle + 0.85);
      }
    }
    const waveScale = Math.min(1.2, (hunterWave - 1) * 0.1 + elapsed / 110);
    // Mark 1 Golden Bounty Target per wave (never a mini-spark or Ace boss)
    const needsBounty = hunterBountyClaimedWave < hunterWave && type !== "spark" && type !== "ace" && !drones.some((d) => d.isBounty);
    drones.push({
      type,
      lane,
      angle,
      hp: cfg.hp,
      maxHp: cfg.hp,
      isBounty: needsBounty,
      speed: (1.02 + waveScale * 0.45) * cfg.speedMult,
      mineTimer: type === "bomber" ? 1.5 + Math.random() * 0.8 : type === "ace" ? 1.8 : 2.5 + Math.random() * 1.4,
      dodgeCooldown: 1.3,
      blinkTimer: type === "dasher" ? 2.4 + Math.random() * 1.3 : 999,
      blinkWarn: 0,
      hitFlash: 0,
      phase: Math.random() * TWO_PI,
    });
  }

  function spawnOrb() {
    if (orbs.length >= 4) return;
    const lane = Math.random() < 0.5 ? 0 : 1;

    if (elapsed > 5 && orbs.length <= 1 && Math.random() < 0.3) {
      const baseAngle = normalizeAngle(
        player.angle + player.direction * (1.35 + Math.random() * 1.4)
      );
      const spacing = 0.32;
      const chainAngles = [0, 1, 2].map((k) =>
        normalizeAngle(baseAngle + player.direction * k * spacing)
      );
      const blocked = chainAngles.some((ang) =>
        hazards.some((h) => h.lane === lane && angleDiff(h.angle, ang) < 0.42)
      );
      if (!blocked) {
        const cid = chainSeqId++;
        activeChainRemaining.set(cid, 3);
        for (const ang of chainAngles) {
          orbs.push({
            lane,
            angle: ang,
            radius: laneRadius(lane),
            pulse: Math.random() * TWO_PI,
            life: 8.5,
            chainId: cid,
          });
        }
        return;
      }
    }

    if (orbs.length >= 2) return;
    const angle = normalizeAngle(
      player.angle + player.direction * (1.2 + Math.random() * 3.5)
    );
    const blocked = hazards.some(
      (h) => h.lane === lane && angleDiff(h.angle, angle) < 0.45
    );
    if (blocked) return;

    orbSpawnCounter += 1;
    const hasSuperAlready = orbs.some((o) => o.isSuper);
    const maxSupersThisLevel = currentMode === "campaign" ? (modeLevel >= 25 ? 2 : 1) : 99;
    const isSuper =
      !hasSuperAlready &&
      superOrbsSpawned < maxSupersThisLevel &&
      orbSpawnCounter >= 5 &&
      Math.random() < 0.055;
    if (isSuper) superOrbsSpawned += 1;

    orbs.push({
      lane,
      angle,
      radius: laneRadius(lane),
      pulse: Math.random() * TWO_PI,
      life: isSuper ? 10.5 : 9.0,
      chainId: null,
      isSuper,
      value: isSuper ? 5 : 1,
    });
  }

  function spawnPowerup() {
    if (powerups.length >= 1) return;
    const types = hasShield ? ["slowmo", "magnet"] : ["shield", "slowmo", "magnet"];
    if (getActivePlayMode() !== "dual" && echoTimer <= 0) {
      types.push("echo");
    }
    const type = types[Math.floor(Math.random() * types.length)];
    const lane = Math.random() < 0.5 ? 0 : 1;
    const angle = normalizeAngle(
      player.angle + player.direction * (1.6 + Math.random() * 2.8)
    );
    const blocked = hazards.some(
      (h) => h.lane === lane && angleDiff(h.angle, angle) < 0.5
    );
    if (blocked) return;

    powerups.push({ type, lane, angle, pulse: 0, life: 8.5 });
  }

  function collectOrb(o, ox, oy, byEcho = false) {
    const isSuper = Boolean(o.isSuper);
    const orbVal = isSuper ? 5 : 1;
    combo += 1;
    runOrbsCollected += orbVal;
    campaignOrbProgress += orbVal;
    const basePts = (byEcho ? 3 : 2) + Math.min(combo, 5);
    const pts = addScore(isSuper ? basePts * 5 : basePts);
    const dustDrop = awardDust(isSuper ? 5 : 1);

    if (isTitanBattle()) {
      titanCharge = Math.min(100, titanCharge + (isSuper ? 65 : 35));
    }

    if (isSuper) {
      playPickupSound(combo + 2);
      playTone(294, 0.22, "triangle", 0.08, 420, 0.05);
      vibrate([16, 20, 32]);
      corePulse = 1.25;
      addFever(36);
      shakeTime = Math.max(shakeTime, 0.14);
      shakeIntensity = Math.max(shakeIntensity, 5);
      spawnParticles(ox, oy, "#fde047", 28, 230);
      spawnParticles(ox, oy, "#38bdf8", 14, 190);
      spawnRingWave(ox, oy, 88, "#fde047", 3.5);
      spawnFloatingText(ox, oy - 16, `★ SUPER ORB +5! (+${pts})`, "#fef08a");
    } else {
      playPickupSound(combo);
      vibrate(byEcho ? 10 : 18);
      corePulse = 0.85;
      addFever(15);
      spawnParticles(ox, oy, byEcho ? "#e879f9" : "#fbbf24", 14, 160);
      spawnRingWave(ox, oy, 44, byEcho ? "#e879f9" : "#fbbf24", 2);
      spawnFloatingText(
        ox,
        oy - 12,
        byEcho ? `ECHO +${pts}` : dustDrop > 1 ? `+${pts} (2x✦)` : `+${pts}`,
        byEcho ? "#f0abfc" : "#fde047"
      );
    }

    if (o.chainId && activeChainRemaining.has(o.chainId)) {
      const left = activeChainRemaining.get(o.chainId) - 1;
      if (left <= 0) {
        activeChainRemaining.delete(o.chainId);
        const cPts = addScore(10);
        stardust += 5;
        runDustEarned += 5;
        saveProgression();
        addFever(22);
        playMilestoneSound();
        vibrate([18, 20, 35]);
        spawnRingWave(ox, oy, 85, "#fde047", 3);
        spawnFloatingText(ox, oy - 28, `CHAIN CLEAR! +${cPts}`, "#fde047");
      } else {
        activeChainRemaining.set(o.chainId, left);
      }
    }

    if (combo > 0 && combo % 10 === 0) {
      stardust += 10;
      runDustEarned += 10;
      saveProgression();
      playMilestoneSound();
      spawnRingWave(cx, cy, outerRadius * 1.4, "#fbbf24", 3);
      spawnFloatingText(cx, cy - 28, `x${combo} JACKPOT! +10✦`, "#fde047");
    }

    advanceMission("orbs", orbVal);

    // Campaign orb-collection meter completion check
    if (currentMode === "campaign" && state === "PLAYING") {
      const activeLvl = CAMPAIGN_LEVELS[activeCampaignLevelIndex];
      const campCfg = activeLvl ? getCampaignLevelConfig(campaignPlayMode, activeLvl) : null;
      if (campCfg && campCfg.goalType === "orbs" && campaignOrbProgress >= campCfg.target) {
        triggerCampaignVictory();
        return;
      }
    }

    if (currentMode === "classic" && !byEcho && combo % 5 === 0) {
      player.direction *= -1;
      flipFlash = 1;
      invulnTimer = Math.max(invulnTimer, 0.48);
      for (let j = hazards.length - 1; j >= 0; j--) {
        const h = hazards[j];
        const aheadInNewDir = normalizeAngle((h.angle - player.angle) * player.direction);
        if (aheadInNewDir < 1.25) {
          const hx = cx + Math.cos(h.angle) * laneRadius(h.lane);
          const hy = cy + Math.sin(h.angle) * laneRadius(h.lane);
          spawnParticles(hx, hy, SECTORS[currentSectorIndex].accent, 8, 120);
          hazards.splice(j, 1);
        }
      }
      spawnFloatingText(cx, cy, "REVERSE!", SECTORS[currentSectorIndex].accent);
    }
  }

  // --- Update Loop ---
  function update(rawDt) {
    if (state === "PAUSED") return;

    updateAudioReactivity(rawDt);

    bgTime += rawDt * (1 + audioEnergy * 0.22);
    if (bgChromaFlash > 0) bgChromaFlash = Math.max(0, bgChromaFlash - rawDt * 2.6);
    if (titanBeamTimer > 0) titanBeamTimer = Math.max(0, titanBeamTimer - rawDt);
    titanShieldAngle = normalizeAngle(titanShieldAngle + rawDt * 0.9);

    // Animate living cosmic biome particles with real-time music reactivity
    const audioSpeedBoost = 1 + audioBass * 0.95 + (overdriveTimer > 0 ? 0.75 : 0);
    for (const ap of accretionParts) {
      ap.angle = normalizeAngle(ap.angle + ap.speed * rawDt * audioSpeedBoost);
      ap.dist -= rawDt * 0.14 * (1 + audioEnergy * 0.85 + (overdriveTimer > 0 ? 0.6 : 0));
      if (ap.dist < 0.12) {
        ap.dist = 0.85 + Math.random() * 0.35;
        ap.angle = Math.random() * TWO_PI;
      }
    }
    for (const ps of prismShards) {
      ps.angle = normalizeAngle(ps.angle + 0.06 * rawDt * (1 + audioMid * 1.4));
      ps.rot += ps.rotSpeed * rawDt * (1 + audioTreble * 2.0);
    }
    for (const pe of pulsarEmbers) {
      pe.angle = normalizeAngle(pe.angle + pe.speed * rawDt * audioSpeedBoost);
      pe.dist += rawDt * 0.18 * (1 + audioBass * 1.4);
      if (pe.dist > 1.08) {
        pe.dist = 0.16 + Math.random() * 0.14;
        pe.angle = Math.random() * TWO_PI;
      }
    }
    for (const cn of constellationNodes) {
      cn.angle = normalizeAngle(cn.angle + cn.speed * rawDt * (1 + audioMid * 1.1));
      cn.phase += rawDt * (1.8 + audioTreble * 3.0);
    }
    bgLightningTimer -= rawDt * (1 + audioBass * 1.4);
    if ((bgLightningTimer <= 0 || (audioBass > 0.72 && bgLightning.length < 2)) && getBiomeIndex() === 1) {
      const startA = Math.random() * TWO_PI;
      const pts = [];
      const maxR = Math.hypot(cx, cy);
      let r = maxR * 0.95;
      let a = startA;
      for (let k = 0; k < 7; k++) {
        pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
        r *= 0.78;
        a += (Math.random() - 0.5) * 0.32;
      }
      bgLightning.push({ pts, life: 0.26, maxLife: 0.26 });
      bgLightningTimer = 0.48 + Math.random() * 0.95;
    }
    for (let i = bgLightning.length - 1; i >= 0; i--) {
      bgLightning[i].life -= rawDt;
      if (bgLightning[i].life <= 0) bgLightning.splice(i, 1);
    }

    // Crisp arcade Hit-Stop freeze-frame on big impacts!
    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - rawDt);
      if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - rawDt);
      return;
    }

    hueShift = (hueShift + rawDt * 110) % 360;
    if (beatPulse > 0) beatPulse = Math.max(0, beatPulse - rawDt * 4.5);

    const timeScale = state === "PLAYING" && slowmoTimer > 0 ? 0.52 : 1;
    const dt = rawDt * timeScale;

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - rawDt);
    const targetZoom =
      state === "PLAYING" && !reducedMotion
        ? overdriveTimer > 0
          ? 1.028 + audioBass * 0.012
          : bossActive || isTitanBattle()
          ? 1.016 + audioBass * 0.008
          : 1 + audioBass * 0.005
        : 1;
    cameraZoom += (targetZoom - cameraZoom) * Math.min(1, rawDt * 4.5);
    if (corePulse > 0) corePulse = Math.max(0, corePulse - rawDt * 3.2);
    if (flipFlash > 0) flipFlash = Math.max(0, flipFlash - rawDt * 2.2);
    if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - rawDt);
    if (dashPhaseTimer > 0) dashPhaseTimer = Math.max(0, dashPhaseTimer - rawDt);
    if (hunterSurge > 0) hunterSurge = Math.max(0, hunterSurge - rawDt);

    for (const s of stars) {
      s.angle = normalizeAngle(
        s.angle + s.speed * player.direction * dt * (overdriveTimer > 0 ? 2.4 : 1)
      );
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * rawDt;
      p.y += p.vy * rawDt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= rawDt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = ringWaves.length - 1; i >= 0; i--) {
      const w = ringWaves[i];
      w.life -= rawDt;
      const prog = 1 - Math.max(0, w.life / w.maxLife);
      w.radius = 8 + (w.maxRadius - 8) * (1 - Math.pow(1 - prog, 3));
      if (w.life <= 0) ringWaves.splice(i, 1);
    }

    for (let i = grazeArcs.length - 1; i >= 0; i--) {
      grazeArcs[i].life -= rawDt;
      if (grazeArcs[i].life <= 0) grazeArcs.splice(i, 1);
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const f = floatingTexts[i];
      f.y -= 36 * rawDt;
      f.life -= rawDt;
      if (f.life <= 0) floatingTexts.splice(i, 1);
    }

    if (screenBlastAlpha > 0) {
      screenBlastAlpha = Math.max(0, screenBlastAlpha - rawDt * 1.35);
      screenBlastRadius += rawDt * Math.hypot(width, height) * 2.2;
    }

    if (state === "VICTORY_ANIM" && victoryAnim.active) {
      victoryAnim.t += rawDt;
      const t = victoryAnim.t;
      const jumpEnd = victoryAnim.duration * 0.27;
      const beamEnd = victoryAnim.duration * 0.62;
      const maxScreenR = Math.hypot(width, height) * 1.25;
      const safeMargin = Math.max(46, playerSize * 3.4);
      const vtx = victoryAnim.isRail ? victoryAnim.coreX : cx;
      const vty = victoryAnim.isRail ? victoryAnim.coreY : cy;

      if (t < jumpEnd) {
        const p = t / jumpEnd;
        const ease = 1 - Math.pow(1 - p, 3);
        if (victoryAnim.isRail) {
          victoryAnim.lift = 0;
          victoryAnim.px = victoryAnim.anchorX + (victoryAnim.railCenterX - victoryAnim.anchorX) * ease;
          victoryAnim.py = victoryAnim.anchorY + (victoryAnim.railCenterY - victoryAnim.anchorY) * ease;
          victoryAnim.scale = 1 + ease * 0.95 + Math.sin(p * Math.PI) * 0.14;
        } else {
          const arcBoost = Math.sin(p * Math.PI) * 28;
          victoryAnim.lift = ease * 88 + arcBoost;
          const outShift = ease * 44;
          const dirX = Math.cos(victoryAnim.angle);
          const dirY = Math.sin(victoryAnim.angle);
          const targetX = victoryAnim.anchorX + dirX * outShift;
          const targetY = victoryAnim.anchorY + dirY * outShift - victoryAnim.lift;
          victoryAnim.px = Math.max(safeMargin, Math.min(width - safeMargin, targetX));
          victoryAnim.py = Math.max(safeMargin, Math.min(height - safeMargin, targetY));
          victoryAnim.scale = 1 + ease * 1.65 + Math.sin(p * Math.PI) * 0.25;
        }
        victoryAnim.crackProg = 0;
        victoryAnim.splitGap = 0;
        cameraZoom = 1 + ease * 0.12;
        coreRot += rawDt * (1.4 + p * 3.4);
        victoryAnim.leapTrail.push({ x: victoryAnim.px, y: victoryAnim.py });
        if (victoryAnim.leapTrail.length > 26) victoryAnim.leapTrail.shift();
        if (Math.random() < 0.78 && particles.length < MAX_PARTICLES) {
          const a = Math.random() * TWO_PI;
          const dist = playerSize * (4.4 - p * 2.1);
          particles.push({
            x: victoryAnim.px + Math.cos(a) * dist,
            y: victoryAnim.py + Math.sin(a) * dist,
            vx: -Math.cos(a) * 170,
            vy: -Math.sin(a) * 170,
            size: 2.6,
            color: Math.random() < 0.45 ? "#fde047" : victoryAnim.color,
            life: 0.32,
            maxLife: 0.32,
          });
        }
      } else if (t < beamEnd) {
        const bp = (t - jumpEnd) / (beamEnd - jumpEnd);
        victoryAnim.crackProg = Math.min(1, bp);
        victoryAnim.splitGap = Math.pow(bp, 1.5) * 13;
        victoryAnim.scale = (victoryAnim.isRail ? 1.95 : 2.65) + Math.sin(t * 58) * 0.12;
        coreRot += rawDt * (6.5 + bp * 9.0);
        corePulse = 1.25 + bp * 1.45;
        cameraZoom = 1.12 + bp * 0.06;
        if (!victoryAnim.fired) {
          victoryAnim.fired = true;
          shakeTime = 1.05;
          shakeIntensity = 10;
          playVictoryLaserSound();
          vibrate([45, 20, 55]);
          spawnRingWave(victoryAnim.px, victoryAnim.py, playerSize * 6.0, "#fde047", 4.0);
          spawnRingWave(vtx, vty, innerRadius * 0.95, victoryAnim.color, 3.6);
        }
        if (Math.random() < 0.95) {
          spawnParticles(vtx, vty, "#fde047", 5, 260 + bp * 150);
          spawnParticles(vtx, vty, victoryAnim.color, 4, 230 + bp * 110);
        }
      } else {
        if (!victoryAnim.exploded) {
          victoryAnim.exploded = true;
          victoryAnim.diveStartX = victoryAnim.px;
          victoryAnim.diveStartY = victoryAnim.py;
          victoryAnim.diveTrail = [{ x: victoryAnim.px, y: victoryAnim.py }];
          victoryAnim.centerArrived = false;
          coreExploded = true;
          bgChromaFlash = 1.0;
          screenBlastAlpha = 1.2;
          screenBlastRadius = innerRadius * 0.42;
          screenBlastColor = victoryAnim.color;
          shakeTime = 0.78;
          shakeIntensity = 18;
          hitStopTimer = 0.06;
          playVictoryCoreDestroySound();
          vibrate([65, 30, 80, 30, 125]);
          spawnRingWave(vtx, vty, maxScreenR, "#ffffff", 8.5);
          spawnRingWave(vtx, vty, outerRadius * 2.6, "#fde047", 6.0);
          spawnRingWave(vtx, vty, outerRadius * 1.9, victoryAnim.color, 4.5);
          spawnParticles(vtx, vty, "#ffffff", 54, 450);
          spawnParticles(vtx, vty, "#fde047", 60, 390);
          spawnParticles(vtx, vty, victoryAnim.color, 48, 340);
          // Spawn 14 tumbling cracked core shards blasting outward
          const shardCount = 14;
          victoryAnim.shards = [];
          for (let i = 0; i < shardCount; i++) {
            const ang = (i / shardCount) * TWO_PI + (Math.random() - 0.5) * 0.35;
            const spd = 190 + Math.random() * 290;
            const sz = Math.max(8, innerRadius * (0.1 + Math.random() * 0.11));
            victoryAnim.shards.push({
              x: vtx + Math.cos(ang) * 10,
              y: vty + Math.sin(ang) * 10,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              rot: Math.random() * TWO_PI,
              vrot: (Math.random() - 0.5) * 11,
              size: sz,
              sides: 4 + (i % 3),
              life: 0.92,
              maxLife: 0.92,
            });
          }
        }
        for (const sh of victoryAnim.shards) {
          sh.x += sh.vx * rawDt;
          sh.y += sh.vy * rawDt;
          sh.vx *= 0.975;
          sh.vy *= 0.975;
          sh.rot += sh.vrot * rawDt;
          sh.life = Math.max(0, sh.life - rawDt);
          if (sh.life > 0.15 && Math.random() < 0.38 && particles.length < MAX_PARTICLES) {
            particles.push({
              x: sh.x,
              y: sh.y,
              vx: (Math.random() - 0.5) * 40,
              vy: (Math.random() - 0.5) * 40,
              size: 2.2,
              color: Math.random() < 0.5 ? "#fde047" : victoryAnim.color,
              life: 0.24,
              maxLife: 0.24,
            });
          }
        }
        const diveP = Math.min(1, (t - beamEnd) / Math.max(0.01, victoryAnim.duration - beamEnd));
        if (victoryAnim.isRail) {
          // Rocket straight through the exploded Singularity Core and blast completely off-screen!
          const exitDist = Math.max(width, height) * 0.95;
          const exitX = vtx + victoryAnim.railDirX * exitDist;
          const exitY = vty + victoryAnim.railDirY * exitDist;
          const easeExit = Math.pow(diveP, 2.05);
          victoryAnim.px = victoryAnim.diveStartX + (exitX - victoryAnim.diveStartX) * easeExit;
          victoryAnim.py = victoryAnim.diveStartY + (exitY - victoryAnim.diveStartY) * easeExit;
          victoryAnim.scale = 1.95 + Math.sin(diveP * Math.PI) * 0.55;
          victoryAnim.lift = 0;
          const pastCore =
            (victoryAnim.px - vtx) * victoryAnim.railDirX +
            (victoryAnim.py - vty) * victoryAnim.railDirY;
          if (pastCore >= 0 && !victoryAnim.centerArrived) {
            victoryAnim.centerArrived = true;
            spawnRingWave(vtx, vty, innerRadius * 1.45, victoryAnim.color, 4.2);
            spawnRingWave(vtx, vty, innerRadius * 0.9, "#fde047", 3.0);
            spawnParticles(vtx, vty, "#fde047", 26, 260);
            playTone(220, 0.24, "sine", 0.09, 415, 0);
          }
        } else {
          const easeDive = diveP < 0.5 ? 2 * diveP * diveP : 1 - Math.pow(-2 * diveP + 2, 2) / 2;
          victoryAnim.px = victoryAnim.diveStartX + (cx - victoryAnim.diveStartX) * easeDive;
          victoryAnim.py = victoryAnim.diveStartY + (cy - victoryAnim.diveStartY) * easeDive;
          victoryAnim.scale = 2.65 - easeDive * 1.45;
          victoryAnim.lift = 88 * (1 - easeDive);
          if (diveP >= 0.88 && !victoryAnim.centerArrived) {
            victoryAnim.centerArrived = true;
            spawnRingWave(cx, cy, innerRadius * 1.15, victoryAnim.color, 3.5);
            spawnRingWave(cx, cy, innerRadius * 0.72, "#fde047", 2.5);
            spawnParticles(cx, cy, "#fde047", 22, 200);
            playTone(220, 0.22, "sine", 0.09, 392, 0);
          }
        }
        victoryAnim.diveTrail.push({ x: victoryAnim.px, y: victoryAnim.py });
        if (victoryAnim.diveTrail.length > 26) victoryAnim.diveTrail.shift();
        if (diveP < 0.92 && Math.random() < 0.72 && particles.length < MAX_PARTICLES) {
          particles.push({
            x: victoryAnim.px + (Math.random() - 0.5) * 10,
            y: victoryAnim.py + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 45,
            vy: (Math.random() - 0.5) * 45,
            size: victoryAnim.isRail ? 3.0 : 2.4,
            color: Math.random() < 0.5 ? "#fde047" : victoryAnim.color,
            life: 0.28,
            maxLife: 0.28,
          });
        }
        cameraZoom += (1 - cameraZoom) * Math.min(1, rawDt * 5.2);
      }

      if (t >= victoryAnim.duration) {
        victoryAnim.active = false;
        state = "VICTORY";
        victoryOverlay.classList.remove("hidden");
        const [s1, s2, s3] = victoryAnim.stars;
        if (s1) victoryStarTimers.push(setTimeout(() => { if (state === "VICTORY") vStar1.classList.add("earned"); }, 120));
        if (s2) victoryStarTimers.push(setTimeout(() => { if (state === "VICTORY") vStar2.classList.add("earned"); }, 320));
        if (s3) victoryStarTimers.push(setTimeout(() => { if (state === "VICTORY") vStar3.classList.add("earned"); }, 520));
      }
      return;
    }

    if (state !== "PLAYING") {
      coreRot += rawDt * 0.5;
      if (state === "MENU") {
        if (introAnim.active) {
          introAnim.t += rawDt;
          const p = Math.min(1, introAnim.t / introAnim.duration);
          const maxScreenR = Math.hypot(width, height) * 1.15;
          // Phase 1 (0..0.24): Big Core blooms in
          // Phase 2 (0.24..0.48): Orb streaks through the Big Core ripping it in half
          // Phase 3 (0.48..0.68): Ripped halves crack apart with lightning fissures
          // Phase 4 (0.68..1.00): Full-screen supernova explosion -> smooth menu reveal
          if (p < 0.24) {
            introAnim.orbAlpha = 0;
            introAnim.splitGap = 0;
            introAnim.crackProg = 0;
            corePulse = 0.35 + (p / 0.24) * 0.45;
          } else if (p < 0.48) {
            const rp = (p - 0.24) / 0.24;
            const ease = rp < 0.5 ? 2 * rp * rp : 1 - Math.pow(-2 * rp + 2, 2) / 2;
            const slashAng = -Math.PI / 5;
            const span = outerRadius * 1.65;
            const dist = -span + ease * span * 2;
            introAnim.orbAlpha = 1;
            introAnim.orbScale = 1.45;
            introAnim.orbX = cx + Math.cos(slashAng) * dist;
            introAnim.orbY = cy + Math.sin(slashAng) * dist;
            introAnim.trail.push({ x: introAnim.orbX, y: introAnim.orbY, alpha: 1 });
            if (introAnim.trail.length > 26) introAnim.trail.shift();
            for (const tr of introAnim.trail) tr.alpha *= 0.91;
            if (rp > 0.46) {
              if (!introAnim.ripped) {
                introAnim.ripped = true;
                shakeTime = 0.26;
                shakeIntensity = 7;
                spawnRingWave(cx, cy, outerRadius * 1.15, "#38bdf8", 3.2);
                spawnParticles(cx, cy, "#ffffff", 24, 240);
                spawnParticles(cx, cy, "#fde047", 18, 200);
              }
              const cutP = (rp - 0.46) / 0.54;
              introAnim.splitGap = cutP * 14;
              introAnim.crackProg = cutP * 0.45;
            }
          } else if (p < 0.68) {
            const cp = (p - 0.48) / 0.2;
            introAnim.splitGap = 14 + cp * 24;
            introAnim.crackProg = 0.45 + cp * 0.55;
            corePulse = 0.9 + cp * 0.9;
            const arcAng = -Math.PI / 5 + cp * 1.35;
            introAnim.orbX = cx + Math.cos(arcAng) * (outerRadius * 1.25);
            introAnim.orbY = cy + Math.sin(arcAng) * (outerRadius * 1.25);
            introAnim.orbScale = 1.45 - cp * 0.35;
            for (const tr of introAnim.trail) tr.alpha *= 0.86;
            if (Math.random() < 0.7) {
              spawnParticles(cx, cy, "#fde047", 2, 210);
              spawnParticles(cx, cy, "#38bdf8", 2, 180);
            }
          } else {
            if (!introAnim.exploded) {
              introAnim.exploded = true;
              screenBlastAlpha = 1.0;
              screenBlastRadius = innerRadius * 0.6;
              screenBlastColor = "#38bdf8";
              shakeTime = 0.45;
              shakeIntensity = 12;
              spawnRingWave(cx, cy, maxScreenR, "#ffffff", 7);
              spawnRingWave(cx, cy, outerRadius * 2.3, "#fde047", 5);
              spawnRingWave(cx, cy, outerRadius * 1.7, "#38bdf8", 3.5);
              spawnParticles(cx, cy, "#ffffff", 42, 420);
              spawnParticles(cx, cy, "#fde047", 48, 360);
              spawnParticles(cx, cy, "#38bdf8", 36, 300);
            }
            const fp = (p - 0.68) / 0.32;
            player.angle = normalizeAngle(-Math.PI / 2 + fp * 0.8);
            player.radius = laneRadius(1);
            introAnim.orbX = cx + Math.cos(player.angle) * player.radius;
            introAnim.orbY = cy + Math.sin(player.angle) * player.radius;
            introAnim.orbScale = 1;
            introAnim.orbAlpha = Math.min(1, fp * 2.2);
            for (const tr of introAnim.trail) tr.alpha *= 0.82;
            if (fp > 0.32 && !introAnim.uiRevealed) {
              introAnim.uiRevealed = true;
              if (hudEl) hudEl.classList.remove("intro-hidden");
              if (startOverlay) startOverlay.classList.remove("intro-hidden");
            }
          }
          player.twinRadius = laneRadius(0);
          if (introAnim.t >= introAnim.duration) {
            finishIntro();
          }
        } else {
          player.angle = normalizeAngle(player.angle + rawDt * 0.9);
          player.radius = laneRadius(1);
          player.twinRadius = laneRadius(0);
        }
      }
      return;
    }

    const sector = SECTORS[currentSectorIndex];
    let hudDirty = false;
    if (progressionDirty) {
      progressionFlushTimer += rawDt;
      if (progressionFlushTimer >= 3.0) saveProgression();
    }
    hudThrottleTimer += rawDt;
    const allowContinuousHud = hudThrottleTimer >= 0.065;

    if (overdriveTimer > 0) {
      overdriveTimer = Math.max(0, overdriveTimer - rawDt);
      if (allowContinuousHud) hudDirty = true;
      if (overdriveTimer === 0) {
        invulnTimer = 0.7;
        hudDirty = true;
      }
    } else if (fever > 0) {
      fever = Math.max(0, fever - rawDt * 3.8);
    }

    if (slowmoTimer > 0) {
      slowmoTimer = Math.max(0, slowmoTimer - rawDt);
      if (allowContinuousHud || slowmoTimer === 0) hudDirty = true;
    }
    if (magnetTimer > 0) {
      magnetTimer = Math.max(0, magnetTimer - rawDt);
      if (allowContinuousHud || magnetTimer === 0) hudDirty = true;
    }
    if (echoTimer > 0) {
      echoTimer = Math.max(0, echoTimer - rawDt);
      if (allowContinuousHud || echoTimer === 0) hudDirty = true;
    }

    if (tutorialReadyTimer > 0) {
      tutorialReadyTimer = Math.max(0, tutorialReadyTimer - rawDt);
      if (tutorialReadyTimer === 0) {
        tutorialActive = false;
        renderTutorialBanner();
      }
    }

    const inSafePractice = isTutorialPracticeActive();
    if (!inSafePractice) {
      elapsed += dt;
      if ((MUSIC_TRACKS[activeTrackIndex] || MUSIC_TRACKS[0]).engine !== "audio") {
        trackRotateTimer -= rawDt;
        if (trackRotateTimer <= 0) {
          pickRandomTrack(true, true);
          trackRotateTimer = getNextTrackRotateInterval();
        }
      }
      // Milestone progression for Classic (every 25s) & Dual-Core (every 22s)
      if (currentMode === "classic" && Math.floor(elapsed / 25) + 1 > modeLevel) {
        const nextLvl = modeLevel + 1;
        const hName = HAZARD_TIER_NAMES[Math.min(10, nextLvl - 1)];
        const msg = nextLvl <= 11 ? `${hName} ACTIVE · +5 ✦` : `${SECTORS[currentSectorIndex].name} · +5 ✦`;
        advanceModeLevel(msg);
      } else if (currentMode === "dual" && Math.floor(elapsed / 22) + 1 > modeLevel) {
        const nextLvl = modeLevel + 1;
        const hName = HAZARD_TIER_NAMES[Math.min(10, nextLvl - 1)];
        advanceModeLevel(nextLvl <= 11 ? `${hName} · +5 ✦` : `${BIOME_NAMES[getBiomeIndex()]} · +5 ✦`);
      }
    }
    coreRot += dt * (overdriveTimer > 0 || bossActive ? 3.2 : 1.4) * player.direction;

    const activeLvl = currentMode === "campaign" ? CAMPAIGN_LEVELS[activeCampaignLevelIndex] : null;
    const playMode = getActivePlayMode();
    const campCfg = activeLvl ? getCampaignLevelConfig(campaignPlayMode, activeLvl) : null;
    const mTier = Math.max(0, modeLevel - 1);
    const milestoneFactor = 1 - Math.exp(-mTier * 0.22);
    const difficulty = activeLvl ? Math.min(1, activeLvl.id / 15) : milestoneFactor;
    // Calmer Free Run speed curve (Campaign levels untouched!)
    const scoreRamp = Math.log1p(Math.max(0, score) / 88) * 0.52;
    const modeBaseSpeed = campCfg
      ? campCfg.speed + (elapsed / 45) * 0.3
      : playMode === "titan"
      ? 1.50 + scoreRamp * 0.80
      : playMode === "chroma"
      ? 1.50 + scoreRamp * 0.86
      : playMode === "hunter"
      ? (1.80 + scoreRamp * 0.78) * (hunterSurge > 0 ? 1.35 : 1)
      : playMode === "dual"
      ? 1.28 + scoreRamp * 0.82
      : playMode === "drift"
      ? 1.32 + scoreRamp * 0.85
      : 1.34 + scoreRamp;

    // Balanced linear speed: inner ring 1.0x, outer ring glides smoothly to 0.74x while scaling with levels & milestones
    const radiusT = Math.max(0, Math.min(1, (player.radius - innerRadius) / Math.max(1, outerRadius - innerRadius)));
    const outerSpeedMult = playMode === "dual" ? 1 : (1 - radiusT * 0.26);
    player.angularSpeed = modeBaseSpeed * outerSpeedMult * (overdriveTimer > 0 ? 1.15 : 1) * (dailyTrialActive ? 1.22 : 1);
    player.angle = normalizeAngle(
      player.angle + player.angularSpeed * player.direction * dt
    );

    const targetR = laneRadius(player.lane);
    player.radius += (targetR - player.radius) * Math.min(1, rawDt * 25);

    const px = cx + Math.cos(player.angle) * player.radius;
    const py = cy + Math.sin(player.angle) * player.radius;
    player.trail.push({ x: px, y: py, alpha: 1, hue: hueShift });
    if (player.trail.length > 20) player.trail.shift();
    for (const t of player.trail) t.alpha *= 0.89;

    // Dual-Core twin orb physics
    const twinAngle = normalizeAngle(player.angle + Math.PI);
    const twinTargetR = laneRadius(player.lane === 0 ? 1 : 0);
    player.twinRadius += (twinTargetR - player.twinRadius) * Math.min(1, rawDt * 25);
    const tx = cx + Math.cos(twinAngle) * player.twinRadius;
    const ty = cy + Math.sin(twinAngle) * player.twinRadius;
    if (playMode === "dual") {
      player.twinTrail.push({ x: tx, y: ty, alpha: 1, hue: hueShift });
      if (player.twinTrail.length > 18) player.twinTrail.shift();
      for (const t of player.twinTrail) t.alpha *= 0.89;
    }

    // SINGULARITY DRIFT zero-pause Orbit 3rd-Person <-> Hyper Rail morph coordinator
    const isDrift = playMode === "drift";
    if (isDrift && !inSafePractice) {
      if (driftMorphGrace > 0) driftMorphGrace = Math.max(0, driftMorphGrace - rawDt);
      const morphStep = rawDt / 1.8;
      if (driftMorph < driftMorphTarget) driftMorph = Math.min(driftMorphTarget, driftMorph + morphStep);
      else if (driftMorph > driftMorphTarget) driftMorph = Math.max(driftMorphTarget, driftMorph - morphStep);

      // Keep rail lane position & orbit radius synced during morph so lane jumps stay responsive
      if (driftMorph > 0.001 && driftMorph < 0.999) {
        const mSync = getRailMetrics();
        const targetRY = player.lane === 0 ? -mSync.laneOffset : mSync.laneOffset;
        railPlayerY += (targetRY - railPlayerY) * Math.min(1, rawDt * 24);
      }

      if (driftSubMode === "orbit") {
        orbitCam3D = 1;
        orbitCam3DTarget = 1;
        orbitCamAngle += signedAngleDelta(orbitCamAngle, Math.PI / 2 - player.angle - player.direction * 0.22) * Math.min(1, rawDt * 14);
        if (driftMorphTarget === 0) {
          driftPhaseTimer -= dt;
          if (driftPhaseTimer <= 0) {
            for (const h of hazards) {
              const hx = cx + Math.cos(h.angle) * laneRadius(h.lane);
              const hy = cy + Math.sin(h.angle) * laneRadius(h.lane);
              spawnParticles(hx, hy, "#38bdf8", 5, 110);
            }
            hazards = []; solarFlares = []; pulseWaves = []; orbitalHazards = [];
            railAngle = -Math.PI / 2;
            railTargetAngle = -Math.PI / 2;
            railCam3D = 1;
            railCam3DTarget = 1;
            railPlayerY = player.lane === 0 ? -getRailMetrics().laneOffset : getRailMetrics().laneOffset;
            driftMorphTarget = 1;
            driftMorphGrace = 2.0;
            showToast("⚡ UNCOILING → HYPER RAIL!", "OBSIDIAN VIADUCT SHIFT");
            playSoftTone(145, 0.36, 0.11, 240);
          }
        } else if (driftMorph >= 0.999) {
          driftMorph = 1;
          driftSubMode = "rail";
          hazards = []; solarFlares = []; pulseWaves = []; orbitalHazards = []; orbs = [];
          railHazards = []; railBeams = []; railOrbs = []; railTrail = [];
          railAngle = -Math.PI / 2;
          railTargetAngle = -Math.PI / 2;
          railCam3D = 1;
          railCam3DTarget = 1;
          railCam3DTimer = 14.0 + Math.random() * 4.5;
          railShiftTimer = 3.6 + Math.random() * 2.2;
          railShiftWarnTimer = 0;
          railSpinTimer = 0;
          railSpinSpeed = 0;
          railShiftsSince3D = 0;
          railPlayerY = player.lane === 0 ? -getRailMetrics().laneOffset : getRailMetrics().laneOffset;
          driftPhaseTimer = 36 + Math.random() * 10;
          driftPendingRecoil = false;
          spawnRailOrb();
          sectorPill.textContent = getModeLevelLabel();
        }
      } else {
        if (!driftPendingRecoil) {
          driftPhaseTimer -= dt;
          if (driftPhaseTimer <= 0) {
            driftPendingRecoil = true;
            railCam3DTarget = 1;
            railSpinTimer = 0;
            railSpinSpeed = 0;
            railShiftWarnTimer = 0;
          }
        } else if (railCam3D >= 0.92 && driftMorphTarget === 1) {
          for (const h of railHazards) {
            const hw = railToWorld(h.x, h.lane === 0 ? -getRailMetrics().laneOffset : getRailMetrics().laneOffset);
            spawnParticles(hw.x, hw.y, "#38bdf8", 5, 120);
          }
          railHazards = []; railBeams = [];
          driftMorphTarget = 0;
          driftMorphGrace = 2.0;
          showToast("⚡ COILING → ORBIT!", "3RD-PERSON SINGULARITY LOOP");
          playSoftTone(210, 0.34, 0.1, 140);
        }
        if (driftMorphTarget === 0 && driftMorph <= 0.001) {
          driftMorph = 0;
          driftSubMode = "orbit";
          driftPendingRecoil = false;
          railHazards = []; railBeams = []; railOrbs = []; railTrail = [];
          hazards = []; solarFlares = []; pulseWaves = []; orbitalHazards = [];
          orbitCam3D = 1;
          orbitCam3DTarget = 1;
          orbitCamAngle = Math.PI / 2 - player.angle - player.direction * 0.22;
          driftPhaseTimer = 13 + Math.random() * 4;
          spawnOrb();
          sectorPill.textContent = getModeLevelLabel();
        }
      }
    }

    if (playMode !== "rail" && playMode !== "drift" && !inSafePractice) {
      if (orbitCam3DTarget === 1) {
        orbitCam3D = Math.min(1, orbitCam3D + rawDt * (reducedMotion ? 0.85 : 1.05));
        const targetRot = Math.PI / 2 - player.angle - player.direction * 0.22;
        orbitCamAngle += signedAngleDelta(orbitCamAngle, targetRot) * Math.min(1, rawDt * (orbitCam3D > 0.7 ? 14 : 6.5));
        orbitCam3DTimer -= dt;
        if (orbitCam3DTimer <= 0) {
          orbitCam3DTarget = 0;
          orbitCamTimer = 9.0 + Math.random() * 4.0;
          showToast("⟳ TOP-DOWN 2D", "ORBITAL OVERVIEW");
          playSoftTone(175, 0.24, 0.09, 135);
        }
      } else {
        if (orbitCam3D > 0) {
          orbitCam3D = Math.max(0, orbitCam3D - rawDt * (reducedMotion ? 0.85 : 1.05));
          orbitCamAngle += signedAngleDelta(orbitCamAngle, 0) * Math.min(1, rawDt * 4.8);
          if (orbitCam3D === 0) orbitCamAngle = 0;
        } else {
          orbitCamTimer -= dt;
          if (orbitCamTimer <= 0) {
            orbitCam3DTarget = 1;
            orbitCam3DTimer = 20.0 + Math.random() * 6.0;
            showToast("🎥 3RD-PERSON ORBIT!", "CHASE CAMERA ENGAGED");
            playSoftTone(150, 0.34, 0.11, 230);
          }
        }
      }
    }

    // ==================== MODE: CHROMA SHATTER (Polarity Flow) ====================
    if (!inSafePractice && getUnlockedHazardTier(activeLvl) >= 5 && (playMode === "classic" || playMode === "titan" || playMode === "dual" || playMode === "chroma" || playMode === "hunter")) {
      tierHazardTimer -= dt;
      if (tierHazardTimer <= 0) {
        spawnTierHazard(getUnlockedHazardTier(activeLvl), playMode);
        tierHazardTimer = Math.max(2.6, 5.2 - getUnlockedHazardTier(activeLvl) * 0.22);
      }
    }

    if (playMode === "rail" || (playMode === "drift" && driftSubMode === "rail")) {
      if (inSafePractice) return;
      const m = getRailMetrics();
      const hTier = getUnlockedHazardTier(activeLvl);
      if (railShiftCooldown > 0) railShiftCooldown = Math.max(0, railShiftCooldown - rawDt);

      // Automatic 2D <-> 3rd-Person Chase Perspective (2.5D) camera transition
      if (railCam3DTarget === 1) {
        railTargetAngle = Math.round((railAngle + Math.PI / 2) / TWO_PI) * TWO_PI - Math.PI / 2;
        railAngle += (railTargetAngle - railAngle) * Math.min(1, rawDt * 4.8);
        if (Math.abs(railTargetAngle - railAngle) < 0.35) {
          railCam3D = Math.min(1, railCam3D + rawDt * 1.25);
        }
        if (!driftPendingRecoil) {
          railCam3DTimer -= dt;
          if (railCam3DTimer <= 0) {
            railCam3DTarget = 0;
            railShiftTimer = isDrift ? (3.2 + Math.random() * 2.4) : getNextRailShiftInterval(activeLvl);
            showToast("⟳ TOP-DOWN 2D", isDrift ? "ROTATING MAGLEV GRID" : "CLASSIC RAIL VIEW");
            playSoftTone(175, 0.24, 0.09, 135);
          }
        }
      } else {
        if (railCam3D > 0) {
          railCam3D = Math.max(0, railCam3D - rawDt * 1.15);
        }
        // Continuous smooth vortex spin vs snapped CW/CCW 90° target interpolation
        if (railSpinTimer > 0) {
          railAngle += railSpinSpeed * dt;
          railTargetAngle = railAngle;
          railSpinTimer = Math.max(0, railSpinTimer - dt);
          if (railSpinTimer === 0) {
            railSpinSpeed = 0;
            railTargetAngle = Math.round(railAngle / (Math.PI / 2)) * (Math.PI / 2);
            railShiftTimer = isDrift ? (3.2 + Math.random() * 2.4) : getNextRailShiftInterval(activeLvl);
            showToast("⟳ AXIS LOCKED", "STABILIZED 90° TRACK");
            playSoftTone(180, 0.2, 0.08, 140);
          }
        } else {
          railAngle += (railTargetAngle - railAngle) * Math.min(1, rawDt * (isDrift ? 5.2 : 4.2));
        }
      }

      // Pre-shift gyro telegraph countdown -> execute 3rd-person chase, CW/CCW 90° shift, or Vortex Drift
      if (railShiftWarnTimer > 0) {
        railShiftWarnTimer = Math.max(0, railShiftWarnTimer - rawDt);
        if (railShiftWarnTimer === 0) {
          const canSpin = isDrift || (!activeLvl && modeLevel >= 2) || (activeLvl && activeLvl.id >= 4);
          const roll = Math.random();
          const dir = Math.random() < 0.5 ? 1 : -1;
          const backTo3DChance = isDrift ? 0.25 : 0.52;
          const allowReturn3D = isDrift ? railShiftsSince3D >= 3 : (railShiftsSince3D >= 1 || roll < backTo3DChance);
          if (railCam3DTarget === 0 && (allowReturn3D && (!isDrift || roll < backTo3DChance))) {
            railShiftsSince3D = 0;
            railTargetAngle = Math.round((railAngle + Math.PI / 2) / TWO_PI) * TWO_PI - Math.PI / 2;
            railCam3DTarget = 1;
            railCam3DTimer = isDrift ? (14.0 + Math.random() * 4.5) : (19.0 + Math.random() * 5.0);
            railShiftCooldown = 1.05;
            showToast("🎥 3RD-PERSON CHASE!", "HYPER PERSPECTIVE ENGAGED");
            playSoftTone(150, 0.34, 0.11, 230);
          } else if (canSpin && roll < (isDrift ? 0.65 : 0.78)) {
            railShiftsSince3D++;
            railSpinSpeed = dir * (0.34 + Math.min(0.28, difficulty * 0.24));
            railSpinTimer = isDrift ? (7.5 + Math.random() * 4.0) : (5.5 + Math.random() * 4.0);
            railShiftCooldown = 0.6;
            showToast("⟳ VORTEX DRIFT!", dir > 0 ? "CW CONTINUOUS SPIN" : "CCW CONTINUOUS SPIN");
            playSoftTone(170, 0.32, 0.1, 210);
          } else {
            railShiftsSince3D++;
            const baseSnap = Math.round(railAngle / (Math.PI / 2)) * (Math.PI / 2);
            railTargetAngle = baseSnap + dir * (Math.PI / 2);
            railShiftCooldown = 0.95;
            railShiftTimer = isDrift ? (3.2 + Math.random() * 2.4) : getNextRailShiftInterval(activeLvl);
            showToast("⟳ GRAVITY SHIFT!", dir > 0 ? "90° CLOCKWISE" : "90° COUNTER-CW");
            playSoftTone(190, 0.28, 0.11, 130);
          }
        }
      }

      // Milestone triggers: Free Run every milestone (M2+) / Campaign L1+ at 45% progress
      if (!activeLvl && Math.floor(elapsed / 25) + 1 > modeLevel) {
        const nextLvl = modeLevel + 1;
        const hName = RAIL_HAZARD_NAMES[Math.min(RAIL_HAZARD_NAMES.length - 1, nextLvl - 1)];
        advanceModeLevel(nextLvl <= 6 ? `${hName} ACTIVE · +5 ✦` : `GRAVITY SHIFT · +5 ✦`);
        if (nextLvl >= 2 && railSpinTimer <= 0 && railCam3DTarget === 0 && railCam3D <= 0.02) {
          triggerRailShift("MILESTONE GRAVITY FLIP");
        }
      } else if (activeLvl && activeLvl.id >= 1 && !railMidLevelShifted && campCfg && campaignOrbProgress >= Math.ceil(campCfg.target * 0.45)) {
        railMidLevelShifted = true;
        if (railSpinTimer <= 0 && railCam3DTarget === 0 && railCam3D <= 0.02) triggerRailShift("PERSPECTIVE SHIFT");
      }

      // Dynamic randomized timer trigger (accelerates with higher milestones & levels)
      if (railCam3DTarget === 0 && railCam3D <= 0.02 && railSpinTimer <= 0 && railShiftWarnTimer <= 0 && railShiftCooldown <= 0) {
        railShiftTimer -= dt;
        if (railShiftTimer <= 0) {
          triggerRailShift();
        }
      }

      // Calmer Free Run rail speed curve (Campaign levels untouched!)
      const railSpeed = (campCfg ? campCfg.speed : 222 + Math.log1p(Math.max(0, score) / 88) * 102) * (overdriveTimer > 0 ? 1.15 : 1) * (dailyTrialActive ? 1.22 : 1);
      railScrollOffset = (railScrollOffset + railSpeed * dt) % 48;

      const targetRailY = player.lane === 0 ? -m.laneOffset : m.laneOffset;
      railPlayerY += (targetRailY - railPlayerY) * Math.min(1, rawDt * 24);
      const pw = railToWorld(m.playerX, railPlayerY);
      railTrail.push({ x: m.playerX, y: railPlayerY, alpha: 1 });
      if (railTrail.length > 18) railTrail.shift();
      for (const tr of railTrail) { tr.x -= railSpeed * dt * 0.48; tr.alpha *= 0.88; }

      survivalScoreTimer += dt;
      if (survivalScoreTimer >= 1.2) {
        survivalScoreTimer -= 1.2;
        if (!activeLvl) addScore(1);
        hudDirty = true;
      }

      if (railShiftCooldown <= 0 && (!isDrift || driftMorphGrace <= 0)) {
        railHazardTimer -= dt;
        if (railHazardTimer <= 0) {
          spawnRailHazard(hTier, railSpeed);
          const baseInt = campCfg ? campCfg.spawnRate : Math.max(0.46, 1.16 - Math.log1p(Math.max(0, score) / 60) * 0.22);
          railHazardTimer = baseInt;
        }
        if (hTier >= 3) {
          railBeamTimer -= dt;
          if (railBeamTimer <= 0) {
            spawnRailBeam();
            railBeamTimer = Math.max(4.6, 8.2 - hTier * 0.45);
          }
        }
      }

      railOrbTimer -= dt;
      if (railOrbTimer <= 0) {
        railOrbTimer = spawnRailOrb() ? 1.65 : 0.25;
      }

      // Rail hazards update + collision
      const pLaneNow = railPlayerY < 0 ? 0 : 1;
      const onRailDist = Math.abs(Math.abs(railPlayerY) - m.laneOffset);
      for (let i = railHazards.length - 1; i >= 0; i--) {
        const h = railHazards[i];
        h.x -= railSpeed * h.speedMult * dt;
        if (h.kind === "phantom") {
          h.phaseTimer += dt;
          h.phasedOut = (h.phaseTimer % 2.2) > 1.25;
        } else if (h.kind === "hopper" && !h.hopped) {
          const distAhead = h.x - m.playerX;
          if (distAhead < 220 && distAhead > 125) {
            h.hopWarn = 1;
            if (distAhead < 148) {
              h.hopped = true;
              h.hopWarn = 0;
              h.lane = 1 - h.lane;
              playSoftTone(210, 0.08, 0.07, 150);
            }
          }
        }
        if (!h.phasedOut && h.lane === pLaneNow && onRailDist < playerSize * 1.15 && Math.abs(h.x - m.playerX) < h.len * 0.5 + playerSize * 0.72) {
          if (overdriveTimer > 0) {
            const pts = addScore(5);
            playSmashSound();
            spawnParticles(pw.x, pw.y, "#fde047", 14, 180);
            spawnFloatingText(pw.x, pw.y - 16, `SMASH +${pts}`, "#fde047");
            railHazards.splice(i, 1);
            hudDirty = true;
            continue;
          }
          if (dashPhaseTimer <= 0) {
            if (handlePlayerHit(pw.x, pw.y, () => railHazards.splice(i, 1), "rail")) return;
            continue;
          }
        }
        if (h.x < -m.edgeExtent - 60) railHazards.splice(i, 1);
      }

      // Single-rail beam surge update + collision
      for (let i = railBeams.length - 1; i >= 0; i--) {
        const b = railBeams[i];
        if (!b.active) {
          b.warmup -= dt;
          if (b.warmup <= 0) { b.active = true; playTone(170, 0.24, "sawtooth", 0.075, 290); }
        } else {
          b.duration -= dt;
          if (overdriveTimer <= 0 && b.lane === pLaneNow && onRailDist < playerSize * 1.2 && dashPhaseTimer <= 0) {
            if (handlePlayerHit(pw.x, pw.y, () => railBeams.splice(i, 1), "rail")) return;
            continue;
          } else if (!b.dodged && b.lane !== pLaneNow) {
            b.dodged = true;
            const pts = addScore(5);
            playNearMissSound();
            spawnFloatingText(pw.x, pw.y - 16, `RAIL DODGE +${pts}`, "#22d3ee");
            hudDirty = true;
          }
          if (b.duration <= 0) railBeams.splice(i, 1);
        }
      }

      // Rail orbs update + collection
      for (let i = railOrbs.length - 1; i >= 0; i--) {
        const o = railOrbs[i];
        o.pulse += rawDt * 6;
        o.x -= railSpeed * 0.92 * dt;
        const targetY = o.lane === 0 ? -m.laneOffset : m.laneOffset;
        if ((magnetTimer > 0 || overdriveTimer > 0) && Math.abs(o.x - m.playerX) < 120) {
          o.y += (railPlayerY - o.y) * Math.min(1, rawDt * 12);
        } else {
          o.y += (targetY - o.y) * Math.min(1, rawDt * 8);
        }
        if (Math.hypot(m.playerX - o.x, railPlayerY - o.y) < playerSize * 2.15) {
          const ow = railToWorld(o.x, o.y);
          collectOrb(o, ow.x, ow.y, false);
          if (state !== "PLAYING") return;
          railOrbs.splice(i, 1);
          hudDirty = true;
          continue;
        }
        if (o.x < -m.edgeExtent - 50) railOrbs.splice(i, 1);
      }

      if (hudDirty) {
        hudThrottleTimer = 0;
        updateHud();
      }
      return;
    }

    if (playMode === "chroma") {
      if (inSafePractice) return;
      if (updateOrbitalHazards(dt, rawDt, px, py, tx, ty, cx, cy, playMode)) return;
      chromaTimer -= dt;
      if (chromaTimer <= 0) {
        spawnChromaWall();
        const baseChromaInt = campCfg ? campCfg.spawnRate : 1.46;
        chromaTimer = campCfg
          ? Math.max(0.52, baseChromaInt - difficulty * 0.45)
          : Math.max(0.50, baseChromaInt - milestoneFactor * 0.74 - Math.min(0.16, mTier * 0.02));
      }

      orbTimer -= dt;
      if (orbTimer <= 0 && orbs.length < 2) {
        spawnOrb();
        orbTimer = 3.2;
      }

      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i];
        o.pulse += rawDt * 6;
        o.life -= dt;
        const ox = cx + Math.cos(o.angle) * laneRadius(o.lane);
        const oy = cy + Math.sin(o.angle) * laneRadius(o.lane);
        if (Math.hypot(px - ox, py - oy) < playerSize * 2.2) {
          collectOrb(o, ox, oy, false);
          if (state !== "PLAYING") return;
          orbs.splice(i, 1);
          hudDirty = true;
          continue;
        }
        if (o.life <= 0) {
          if (o.chainId) activeChainRemaining.delete(o.chainId);
          orbs.splice(i, 1);
        }
      }

      for (let i = chromaWalls.length - 1; i >= 0; i--) {
        const w = chromaWalls[i];
        w.life -= dt;
        if (w.warmup > 0) {
          w.warmup -= dt;
          if (w.warmup <= 0) w.active = true;
        } else {
          w.angle = normalizeAngle(w.angle + w.driftSpeed * dt);
        }

        if (w.active && angleDiff(player.angle, w.angle) < 0.14) {
          const col = CHROMA_COLORS[w.colorType];
          const matched = player.lane === w.colorType || overdriveTimer > 0;
          if (matched) {
            chromaShatters += 1;
            combo += 1;
            runSmashes += 1;
            const pts = addScore(4 + Math.min(combo, 6));
            if (chromaShatters % 4 === 0) awardDust(1);
            addFever(14);
            advanceMission("chroma_shatter", 1);
            if (chromaShatters >= 20) unlockTrophy("chroma_20");
            if (activeLvl && campCfg && campCfg.goalType === "chroma" && chromaShatters >= campCfg.target) {
              triggerCampaignVictory();
              return;
            }
            if (!activeLvl && Math.floor(chromaShatters / 10) + 1 > modeLevel) {
              randomizeChromaColors(false);
              advanceModeLevel(`◆ ${CHROMA_COLORS[0].name} / ▲ ${CHROMA_COLORS[1].name} · +5 ✦`);
            }
            hitStopTimer = 0.022;
            shakeTime = 0.12;
            shakeIntensity = 5;
            cameraZoom = 1.03;
            bgChromaFlash = 0.45;
            playSmashSound();
            vibrate(15);
            spawnParticles(px, py, col.hex, 18, 210);
            spawnRingWave(px, py, 56, col.hex, 2.8);
            spawnFloatingText(px, py - 14, `SHATTER +${pts}`, col.core);
            chromaWalls.splice(i, 1);
            hudDirty = true;
            continue;
          } else {
            if (handlePlayerHit(px, py, () => chromaWalls.splice(i, 1), "chroma")) return;
            hudDirty = true;
            continue;
          }
        }
        if (w.life <= 0) chromaWalls.splice(i, 1);
      }

      if (hudDirty) {
        hudThrottleTimer = 0;
        updateHud();
      }
      return;
    }

    // ==================== MODE 4: ORBIT HUNTER (7 Drone Classes + Bounty + Hunt Chain + Ace Mini-Boss + Crit Ambush) ====================
    if (playMode === "hunter") {
      if (inSafePractice) return;
      if (hunterChainTimer > 0) {
        hunterChainTimer = Math.max(0, hunterChainTimer - rawDt);
        if (hunterChainTimer === 0) hunterChain = 0;
      }
      let siphonCount = 0;
      for (let s = 0; s < drones.length; s++) {
        if (drones[s] && drones[s].type === "siphon") siphonCount++;
      }
      const fuelDrain = 1.25 + Math.min(1.05, (hunterWave - 1) * 0.11) + siphonCount * 0.55;
      hunterFuel -= rawDt * fuelDrain;
      if (allowContinuousHud) hudDirty = true;
      if (hunterFuel <= 0) {
        hunterFuel = 0;
        lastDeathCause = "fuel";
        triggerGameOver();
        return;
      }

      const maxDrones = getHunterMaxDrones();
      for (let n = 0; n < maxDrones && drones.length < maxDrones; n++) spawnDrone();

      const maxMines = Math.min(7, 3 + Math.floor(hunterWave * 0.6));
      const pendingSpawns = [];
      let needsSpawnAfter = false;
      let waveCleared = false;

      for (let i = drones.length - 1; i >= 0; i--) {
        const d = drones[i];
        if (!d || d.dead) continue;
        const cfg = DRONE_CLASSES[d.type] || DRONE_CLASSES.scout;
        d.angle = normalizeAngle(d.angle + d.speed * player.direction * dt);
        d.mineTimer -= dt;
        d.dodgeCooldown -= dt;
        d.phase = (d.phase || 0) + rawDt * 3.2;
        if (d.hitFlash > 0) d.hitFlash = Math.max(0, d.hitFlash - rawDt * 3.5);

        const behindDist = normalizeAngle((d.angle - player.angle) * player.direction);

        // Class-specific Rogue Drone AI
        if (d.type === "dasher") {
          d.blinkTimer -= dt;
          if (d.blinkWarn > 0) {
            d.blinkWarn -= dt;
            if (d.blinkWarn <= 0) {
              const ox = cx + Math.cos(d.angle) * laneRadius(d.lane);
              const oy = cy + Math.sin(d.angle) * laneRadius(d.lane);
              spawnParticles(ox, oy, cfg.color, 10, 140);
              d.angle = normalizeAngle(d.angle + player.direction * 0.72);
              d.lane = d.lane === 0 ? 1 : 0;
              d.blinkTimer = Math.max(2.0, 3.2 - hunterWave * 0.12) + Math.random() * 0.8;
            }
          } else if (d.blinkTimer <= 0 || (d.lane === player.lane && behindDist < 0.82 && behindDist > 0.34 && d.dodgeCooldown <= 0)) {
            d.blinkWarn = 0.42;
            d.dodgeCooldown = 2.6;
          }
        } else if (d.type === "bomber") {
          if (d.mineTimer <= 0 && mines.length < maxMines) {
            mines.push({ lane: d.lane, angle: d.angle, life: 5.0, pulse: 0, armTimer: 0.25 });
            d.mineTimer = Math.max(1.35, 2.0 - hunterWave * 0.06) + Math.random() * 0.6;
          }
        } else if (d.type === "ace") {
          // Ace Mini-Boss actively evades and deploys tactical mines
          if (d.dodgeCooldown <= 0 && d.lane === player.lane && behindDist < 0.85 && behindDist > 0.3) {
            d.lane = d.lane === 0 ? 1 : 0;
            d.dodgeCooldown = 1.55;
          }
          if (d.mineTimer <= 0 && mines.length < maxMines) {
            mines.push({ lane: d.lane, angle: d.angle, life: 4.4, pulse: 0, armTimer: 0.3 });
            d.mineTimer = 1.9 + Math.random() * 0.7;
          }
        } else if (d.type === "aegis") {
          if (d.hp === 1 && d.dodgeCooldown <= 0 && d.lane === player.lane && behindDist < 0.78 && behindDist > 0.28) {
            d.lane = d.lane === 0 ? 1 : 0;
            d.dodgeCooldown = 1.9;
          }
          if (d.mineTimer <= 0 && mines.length < maxMines) {
            mines.push({ lane: d.lane, angle: d.angle, life: 4.6, pulse: 0, armTimer: 0.2 });
            d.mineTimer = 2.6 + Math.random() * 1.0;
          }
        } else if (d.type === "siphon") {
          // Siphon tries to stay on the opposite ring while draining your fuel
          if (d.dodgeCooldown <= 0 && d.lane === player.lane && behindDist < 0.74 && behindDist > 0.26) {
            d.lane = d.lane === 0 ? 1 : 0;
            d.dodgeCooldown = 2.0;
          }
        } else if (d.type === "spark") {
          // Mini-sparks are fast easy prey that don't drop mines
        } else {
          if (d.dodgeCooldown <= 0 && d.lane === player.lane && behindDist < 0.7 && behindDist > 0.28) {
            d.lane = d.lane === 0 ? 1 : 0;
            d.dodgeCooldown = 2.1;
          }
          if (d.mineTimer <= 0 && mines.length < maxMines) {
            mines.push({ lane: d.lane, angle: d.angle, life: 4.5, pulse: 0, armTimer: 0.15 });
            d.mineTimer = 2.5 + Math.random() * 1.3;
          }
        }

        const dx = cx + Math.cos(d.angle) * laneRadius(d.lane);
        const dy = cy + Math.sin(d.angle) * laneRadius(d.lane);
        const hitMult = d.type === "ace" ? 2.95 : d.type === "aegis" ? 2.75 : d.type === "spark" ? 2.3 : 2.5;
        if (Math.hypot(px - dx, py - dy) < playerSize * hitMult) {
          const isCritAmbush = hunterSurge > 0;
          // Multi-HP Aegis / Ace Boss armor hit
          if (d.hp > 1 && overdriveTimer <= 0) {
            d.hp -= 1;
            d.hitFlash = 1;
            d.lane = d.lane === 0 ? 1 : 0;
            d.angle = normalizeAngle(d.angle + player.direction * 0.85);
            d.dodgeCooldown = 1.5;
            const shieldPts = addScore(isCritAmbush ? 8 : 5);
            hunterFuel = Math.min(18.0, hunterFuel + (isCritAmbush ? 2.2 : 1.5));
            addFever(15);
            hitStopTimer = Math.max(hitStopTimer, 0.03);
            playShieldBreakSound();
            vibrate([18, 18, 25]);
            shakeTime = 0.14;
            shakeIntensity = 6;
            spawnParticles(dx, dy, cfg.accent, 20, 220);
            spawnRingWave(dx, dy, 68, cfg.accent, 3);
            spawnFloatingText(dx, dy - 14, isCritAmbush ? `CRIT HIT! (${d.hp} HP)` : `ARMOR CRACKED! (${d.hp} HP)`, cfg.accent);
            continue;
          }

          // Drone Destroyed!
          combo += 1;
          runSmashes += 1;
          hunterWaveKills += 1;
          hunterChain = hunterChainTimer > 0 ? Math.min(5, hunterChain + 1) : 1;
          hunterChainTimer = 2.6;

          const critBonusFuel = isCritAmbush ? 1.2 : 0;
          const bountyBonusFuel = d.isBounty ? 4.0 : 0;
          const totalFuelGain = cfg.fuel + critBonusFuel + bountyBonusFuel;
          const basePts = 6 + cfg.bonusPts + Math.min(combo, 6) + (hunterChain >= 2 ? hunterChain * 3 : 0);
          const pts = addScore(isCritAmbush ? Math.round(basePts * 1.5) : basePts);
          hunterFuel = Math.min(18.0, hunterFuel + totalFuelGain);
          awardDust(cfg.dust + (d.isBounty ? 3 : 0));
          addFever(d.type === "ace" ? 42 : d.type === "aegis" ? 32 : 20);
          playSmashSound();
          vibrate([20, 20, 35]);
          shakeTime = d.type === "ace" || d.isBounty ? 0.22 : 0.14;
          shakeIntensity = d.type === "ace" || d.isBounty ? 10 : 6;
          if (d.type === "ace" || d.type === "aegis" || d.isBounty || isCritAmbush) {
            hitStopTimer = Math.max(hitStopTimer, d.type === "ace" ? 0.055 : 0.034);
            cameraZoom = Math.max(cameraZoom, 1.036);
          }
          spawnParticles(dx, dy, d.isBounty ? "#fde047" : cfg.color, d.type === "ace" ? 36 : 22, 250);
          spawnRingWave(dx, dy, d.isBounty || d.type === "ace" ? 92 : isCritAmbush ? 74 : 58, d.isBounty ? "#fde047" : cfg.color, 3);

          const tag =
            d.isBounty
              ? `★ BOUNTY! +${pts} (+${totalFuelGain.toFixed(1)}s)`
              : isCritAmbush
              ? `⚡ CRIT AMBUSH! +${pts}`
              : hunterChain >= 3
              ? `⚡ ${hunterChain}x CHAIN! +${pts}`
              : `${cfg.name}! +${pts} (+${totalFuelGain.toFixed(1)}s)`;
          spawnFloatingText(dx, dy - 14, tag, d.isBounty ? "#fde047" : isCritAmbush ? "#38bdf8" : cfg.color);
          advanceMission("hunter_kill", 1);

          // Bounty EMP: vaporizes nearby mines & marks wave bounty claimed
          if (d.isBounty) {
            hunterBountyClaimedWave = hunterWave;
            mines = [];
            spawnRingWave(dx, dy, outerRadius * 1.4, "#fde047", 3.2);
            playMilestoneSound();
          }

          // Ace Mini-Boss clear wipes all mines
          if (d.type === "ace") {
            mines = [];
            playBossShatterSound();
            showToast("★ ACE INTERCEPTOR DOWN!", `+${pts} PTS · +5 ✦ · MINES CLEARED`);
          }

          // Splitter spawns 2 fast Mini-Sparks on the opposite ring!
          if (d.type === "splitter") {
            const oppLane = d.lane === 0 ? 1 : 0;
            pendingSpawns.push(["spark", oppLane, normalizeAngle(d.angle + 0.35)]);
            pendingSpawns.push(["spark", oppLane, normalizeAngle(d.angle - 0.35)]);
          }

          // Bomber leaves a telegraphed parting mine with a fair arming delay
          if (d.type === "bomber" && mines.length < maxMines + 1) {
            mines.push({ lane: d.lane, angle: d.angle, life: 3.6, pulse: 0, armTimer: 0.7 });
          }

          d.dead = true;

          // Hunt Chain 3x+ Arc Lightning: zaps a nearby drone or mine on the opposite ring!
          if (hunterChain >= 3) {
            let zapped = false;
            for (let j = drones.length - 1; j >= 0; j--) {
              const other = drones[j];
              if (!other || other.dead || other.isBounty || other.type === "ace" || other.hp > 1) continue;
              const ox = cx + Math.cos(other.angle) * laneRadius(other.lane);
              const oy = cy + Math.sin(other.angle) * laneRadius(other.lane);
              spawnGrazeArc(dx, dy, ox, oy, 0.34, "#38bdf8");
              spawnParticles(ox, oy, "#38bdf8", 14, 180);
              spawnFloatingText(ox, oy - 12, "⚡ CHAIN ZAP!", "#38bdf8");
              addScore(2);
              runSmashes += 1;
              advanceMission("hunter_kill", 1);
              hunterWaveKills += 1;
              hunterFuel = Math.min(HUNTER_MAX_FUEL, hunterFuel + 1.2);
              other.dead = true;
              zapped = true;
              break;
            }
            if (!zapped && mines.length > 0) {
              const m = mines.pop();
              const mx = cx + Math.cos(m.angle) * laneRadius(m.lane);
              const my = cy + Math.sin(m.angle) * laneRadius(m.lane);
              spawnGrazeArc(dx, dy, mx, my, 0.3, "#fde047");
              spawnParticles(mx, my, "#fde047", 10, 140);
            }
          }

          // Campaign Hunter Level Clear OR Endless Wave Clear Check!
          if (activeLvl && campCfg && campCfg.goalType === "hunter") {
            if (hunterWaveKills >= campCfg.target) {
              triggerCampaignVictory();
              return;
            }
          } else if (hunterWaveKills >= hunterWaveTarget) {
            waveCleared = true;
            hunterWave += 1;
            modeLevel = hunterWave;
            hunterWaveKills = 0;
            hunterWaveTarget = 4 + Math.min(8, Math.floor((hunterWave - 1) * 1.5));
            const waveBonus = addScore(15 * hunterWave);
            hunterFuel = Math.min(HUNTER_MAX_FUEL, hunterFuel + 3.5);
            awardDust(3);
            mines = [];
            bgChromaFlash = 0.85;
            cameraZoom = 1.045;
            playMilestoneSound();
            vibrate([25, 20, 45]);
            spawnRingWave(cx, cy, outerRadius * 1.8, "#4ade80", 4);
            sectorPill.textContent = getModeLevelLabel();
            const isAceWave = hunterWave % 3 === 0;
            const unlockMsg = isAceWave
              ? "★ ACE INTERCEPTOR MINI-BOSS INBOUND!"
              : hunterWave === 2
              ? "PHANTOM WRAITHS & SPLITTERS!"
              : hunterWave === 4
              ? "SIPHON LEECHES & AEGIS CITADELS!"
              : `${BIOME_NAMES[getBiomeIndex()]} · +${waveBonus} PTS`;
            showToast(`⚡ WAVE ${hunterWave} · +3.5s FUEL`, unlockMsg);
            if (isAceWave) pendingSpawns.push(["ace", null, null]);
            else if (hunterWave === 2) pendingSpawns.push(["dasher", null, null]);
            else if (hunterWave === 4) pendingSpawns.push(["siphon", null, null]);
          }
          needsSpawnAfter = true;
          hudDirty = true;
          continue;
        }
      }

      if (drones.some((dr) => !dr || dr.dead)) {
        drones = drones.filter((dr) => dr && !dr.dead);
      }
      for (const [fType, fLane, fAng] of pendingSpawns) {
        spawnDrone(fType, fLane, fAng);
      }
      if (needsSpawnAfter) spawnDrone();

      for (let i = mines.length - 1; i >= 0; i--) {
        const m = mines[i];
        m.pulse += rawDt * 6;
        m.life -= dt;
        if (m.armTimer > 0) {
          m.armTimer = Math.max(0, m.armTimer - rawDt);
          if (m.life <= 0) mines.splice(i, 1);
          continue;
        }
        const mx = cx + Math.cos(m.angle) * laneRadius(m.lane);
        const my = cy + Math.sin(m.angle) * laneRadius(m.lane);
        if (Math.hypot(px - mx, py - my) < playerSize * 1.95) {
          mines.splice(i, 1);
          if (overdriveTimer > 0) {
            const pts = addScore(5);
            hunterFuel = Math.min(HUNTER_MAX_FUEL, hunterFuel + 1.5);
            playSmashSound();
            spawnParticles(mx, my, "#fde047", 16, 190);
            spawnFloatingText(mx, my - 12, `SMASH +${pts}`, "#fde047");
          } else if (invulnTimer <= 0) {
            if (hasShield) {
              hasShield = false;
              invulnTimer = 0.7;
              hudDirty = true;
              playShieldBreakSound();
              spawnFloatingText(mx, my - 12, "SHIELD SAVED!", POWERUP_META.shield.color);
            } else {
              hunterFuel = Math.max(0, hunterFuel - 3.5);
              lastDeathCause = "mine";
              combo = 0;
              invulnTimer = 0.6;
              shakeTime = 0.2;
              shakeIntensity = 8;
              playCrashSound();
              vibrate([50, 30, 70]);
              spawnParticles(mx, my, "#fb7185", 16, 180);
              spawnFloatingText(mx, my - 12, "MINE! -3.5s", "#fb7185");
              if (hunterFuel <= 0) {
                triggerGameOver();
                return;
              }
            }
          }
          continue;
        }
        if (m.life <= 0) mines.splice(i, 1);
      }

      if (hudDirty) {
        hudThrottleTimer = 0;
        updateHud();
      }
      return;
    }

    // ==================== CAMPAIGN, TITAN SLAYER, CLASSIC & DUAL-CORE ====================

    // Titan Slayer & Campaign Boss Railgun Combat
    if (isTitanBattle()) {
      const wasReady = titanCharge >= 100;
      titanCharge = Math.min(100, titanCharge + rawDt * 11);
      if (!wasReady && titanCharge >= 100) {
        playTone(240, 0.1, "triangle", 0.08, 330, 0);
        playTone(330, 0.16, "sine", 0.09, 420, 0.07);
        const lx = cx + Math.cos(titanLockAngle) * innerRadius;
        const ly = cy + Math.sin(titanLockAngle) * innerRadius;
        spawnRingWave(lx, ly, 58, "#22d3ee", 3);
        spawnFloatingText(lx, ly - 18, "⚡ RAILGUN LOCKED!", "#22d3ee");
      }
      hudDirty = true;
      // Sweep through Inner Ring Cyan Lock-On Zone at 100% Charge -> FIRE RAILGUN!
      if (
        titanCharge >= 100 &&
        player.lane === 0 &&
        Math.abs(player.radius - innerRadius) < 16 &&
        angleDiff(player.angle, titanLockAngle) < titanLockSpan * 0.55
      ) {
        fireTitanRailgun(px, py);
        if (state !== "PLAYING") return;
      }
    }

    if (bossActive && currentMode === "classic") {
      bossTimer -= rawDt;
      hudDirty = true;
      if (bossTimer <= 0) {
        bossActive = false;
        bossOrbs = [];
        showToast("BOSS RETREATED", "SURVIVED THE SINGULARITY!");
      }
    }

    const echoAngle = normalizeAngle(player.angle + Math.PI);
    const echoRadius = laneRadius(player.lane === 0 ? 1 : 0);
    const ex = cx + Math.cos(echoAngle) * echoRadius;
    const ey = cy + Math.sin(echoAngle) * echoRadius;

    if (inSafePractice) return;

    survivalScoreTimer += dt;
    if (survivalScoreTimer >= 1.2) {
      survivalScoreTimer -= 1.2;
      if (currentMode !== "campaign") addScore(1);
      hudDirty = true;
    }

    const activeFeatures = activeLvl
      ? activeLvl.features
      : isTitanBattle()
      ? { flares: titanTier >= 1, warpGates: false, pulseWaves: titanTier >= 2, phantom: titanTier >= 3 }
      : {
          flares: modeLevel >= 2 && (sector.features.flares || modeLevel >= 3),
          warpGates: sector.features.warpGates,
          pulseWaves: modeLevel >= 3,
          phantom: modeLevel >= 5,
        };

    if (!bossActive) {
      hazardTimer -= dt;
      if (hazardTimer <= 0) {
        const maxHazards = campCfg
          ? (playMode === "dual" ? 3 : pulseWaves.length > 0 ? 2 : 3 + Math.floor(difficulty * 2.4))
          : playMode === "dual"
          ? (modeLevel <= 1 ? 2 : modeLevel <= 4 ? 3 : 4)
          : pulseWaves.length > 0
          ? 2
          : modeLevel <= 1
          ? 2
          : modeLevel <= 3
          ? 3
          : modeLevel <= 6
          ? 4
          : 5;
        if (hazards.length < maxHazards) spawnHazard();
        const baseInterval = campCfg ? campCfg.spawnRate * 1.45 : playMode === "dual" ? 1.85 : 1.72;
        hazardTimer = campCfg
          ? Math.max(0.72, baseInterval - difficulty * 0.62)
          : Math.max(0.68, baseInterval - milestoneFactor * 0.72 - Math.min(0.18, mTier * 0.02));
      }

      if ((currentMode === "classic" || currentMode === "campaign") && activeFeatures.warpGates) {
        warpTimer -= rawDt;
        if (warpTimer <= 0) {
          spawnWarpGate();
          warpTimer = 11 + Math.random() * 5;
        }
      }
    }

    if ((currentMode === "classic" || (currentMode === "campaign" && playMode !== "dual") || isTitanBattle()) && (activeFeatures.flares || bossActive)) {
      flareTimer -= dt;
      if (flareTimer <= 0) {
        spawnSolarFlare();
        flareTimer = bossActive || isTitanBattle() ? 3.4 : Math.max(4.0, 7.4 - difficulty * 2.4);
      }
    }

    if ((currentMode === "classic" || (currentMode === "campaign" && playMode !== "dual") || isTitanBattle()) && (activeFeatures.pulseWaves || bossActive)) {
      pulseTimer -= dt;
      if (pulseTimer <= 0) {
        spawnPulseWave();
        pulseTimer = bossActive || isTitanBattle() ? 3.6 : Math.max(4.4, 7.8 - difficulty * 2.4);
      }
    }

    orbTimer -= dt;
    if (orbTimer <= 0) {
      spawnOrb();
      orbTimer = 1.9;
    }

    powerupTimer -= rawDt;
    if (powerupTimer <= 0) {
      spawnPowerup();
      powerupTimer = 10.0 + Math.random() * 4.5;
    }

    const playerLaneApprox =
      Math.abs(player.radius - innerRadius) < Math.abs(player.radius - outerRadius) ? 0 : 1;
    const laneDist = Math.abs(player.radius - laneRadius(playerLaneApprox));
    const twinLaneApprox =
      Math.abs(player.twinRadius - innerRadius) < Math.abs(player.twinRadius - outerRadius) ? 0 : 1;
    const twinLaneDist = Math.abs(player.twinRadius - laneRadius(twinLaneApprox));

    for (const h of hazards) {
      if (h.active && h.driftSpeed !== 0) {
        h.angle = normalizeAngle(h.angle + h.driftSpeed * dt);
      }
      if (h.isPhantom && h.active) {
        h.phaseTimer += dt;
        h.phasedOut = (h.phaseTimer % 2.8) > 1.6;
      }
      if (h.isHopper && h.active) {
        h.hopTimer -= dt;
        h.hopWarn = h.hopTimer <= 0.55 ? 1 : 0;
        if (h.hopTimer <= 0) {
          const nextLane = 1 - h.lane;
          if (angleDiff(player.angle, h.angle) > 0.45) {
            h.lane = nextLane;
            const hr = laneRadius(h.lane);
            spawnParticles(cx + Math.cos(h.angle) * hr, cy + Math.sin(h.angle) * hr, "#fb923c", 8, 120);
            playSoftTone(210, 0.08, 0.07, 150);
          }
          h.hopTimer = 2.0;
          h.hopWarn = 0;
        }
      }
      if (h.isSplitter && h.active && !h.hasSplit) {
        h.splitTimer -= dt;
        if (h.splitTimer <= 0 && hazards.length < 7) {
          h.hasSplit = true;
          h.arcSpan = Math.max(0.11, h.arcSpan * 0.62);
          h.driftSpeed = -0.34;
          hazards.push({
            lane: h.lane,
            angle: normalizeAngle(h.angle + 0.14),
            arcSpan: h.arcSpan,
            driftSpeed: 0.34,
            warmup: 0,
            maxWarmup: 0.4,
            life: h.life,
            active: true,
            grazed: false,
            isPhantom: false,
            phaseTimer: 0,
            phasedOut: false,
            isHopper: false,
            isSplitter: false,
            hasSplit: true,
          });
        }
      }
    }
    resolveHazardPinches();
    if (updateOrbitalHazards(dt, rawDt, px, py, tx, ty, ex, ey, playMode)) return;

    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      if (!h.active) {
        h.warmup -= dt;
        const pBlock = angleDiff(player.angle, h.angle) < h.arcSpan * 0.5 + 0.55;
        const tBlock =
          playMode === "dual" && angleDiff(twinAngle, h.angle) < h.arcSpan * 0.5 + 0.55;
        if (h.warmup <= 0 && !pBlock && !tBlock) h.active = true;
      } else {
        h.life -= dt;
        if (!h.phasedOut) {
          const hitThreshold = h.arcSpan * 0.5 + (playerSize / Math.max(1, laneRadius(h.lane))) * 0.62;
          const hitPrimary =
            h.lane === playerLaneApprox &&
            laneDist < playerSize * 1.12 &&
            angleDiff(player.angle, h.angle) < hitThreshold;
          const hitTwin =
            playMode === "dual" &&
            h.lane === twinLaneApprox &&
            twinLaneDist < playerSize * 1.12 &&
            angleDiff(twinAngle, h.angle) < hitThreshold;

          if (hitPrimary || hitTwin) {
            const hx = hitPrimary ? px : tx;
            const hy = hitPrimary ? py : ty;
            if (overdriveTimer > 0) {
              runSmashes += 1;
              const pts = addScore(5);
              shakeTime = 0.16;
              shakeIntensity = 7;
              playSmashSound();
              vibrate([30, 20, 40]);
              spawnParticles(hx, hy, "#fde047", 18, 220);
              spawnParticles(hx, hy, "#fb7185", 12, 180);
              spawnRingWave(hx, hy, 68, "#fde047", 3);
              spawnFloatingText(hx, hy - 14, `SMASH +${pts}`, "#fde047");
              hazards.splice(i, 1);
              hudDirty = true;
              continue;
            } else {
              const cause = isTitanBattle() ? "titan" : playMode === "dual" ? "dual" : h.isPhantom ? "phantom" : "blade";
              const died = handlePlayerHit(hx, hy, () => hazards.splice(i, 1), cause);
              if (died) return;
              continue;
            }
          }

          // Timed Mirror Echo hits a hazard -> Echo disappears, original orb stays safe!
          const echoLane = player.lane === 0 ? 1 : 0;
          if (
            echoTimer > 0 &&
            overdriveTimer <= 0 &&
            h.lane === echoLane &&
            angleDiff(echoAngle, h.angle) < hitThreshold
          ) {
            shatterMirrorEcho(ex, ey);
            hudDirty = true;
          }
        }
      }
      if (h.life <= 0) hazards.splice(i, 1);
    }

    // Solar Flares (Classic)
    for (let i = solarFlares.length - 1; i >= 0; i--) {
      const f = solarFlares[i];
      if (!f.active) {
        f.warmup -= dt;
        if (f.warmup <= 0) {
          f.active = true;
          playTone(220, 0.14, "sawtooth", 0.06, 150);
        }
      } else {
        f.duration -= dt;
        if (
          overdriveTimer <= 0 &&
          player.radius < innerRadius + (outerRadius - innerRadius) * 0.35 &&
          angleDiff(player.angle, f.angle) < 0.15
        ) {
          const died = handlePlayerHit(px, py, () => solarFlares.splice(i, 1), "flare");
          if (died) return;
          continue;
        }
        if (
          echoTimer > 0 &&
          overdriveTimer <= 0 &&
          echoRadius < innerRadius + (outerRadius - innerRadius) * 0.35 &&
          angleDiff(echoAngle, f.angle) < 0.15
        ) {
          shatterMirrorEcho(ex, ey);
          hudDirty = true;
        }
        if (f.duration <= 0) solarFlares.splice(i, 1);
      }
    }

    // Single-Ring Twin Sweeping Laser Beams (2 opposite straight beams rotating across ONE targeted ring)
    for (let i = pulseWaves.length - 1; i >= 0; i--) {
      const w = pulseWaves[i];
      if (!w.active) {
        w.warmup -= dt;
        if (w.warmup <= 0) {
          w.active = true;
          playTone(170, 0.24, "sawtooth", 0.08, 290);
        }
      } else {
        w.angle = normalizeAngle(w.angle + w.sweepSpeed * dt);
        w.duration -= dt;
        const oppAngle = normalizeAngle(w.angle + Math.PI);
        const minDiff = Math.min(angleDiff(player.angle, w.angle), angleDiff(player.angle, oppAngle));
        if (
          overdriveTimer <= 0 &&
          playerLaneApprox === w.lane &&
          laneDist < playerSize * 1.2 &&
          dashPhaseTimer <= 0 &&
          minDiff < 0.135
        ) {
          const died = handlePlayerHit(px, py, () => pulseWaves.splice(i, 1), "pulse");
          if (died) return;
          continue;
        } else if (!w.dodged && minDiff < 0.22 && (playerLaneApprox !== w.lane || dashPhaseTimer > 0)) {
          w.dodged = true;
          const pts = addScore(5);
          addFever(14);
          playNearMissSound();
          vibrate(12);
          spawnParticles(px, py, "#22d3ee", 10, 140);
          spawnFloatingText(px, py - 16, `BEAM DODGE +${pts}`, "#22d3ee");
          hudDirty = true;
        }
        if (
          echoTimer > 0 &&
          overdriveTimer <= 0 &&
          dashPhaseTimer <= 0 &&
          (player.lane === 0 ? 1 : 0) === w.lane &&
          Math.min(angleDiff(echoAngle, w.angle), angleDiff(echoAngle, oppAngle)) < 0.135
        ) {
          shatterMirrorEcho(ex, ey);
          hudDirty = true;
        }
        if (w.duration <= 0) pulseWaves.splice(i, 1);
      }
    }

    // Warp Gates (Classic)
    for (let i = warpGates.length - 1; i >= 0; i--) {
      const g = warpGates[i];
      g.pulse += rawDt * 6;
      g.life -= rawDt;
      const gx = cx + Math.cos(g.angle) * laneRadius(g.lane);
      const gy = cy + Math.sin(g.angle) * laneRadius(g.lane);
      if (Math.hypot(px - gx, py - gy) < playerSize * 2.3) {
        player.angle = normalizeAngle(player.angle + Math.PI);
        invulnTimer = Math.max(invulnTimer, 0.6);
        const nx = cx + Math.cos(player.angle) * player.radius;
        const ny = cy + Math.sin(player.angle) * player.radius;
        for (let j = hazards.length - 1; j >= 0; j--) {
          if (angleDiff(hazards[j].angle, player.angle) < 0.95) hazards.splice(j, 1);
        }
        const pts = addScore(8);
        addFever(18);
        playWarpSound();
        vibrate([16, 20, 28]);
        spawnRingWave(gx, gy, 55, "#22d3ee", 2.5);
        spawnRingWave(nx, ny, 70, "#e879f9", 3);
        spawnParticles(nx, ny, "#22d3ee", 18, 190);
        spawnFloatingText(nx, ny - 16, `WARP! +${pts}`, "#22d3ee");
        warpGates.splice(i, 1);
        hudDirty = true;
        continue;
      }
      if (g.life <= 0) warpGates.splice(i, 1);
    }

    // Boss Orbs (Classic)
    for (let i = bossOrbs.length - 1; i >= 0; i--) {
      const b = bossOrbs[i];
      b.pulse += rawDt * 7;
      const bx = cx + Math.cos(b.angle) * laneRadius(b.lane);
      const by = cy + Math.sin(b.angle) * laneRadius(b.lane);
      if (
        Math.hypot(px - bx, py - by) < playerSize * 2.4 ||
        (echoTimer > 0 && Math.hypot(ex - bx, ey - by) < playerSize * 2.2)
      ) {
        bossOrbs.splice(i, 1);
        bossOrbsRemaining -= 1;
        playPickupSound(8);
        vibrate([20, 20, 35]);
        spawnParticles(bx, by, "#f43f5e", 18, 200);
        spawnRingWave(bx, by, 65, "#fde047", 3);
        if (bossOrbsRemaining <= 0) {
          defeatBoss();
        } else {
          spawnFloatingText(bx, by - 14, `CORE HIT! (${bossOrbsRemaining} LEFT)`, "#fda4af");
          spawnBossOrb();
        }
        hudDirty = true;
      }
    }

    // Gold Orbs (Classic & Dual-Core)
    for (let i = orbs.length - 1; i >= 0; i--) {
      const o = orbs[i];
      o.pulse += rawDt * 5;
      o.life -= dt;

      let targetOrbRadius = laneRadius(o.lane);
      if ((magnetTimer > 0 || overdriveTimer > 0) && angleDiff(player.angle, o.angle) < 1.2) {
        const delta = signedAngleDelta(o.angle, player.angle);
        o.angle = normalizeAngle(o.angle + delta * Math.min(1, rawDt * 8.5));
        targetOrbRadius = player.radius;
      }
      o.radius += (targetOrbRadius - o.radius) * Math.min(1, rawDt * 12);

      const ox = cx + Math.cos(o.angle) * o.radius;
      const oy = cy + Math.sin(o.angle) * o.radius;

      if (
        Math.hypot(px - ox, py - oy) < playerSize * 2.15 ||
        (playMode === "dual" && Math.hypot(tx - ox, ty - oy) < playerSize * 2.15)
      ) {
        collectOrb(o, ox, oy, false);
        if (state !== "PLAYING") return;
        orbs.splice(i, 1);
        hudDirty = true;
        continue;
      }

      if (echoTimer > 0 && Math.hypot(ex - ox, ey - oy) < playerSize * 2.0) {
        collectOrb(o, ox, oy, true);
        if (state !== "PLAYING") return;
        orbs.splice(i, 1);
        hudDirty = true;
        continue;
      }

      if (o.life <= 0) {
        if (o.chainId) activeChainRemaining.delete(o.chainId);
        combo = 0;
        orbs.splice(i, 1);
        hudDirty = true;
      }
    }

    // Power-Ups
    for (let i = powerups.length - 1; i >= 0; i--) {
      const p = powerups[i];
      p.pulse += rawDt * 5.5;
      p.life -= rawDt;

      const r = laneRadius(p.lane);
      const ux = cx + Math.cos(p.angle) * r;
      const uy = cy + Math.sin(p.angle) * r;
      if (
        Math.hypot(px - ux, py - uy) < playerSize * 2.3 ||
        (playMode === "dual" && Math.hypot(tx - ux, ty - uy) < playerSize * 2.3)
      ) {
        const meta = POWERUP_META[p.type];
        playPowerupSound(p.type);
        vibrate([20, 30, 35]);
        addFever(15);
        spawnParticles(ux, uy, meta.color, 18, 180);
        spawnRingWave(ux, uy, 62, meta.color, 2.5);
        spawnFloatingText(ux, uy - 14, meta.label + "!", meta.color);

        if (p.type === "shield") hasShield = true;
        else if (p.type === "slowmo") slowmoTimer = getPowerupDuration("slowmo");
        else if (p.type === "magnet") magnetTimer = getPowerupDuration("magnet");
        else if (p.type === "echo") echoTimer = getPowerupDuration("echo");

        powerups.splice(i, 1);
        hudDirty = true;
        continue;
      }
      if (p.life <= 0) powerups.splice(i, 1);
    }

    if (hudDirty) {
      hudThrottleTimer = 0;
      updateHud();
    }
  }

  // --- Player Skin Renderer ---
  function getSkinColor(sector) {
    if (overdriveTimer > 0) return `hsl(${hueShift}, 95%, 64%)`;
    if (equippedSkin === "prism") return `hsl(${hueShift}, 90%, 66%)`;
    return equippedSkin === "default" ? sector.accent : cachedSkinObj ? cachedSkinObj.color : sector.accent;
  }

  // --- SINGULARITY DRIFT: From-Scratch Liquid-Chrome Singularity Beetle (Thumper-inspired, zero shadowBlur) ---
  function drawSingularityBeetle(px, py, heading = 0, scale = 1, bankTilt = 0, flareAmt = 0) {
    const s = playerSize * 1.18;
    const flare = Math.max(0, Math.min(1, flareAmt));
    const wingOpen = flare * 0.28 + (overdriveTimer > 0 ? 0.14 : 0);
    const wingGap = flare * s * 0.34;
    const coreGlow = flare > 0.35 || overdriveTimer > 0 ? "#fde047" : "#38bdf8";

    ctx.save();
    ctx.translate(px, py);
    if (scale !== 1) ctx.scale(scale, scale);
    ctx.rotate(heading + bankTilt);

    // Intense additive plasma halo behind beetle
    const bloomR = s * (2.6 + flare * 0.9);
    const spr = getGlowSprite(flare > 0.4 ? "253, 224, 71" : "56, 189, 248");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.38 + audioBass * 0.16 + flare * 0.22;
    ctx.drawImage(spr, -bloomR, -bloomR, bloomR * 2, bloomR * 2);
    ctx.restore();

    // Flickering magnetic energy arcs snapping off flanks toward rails
    ctx.strokeStyle = coreGlow;
    ctx.lineWidth = 1.4;
    for (const side of [-1, 1]) {
      const jitter = Math.sin(bgTime * 46 + side * 2.1) * s * 0.28;
      ctx.globalAlpha = 0.52 + 0.35 * (0.5 + 0.5 * Math.sin(bgTime * 32 + side));
      ctx.beginPath();
      ctx.moveTo(side * s * 0.65, -s * 0.15);
      ctx.lineTo(side * (s * 1.18 + Math.abs(jitter)), s * 0.15 + jitter * 0.4);
      ctx.lineTo(side * s * 1.45, s * 0.55);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Multi-layer incandescent core thruster jet (pointing aft along +Y)
    const jetLen = s * (1.25 + audioBass * 0.75 + flare * 0.85);
    ctx.fillStyle = "rgba(56, 189, 248, 0.52)";
    ctx.beginPath();
    ctx.moveTo(-s * 0.34, s * 0.72);
    ctx.lineTo(0, s * 0.72 + jetLen * 1.25);
    ctx.lineTo(s * 0.34, s * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.moveTo(-s * 0.2, s * 0.72);
    ctx.lineTo(0, s * 0.72 + jetLen * 0.82);
    ctx.lineTo(s * 0.2, s * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(-s * 0.1, s * 0.72);
    ctx.lineTo(0, s * 0.72 + jetLen * 0.45);
    ctx.lineTo(s * 0.1, s * 0.72);
    ctx.closePath();
    ctx.fill();

    // Sculpted obsidian-chrome central chassis & glowing reactor core revealed between plates
    ctx.fillStyle = "#020617";
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.25);
    ctx.lineTo(s * 0.56, -s * 0.1);
    ctx.lineTo(s * 0.42, s * 0.88);
    ctx.lineTo(0, s * 0.72);
    ctx.lineTo(-s * 0.42, s * 0.88);
    ctx.lineTo(-s * 0.56, -s * 0.1);
    ctx.closePath();
    ctx.fill();

    // Exposed incandescent reactor core strip
    const cGrad = ctx.createRadialGradient(0, s * 0.12, 1, 0, s * 0.12, s * 0.48);
    cGrad.addColorStop(0, "#ffffff");
    cGrad.addColorStop(0.45, coreGlow);
    cGrad.addColorStop(1, "rgba(14, 165, 233, 0.08)");
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.ellipse(0, s * 0.12, s * (0.26 + flare * 0.16), s * 0.56, 0, 0, TWO_PI);
    ctx.fill();

    // Razor-sharp chrome forward mandibles
    for (const side of [-1, 1]) {
      ctx.fillStyle = "#e2e8f0";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(side * s * 0.16, -s * 0.86);
      ctx.lineTo(side * s * 0.42, -s * 1.38);
      ctx.lineTo(side * s * 0.24, -s * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Articulated left & right Liquid-Chrome split carapace armor plates (flare open dynamically!)
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * wingGap * 0.55, -s * 0.1);
      ctx.rotate(side * -wingOpen);
      const plateGrad = ctx.createLinearGradient(side * s * 0.08, -s * 0.8, side * s * 0.95, s * 0.85);
      plateGrad.addColorStop(0, "#f8fafc");
      plateGrad.addColorStop(0.28, "#64748b");
      plateGrad.addColorStop(0.55, "#0f172a");
      plateGrad.addColorStop(0.82, "#38bdf8");
      plateGrad.addColorStop(1, "#020617");
      ctx.fillStyle = plateGrad;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(side * s * 0.06, -s * 0.68);
      ctx.lineTo(side * s * 0.82, -s * 0.12);
      ctx.lineTo(side * s * 0.98, s * 0.54);
      ctx.lineTo(side * s * 0.42, s * 0.96);
      ctx.lineTo(side * s * 0.08, s * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Chrome specular ridge along each wing plate
      ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(side * s * 0.18, -s * 0.46);
      ctx.lineTo(side * s * 0.68, s * 0.08);
      ctx.lineTo(side * s * 0.36, s * 0.76);
      ctx.stroke();
      ctx.restore();
    }

    // Forward sapphire sensor lens
    ctx.fillStyle = "#020617";
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.56, s * 0.18, s * 0.24, 0, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#67e8f9";
    ctx.beginPath();
    ctx.arc(0, -s * 0.6, s * 0.09, 0, TWO_PI);
    ctx.fill();

    ctx.restore();
  }

  function drawPlayerShape(px, py, color, coreColor, alpha = 1, angleOverride = player.angle, scale = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(px, py);
    if (scale !== 1) ctx.scale(scale, scale);
    // Additive neon bloom aura behind the ship via cached glow sprite
    const bloomR = playerSize * (overdriveTimer > 0 ? 3.1 : 2.4);
    const bloomSpr = getGlowSprite(color);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = alpha * (overdriveTimer > 0 ? 0.56 : 0.38);
    ctx.drawImage(bloomSpr, -bloomR, -bloomR, bloomR * 2, bloomR * 2);
    ctx.restore();

    const s = playerSize;
    if (equippedSkin === "comet") {
      // 3D Sculpted Interceptor: split-shaded delta wings, dorsal spine ridge, glowing canopy, twin engines
      ctx.rotate(angleOverride + (player.direction > 0 ? Math.PI / 2 : -Math.PI / 2));
      // Subtle 3D underside drop shadow rim
      ctx.fillStyle = "rgba(2, 6, 23, 0.78)";
      ctx.beginPath();
      ctx.moveTo(s * 1.4, 2.2);
      ctx.lineTo(-s * 0.86, s * 0.94 + 2.2);
      ctx.lineTo(-s * 0.36, 2.2);
      ctx.lineTo(-s * 0.86, -s * 0.94 + 2.2);
      ctx.closePath();
      ctx.fill();
      // Left (lit) wing facet
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(s * 1.42, 0);
      ctx.lineTo(-s * 0.85, -s * 0.92);
      ctx.lineTo(-s * 0.38, 0);
      ctx.closePath();
      ctx.fill();
      // Right (shadowed gunmetal) wing facet for real 3D crease
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(s * 1.42, 0);
      ctx.lineTo(-s * 0.38, 0);
      ctx.lineTo(-s * 0.85, s * 0.92);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = alpha * 0.62;
      ctx.fillStyle = color;
      ctx.fill();
      ctx.globalAlpha = alpha;
      // Brushed-steel outer wing bevels
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(s * 1.42, 0);
      ctx.lineTo(-s * 0.85, -s * 0.92);
      ctx.lineTo(-s * 0.38, 0);
      ctx.lineTo(-s * 0.85, s * 0.92);
      ctx.closePath();
      ctx.stroke();
      // Raised dorsal spine ridge
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-s * 0.34, 0);
      ctx.lineTo(s * 1.18, 0);
      ctx.stroke();
      // Glowing glass cockpit canopy
      ctx.fillStyle = coreColor;
      ctx.beginPath();
      ctx.ellipse(s * 0.28, 0, s * 0.34, s * 0.16, 0, 0, TWO_PI);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(s * 0.36, -s * 0.05, s * 0.09, 0, TWO_PI);
      ctx.fill();
      // Twin rear engine thruster ports
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(-s * 0.64, -s * 0.38, s * 0.14, 0, TWO_PI);
      ctx.arc(-s * 0.64, s * 0.38, s * 0.14, 0, TWO_PI);
      ctx.fill();
    } else if (equippedSkin === "ring") {
      // 3D Machined Torus Gyro: gunmetal outer ring, specular bevel arc, glowing channel, spherical nucleus
      ctx.strokeStyle = "rgba(2, 6, 23, 0.85)";
      ctx.lineWidth = 6.2;
      ctx.beginPath();
      ctx.arc(0, 2.0, s * 0.96, 0, TWO_PI);
      ctx.stroke();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.96, 0, TWO_PI);
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.96, 0, TWO_PI);
      ctx.stroke();
      // Top-left brushed-steel specular bevel arc
      ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, s * 1.06, Math.PI * 0.9, Math.PI * 1.75);
      ctx.stroke();
      // 3D spherical nucleus orb
      const nGrad = ctx.createRadialGradient(-s * 0.14, -s * 0.14, s * 0.04, 0, 0, s * 0.42);
      nGrad.addColorStop(0, "#ffffff");
      nGrad.addColorStop(0.45, coreColor);
      nGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = nGrad;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.42, 0, TWO_PI);
      ctx.fill();
    } else if (equippedSkin === "star") {
      // 3D Faceted Crystalline Star: alternating lit/shadowed bevel facets + glowing core gem
      ctx.rotate(coreRot * 1.4);
      const pts = 8;
      for (let i = 0; i < pts; i++) {
        const a0 = (i * TWO_PI) / pts;
        const a1 = ((i + 0.5) * TWO_PI) / pts;
        const a2 = ((i + 1) * TWO_PI) / pts;
        const rTip = s * 1.28;
        const rVal = s * 0.52;
        // Lit facet half
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a0) * rTip, Math.sin(a0) * rTip);
        ctx.lineTo(Math.cos(a1) * rVal, Math.sin(a1) * rVal);
        ctx.closePath();
        ctx.fill();
        // Shadowed facet half for crisp 3D diamond ridge
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a1) * rVal, Math.sin(a1) * rVal);
        ctx.lineTo(Math.cos(a2) * rTip, Math.sin(a2) * rTip);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillStyle = color;
        ctx.fill();
        ctx.globalAlpha = alpha;
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < pts * 2; i++) {
        const rad = i % 2 === 0 ? s * 1.28 : s * 0.52;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.stroke();
      const sGrad = ctx.createRadialGradient(-s * 0.12, -s * 0.12, s * 0.04, 0, 0, s * 0.4);
      sGrad.addColorStop(0, "#ffffff");
      sGrad.addColorStop(0.55, coreColor);
      sGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.38, 0, TWO_PI);
      ctx.fill();
    } else if (equippedSkin === "hex") {
      // 3D Beveled Armored Hex-Drone: dark hull rim, brushed-steel highlights, 6 rivets, optical sphere
      ctx.rotate(coreRot * 1.2);
      ctx.fillStyle = "rgba(2, 6, 23, 0.85)";
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * TWO_PI) / 6;
        const hx = Math.cos(a) * s * 1.14;
        const hy = Math.sin(a) * s * 1.14 + 2.2;
        if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      const hGrad = ctx.createLinearGradient(-s, -s, s, s);
      hGrad.addColorStop(0, "#cbd5e1");
      hGrad.addColorStop(0.28, color);
      hGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = hGrad;
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * TWO_PI) / 6;
        const hx = Math.cos(a) * s * 1.12;
        const hy = Math.sin(a) * s * 1.12;
        if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * TWO_PI) / 6;
        const hx = Math.cos(a) * s * 0.72;
        const hy = Math.sin(a) * s * 0.72;
        if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      const eyeGrad = ctx.createRadialGradient(-s * 0.14, -s * 0.14, s * 0.04, 0, 0, s * 0.48);
      eyeGrad.addColorStop(0, "#ffffff");
      eyeGrad.addColorStop(0.5, coreColor);
      eyeGrad.addColorStop(1, color);
      ctx.fillStyle = eyeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.46, 0, TWO_PI);
      ctx.fill();
      // 6 corner hull rivets
      ctx.fillStyle = "#e2e8f0";
      for (let i = 0; i < 6; i++) {
        const a = (i * TWO_PI) / 6;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * s * 0.94, Math.sin(a) * s * 0.94, 1.15, 0, TWO_PI);
        ctx.fill();
      }
    } else {
      // 3D Armored Plasma Orb (Default & Prism): true spherical shading, equatorial band, glass glint
      ctx.fillStyle = "rgba(2, 6, 23, 0.72)";
      ctx.beginPath();
      ctx.arc(0, 2.2, s * 1.04, 0, TWO_PI);
      ctx.fill();
      const oGrad = ctx.createRadialGradient(-s * 0.34, -s * 0.34, s * 0.08, 0, 0, s * 1.06);
      oGrad.addColorStop(0, "#ffffff");
      oGrad.addColorStop(0.32, coreColor);
      oGrad.addColorStop(0.68, color);
      oGrad.addColorStop(1, "#070d1d");
      ctx.fillStyle = oGrad;
      ctx.beginPath();
      ctx.arc(0, 0, s * 1.04, 0, TWO_PI);
      ctx.fill();
      // Brushed-steel equatorial containment band
      ctx.strokeStyle = "rgba(203, 213, 225, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 1.04, s * 0.36, -0.35, 0, TWO_PI);
      ctx.stroke();
      // Inner plasma core lens
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.28, 0, TWO_PI);
      ctx.fill();
      // Crisp top-left glass specular highlight
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(-s * 0.34, -s * 0.36, s * 0.24, s * 0.14, -0.6, 0, TWO_PI);
      ctx.fill();
    }
    ctx.restore();
  }

  // --- Render Loop ---
  function drawRing(radius, active, sector) {
    ctx.save();
    // 0. 3D Ring Slab Underside when tilted into 3rd-person chase view
    if (orbitCam3D > 0.01 && state !== "MENU" && state !== "VICTORY_ANIM" && state !== "VICTORY") {
      const oc = getOrbitCamParams();
      const ox = -oc.upX * 9 * oc.e;
      const oy = -oc.upY * 9 * oc.e;
      ctx.beginPath();
      ctx.arc(cx + ox, cy + oy, radius, 0, TWO_PI);
      ctx.lineWidth = active ? 10 : 7;
      ctx.strokeStyle = "#020617";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + ox, cy + oy, radius, 0, TWO_PI);
      ctx.lineWidth = active ? 3.2 : 2;
      ctx.strokeStyle = "rgba(100, 116, 139, 0.42)";
      ctx.stroke();
    }
    // 1. Machined dark gunmetal rail bed
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TWO_PI);
    ctx.lineWidth = active ? 10.5 : 7.5;
    ctx.strokeStyle = "#0b1120";
    ctx.stroke();

    // 2. Twin brushed-steel outer & inner edge bevels
    const bevelOff = active ? 4.4 : 3.2;
    ctx.strokeStyle = active ? "rgba(148, 163, 184, 0.55)" : "rgba(100, 116, 139, 0.34)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - bevelOff, 0, TWO_PI);
    ctx.moveTo(cx + radius + bevelOff, cy);
    ctx.arc(cx, cy, radius + bevelOff, 0, TWO_PI);
    ctx.stroke();

    // 3. 24 etched radial sleeper / calibration ticks (single batched path)
    ctx.strokeStyle = active ? `rgba(${sector.accentRgb}, 0.34)` : "rgba(148, 163, 184, 0.18)";
    ctx.lineWidth = 1.2;
    const tIn = radius - bevelOff - 1.5;
    const tOut = radius + bevelOff + 1.5;
    ctx.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = (i * TWO_PI) / 24;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      ctx.moveTo(cx + ca * tIn, cy + sa * tIn);
      ctx.lineTo(cx + ca * tOut, cy + sa * tOut);
    }
    ctx.stroke();

    if (active) {
      // 4. Vivid additive outer plasma bloom
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TWO_PI);
      ctx.lineWidth = 13;
      ctx.strokeStyle =
        overdriveTimer > 0
          ? `hsla(${hueShift}, 95%, 65%, 0.3)`
          : `rgba(${sector.accentRgb}, ${0.24 + audioBass * 0.16})`;
      ctx.stroke();
      ctx.restore();
    }

    // 5. Primary recessed glowing plasma conduit
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, TWO_PI);
    ctx.lineWidth = active ? 4.4 : 2.6;
    ctx.strokeStyle =
      overdriveTimer > 0 && active
        ? `hsla(${hueShift}, 95%, 70%, 0.94)`
        : active
        ? `rgba(${sector.accentRgb}, 0.94)`
        : "rgba(186, 230, 253, 0.38)";
    ctx.stroke();

    // 6. Crisp specular filament + animated directional flow dashes + 2 traveling energy pulses
    if (active) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TWO_PI);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
      ctx.lineWidth = 2.0;
      ctx.setLineDash([14, 28]);
      ctx.lineDashOffset = -bgTime * 54 * (player.direction || 1);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TWO_PI);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#ffffff";
      for (let p = 0; p < 2; p++) {
        const pa = bgTime * 1.15 * (player.direction || 1) + p * Math.PI;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(pa) * radius, cy + Math.sin(pa) * radius, 2.8, 0, TWO_PI);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawMoodCloud(x, y, radius, rgb, alpha) {
    if (alpha <= 0.002 || radius <= 2) return;
    const spr = getGlowSprite(rgb);
    ctx.save();
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(spr, x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
  }

  function getVignetteCanvas(maxStarR) {
    if (vignetteCanvas && vignetteCanvas.width === width && vignetteCanvas.height === height) {
      return vignetteCanvas;
    }
    const vc = document.createElement("canvas");
    vc.width = Math.max(1, Math.floor(width));
    vc.height = Math.max(1, Math.floor(height));
    const vctx = vc.getContext("2d");
    const vig = vctx.createRadialGradient(cx, cy, outerRadius * 0.9, cx, cy, maxStarR * 1.05);
    vig.addColorStop(0, "rgba(4, 8, 18, 0.18)");
    vig.addColorStop(0.65, "rgba(2, 6, 18, 0.08)");
    vig.addColorStop(1, "rgba(2, 6, 18, 0.52)");
    vctx.fillStyle = vig;
    vctx.fillRect(0, 0, vc.width, vc.height);
    vignetteCanvas = vc;
    return vc;
  }

  const constellationBuf = new Float32Array(48);

  function drawDynamicBackground(biome, sector, maxStarR) {
    const bass = Math.max(audioBass, beatPulse * 0.5) * 0.65;
    const mid = audioMid * 0.65;
    const treb = audioTreble * 0.6;
    const slowT = bgTime * 0.22;

    // 10 Subtle, Moody & Viby Atmospheric Cosmic Backgrounds (low-contrast, zero playfield distraction)
    if (biome === 0) {
      // 0: Midnight Indigo Mist
      drawMoodCloud(cx + Math.cos(slowT * 0.7) * width * 0.28, cy + Math.sin(slowT * 0.5) * height * 0.24, maxStarR * 0.95, "56, 189, 248", 0.08 + bass * 0.05);
      drawMoodCloud(cx - Math.cos(slowT * 0.55) * width * 0.3, cy - Math.sin(slowT * 0.6) * height * 0.25, maxStarR * 0.9, "99, 102, 241", 0.09 + mid * 0.04);
    } else if (biome === 1) {
      // 1: Aurora Veil (soft muted emerald & teal drifting at outer top/bottom edges)
      drawMoodCloud(cx + Math.sin(slowT * 0.6) * width * 0.32, height * 0.12, maxStarR * 0.85, "45, 212, 191", 0.09 + bass * 0.05);
      drawMoodCloud(cx - Math.sin(slowT * 0.5) * width * 0.3, height * 0.88, maxStarR * 0.85, "16, 185, 129", 0.07 + mid * 0.05);
      ctx.save();
      ctx.strokeStyle = `rgba(94, 234, 212, ${0.06 + treb * 0.05})`;
      ctx.lineWidth = 24;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let x = 0; x <= width; x += Math.max(32, width / 14)) {
        const y = height * 0.18 + Math.sin(x * 0.0045 + slowT * 1.4) * 26;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    } else if (biome === 2) {
      // 2: Dusk Rose Horizon (moody plum, twilight violet & muted rose)
      drawMoodCloud(cx - width * 0.22, cy - height * 0.22, maxStarR * 0.95, "192, 132, 252", 0.09 + mid * 0.04);
      drawMoodCloud(cx + width * 0.24, cy + height * 0.26, maxStarR * 0.9, "244, 114, 182", 0.08 + bass * 0.04);
    } else if (biome === 3) {
      // 3: Lunar Eclipse Mist (serene silver-blue moonlight clouds — zero extra rings)
      drawMoodCloud(cx - width * 0.18, cy - height * 0.16, maxStarR * 0.95, "148, 163, 184", 0.09 + bass * 0.05);
      drawMoodCloud(cx + width * 0.2, cy + height * 0.2, maxStarR * 0.85, "125, 211, 252", 0.07 + mid * 0.04);
    } else if (biome === 4) {
      // 4: Obsidian Amber Bokeh (smoky charcoal with soft warm amber embers)
      drawMoodCloud(cx, height * 0.92, maxStarR * 0.95, "217, 119, 6", 0.09 + bass * 0.04);
      drawMoodCloud(cx, height * 0.12, maxStarR * 0.8, "71, 85, 105", 0.07);
      ctx.save();
      ctx.fillStyle = `rgba(251, 191, 36, ${0.07 + treb * 0.06})`;
      ctx.beginPath();
      for (let i = 0; i < Math.min(14, pulsarEmbers.length); i++) {
        const pe = pulsarEmbers[i];
        const rad = outerRadius * 1.25 + pe.dist * (maxStarR - outerRadius * 1.1);
        const bx = cx + Math.cos(pe.angle * 0.7 + slowT * 0.2) * rad;
        const by = cy + Math.sin(pe.angle * 0.7 + slowT * 0.2) * rad;
        const er = 5 + pe.size * 2.2;
        ctx.moveTo(bx + er, by);
        ctx.arc(bx, by, er, 0, TWO_PI);
      }
      ctx.fill();
      ctx.restore();
    } else if (biome === 5) {
      // 5: Deep Ocean Abyss (tranquil midnight teal drifting caustic waves — zero extra rings)
      drawMoodCloud(cx, cy, maxStarR * 0.95, "14, 116, 144", 0.09 + bass * 0.04);
      drawMoodCloud(cx + Math.cos(slowT * 0.5) * width * 0.26, height * 0.84, maxStarR * 0.82, "56, 189, 248", 0.07 + mid * 0.04);
    } else if (biome === 6) {
      // 6: Velvet Lavender Drift (dreamy muted lavender & dusk magenta silk mist)
      drawMoodCloud(cx + Math.cos(slowT * 0.5) * width * 0.25, cy - height * 0.24, maxStarR * 0.92, "167, 139, 250", 0.09 + mid * 0.04);
      drawMoodCloud(cx - Math.cos(slowT * 0.45) * width * 0.25, cy + height * 0.28, maxStarR * 0.88, "139, 92, 246", 0.07 + bass * 0.04);
    } else if (biome === 7) {
      // 7: Starlight Rain (lo-fi calm diagonal silver starlight streaks)
      drawMoodCloud(cx, cy * 0.6, maxStarR * 0.9, "100, 116, 139", 0.08);
      ctx.save();
      ctx.strokeStyle = `rgba(203, 213, 225, ${0.07 + treb * 0.05})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const seed = i * 97.3;
        const prog = ((slowT * 0.9 + (i * 0.17)) % 1);
        const rx = ((seed * 13) % width);
        const ry = prog * (height + 80) - 40;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 14, ry + 34);
      }
      ctx.stroke();
      ctx.restore();
    } else if (biome === 8) {
      // 8: Solstice Dusk (warm moody burgundy & burnt-sienna twilight)
      drawMoodCloud(cx + width * 0.2, height * 0.82, maxStarR * 0.95, "225, 29, 72", 0.07 + bass * 0.04);
      drawMoodCloud(cx - width * 0.22, height * 0.2, maxStarR * 0.9, "251, 146, 60", 0.06 + mid * 0.04);
    } else {
      // 9: Astral Frost (quiet arctic sapphire mist + whisper-faint constellation lines)
      drawMoodCloud(cx, cy, maxStarR * 0.95, "56, 189, 248", 0.06 + mid * 0.04);
      ctx.save();
      const cnLen = Math.min(24, constellationNodes.length);
      for (let i = 0; i < cnLen; i++) {
        const cn = constellationNodes[i];
        const r = Math.max(outerRadius * 1.28, cn.dist * maxStarR);
        constellationBuf[i * 2] = cx + Math.cos(cn.angle) * r;
        constellationBuf[i * 2 + 1] = cy + Math.sin(cn.angle) * r;
      }
      const linkDist = Math.min(width, height) * 0.3;
      const linkDistSq = linkDist * linkDist;
      ctx.strokeStyle = "rgba(186, 230, 253, 0.055)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let i = 0; i < cnLen; i++) {
        const ix = constellationBuf[i * 2];
        const iy = constellationBuf[i * 2 + 1];
        for (let j = i + 1; j < cnLen; j++) {
          const jx = constellationBuf[j * 2];
          const jy = constellationBuf[j * 2 + 1];
          const dx = ix - jx;
          const dy = iy - jy;
          if (dx * dx + dy * dy < linkDistSq) {
            ctx.moveTo(ix, iy);
            ctx.lineTo(jx, jy);
          }
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    // --- Thumper-Inspired Obsidian Rhythm-Tunnel Abyss (zero shadowBlur, low-contrast) ---
    ctx.save();
    const voidRot = reducedMotion ? 0 : bgTime * 0.04;
    const voidBaseAlpha = 0.055 + bass * 0.11 + (beatPulse * 0.055);
    const spineIn = innerRadius * 0.62;
    const spineOut = maxStarR * 1.15;

    // 8 radial obsidian spine struts anchoring the void depth
    ctx.strokeStyle = `rgba(${sector.accentRgb}, ${Math.min(0.14, 0.04 + bass * 0.06)})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    for (let s = 0; s < 8; s++) {
      const sa = (s * TWO_PI) / 8 + voidRot;
      const csa = Math.cos(sa);
      const ssa = Math.sin(sa);
      ctx.moveTo(cx + csa * spineIn, cy + ssa * spineIn);
      ctx.lineTo(cx + csa * spineOut, cy + ssa * spineOut);
    }
    ctx.stroke();

    // 9 depth-advancing octagonal abyss ribs (distinct from circular playable orbits!)
    const ribSpeed = reducedMotion ? 0 : 0.22 + audioEnergy * 0.14;
    for (let r = 0; r < 9; r++) {
      const prog = (r / 9 + bgTime * ribSpeed) % 1;
      const ribR = spineIn + Math.pow(prog, 2.25) * (spineOut - spineIn);
      const ribAlpha = Math.sin(prog * Math.PI) * voidBaseAlpha * 1.15;
      if (ribAlpha <= 0.008) continue;
      ctx.strokeStyle = `rgba(2, 6, 23, ${Math.min(0.32, ribAlpha * 2.1)})`;
      ctx.lineWidth = 2.6 + prog * 4.5;
      ctx.beginPath();
      for (let v = 0; v < 8; v++) {
        const va = (v * TWO_PI) / 8 + voidRot;
        const vx = cx + Math.cos(va) * ribR;
        const vy = cy + Math.sin(va) * ribR;
        if (v === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = `rgba(${sector.accentRgb}, ${Math.min(0.22, ribAlpha)})`;
      ctx.lineWidth = 1.0 + prog * 1.2;
      ctx.stroke();
    }

    // 16 subtle rhythm void warp streaks rushing outward during active play
    if (state === "PLAYING" && !reducedMotion) {
      const streakStart = outerRadius * 1.12;
      ctx.strokeStyle = `rgba(${sector.accentRgb}, ${Math.min(0.18, 0.05 + audioEnergy * 0.1)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const sa = i * 2.39996 + voidRot * 1.4;
        const p = (i * 0.173 + bgTime * (0.48 + audioBass * 0.4)) % 1;
        const r0 = streakStart + Math.pow(p, 1.8) * (spineOut - streakStart);
        const r1 = r0 + 18 + p * 46;
        const csa = Math.cos(sa);
        const ssa = Math.sin(sa);
        ctx.moveTo(cx + csa * r0, cy + ssa * r0);
        ctx.lineTo(cx + csa * r1, cy + ssa * r1);
      }
      ctx.stroke();
    }

    // Flanking Obsidian Monolith Rib-Walls along far left & right edges (Thumper canyon feel)
    const wallSpan = Math.min(width * 0.16, 130);
    const segs = 12;
    for (const side of [-1, 1]) {
      const edgeX = side < 0 ? 0 : width;
      ctx.fillStyle = `rgba(2, 6, 23, ${0.42 + bass * 0.14})`;
      ctx.strokeStyle = `rgba(${sector.accentRgb}, ${Math.min(0.2, 0.06 + bass * 0.08)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(edgeX, 0);
      for (let i = 0; i <= segs; i++) {
        const py = (i / segs) * height;
        const tooth = i % 2 === 0 ? 0.55 : 1.0;
        const wave = 0.8 + 0.2 * Math.sin(bgTime * 1.4 + i * 0.9 + side);
        const depth = wallSpan * tooth * wave * (0.68 + mid * 0.35);
        ctx.lineTo(edgeX - side * depth, py);
      }
      ctx.lineTo(edgeX, height);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 4 Distant Wireframe Void Octahedra slowly tumbling in outer corners
    const octDist = Math.max(outerRadius * 1.48, maxStarR * 0.72);
    const octR = Math.max(18, Math.min(38, maxStarR * 0.065));
    ctx.strokeStyle = `rgba(${sector.accentRgb}, ${Math.min(0.2, 0.065 + beatPulse * 0.09)})`;
    ctx.lineWidth = 1.2;
    for (let c = 0; c < 4; c++) {
      const ca = Math.PI * 0.25 + c * Math.PI * 0.5;
      const ox = cx + Math.cos(ca) * octDist;
      const oy = cy + Math.sin(ca) * octDist;
      const spin = (reducedMotion ? 0.3 : bgTime * (c % 2 === 0 ? 0.32 : -0.28)) + c;
      const sq = 0.45 + 0.3 * Math.sin(spin * 1.3);
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(spin);
      ctx.beginPath();
      ctx.moveTo(0, -octR);
      ctx.lineTo(octR * sq, 0);
      ctx.lineTo(0, octR);
      ctx.lineTo(-octR * sq, 0);
      ctx.closePath();
      ctx.moveTo(-octR * 0.82, 0);
      ctx.lineTo(octR * 0.82, 0);
      ctx.moveTo(0, -octR);
      ctx.lineTo(octR * 0.82, 0);
      ctx.lineTo(0, octR);
      ctx.lineTo(-octR * 0.82, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // 4 Diagonal Bass-Reactive Rhythm Shock-Chevrons surging outward
    if (!reducedMotion) {
      const chStart = outerRadius * 1.15;
      const chAlpha = Math.min(0.2, 0.045 + bass * 0.1 + beatPulse * 0.06);
      ctx.strokeStyle = `rgba(${sector.accentRgb}, ${chAlpha})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let d = 0; d < 4; d++) {
        const da = Math.PI * 0.25 + d * Math.PI * 0.5;
        for (let k = 0; k < 2; k++) {
          const p = (bgTime * (0.42 + bass * 0.28) + k * 0.5 + d * 0.13) % 1;
          const r = chStart + Math.pow(p, 1.7) * (spineOut - chStart);
          const sz = 10 + p * 18;
          const cosD = Math.cos(da), sinD = Math.sin(da);
          const nx = -sinD, ny = cosD;
          const tx = cx + cosD * r, ty = cy + sinD * r;
          ctx.moveTo(tx - cosD * sz + nx * sz * 0.9, ty - sinD * sz + ny * sz * 0.9);
          ctx.lineTo(tx, ty);
          ctx.lineTo(tx - cosD * sz - nx * sz * 0.9, ty - sinD * sz - ny * sz * 0.9);
        }
      }
      ctx.stroke();
    }
    // --- 5 Rotating Cosmic / Thumper Skybox Megastructures (zero shadowBlur, low contrast) ---
    const skySpin = reducedMotion ? 0 : bgTime;

    // 1) Counter-Rotating Dyson Gear-Rings
    for (let g = 0; g < 2; g++) {
      const gR = g === 0 ? Math.max(outerRadius * 1.55, maxStarR * 0.74) : Math.max(outerRadius * 1.85, maxStarR * 0.94);
      const gRot = skySpin * (g === 0 ? 0.11 : -0.08);
      const segs = g === 0 ? 6 : 8;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(gRot);
      ctx.strokeStyle = `rgba(${g === 0 ? "148, 163, 184" : sector.accentRgb}, ${Math.min(0.24, 0.08 + bass * 0.08)})`;
      ctx.lineWidth = g === 0 ? 2.2 : 1.8;
      ctx.beginPath();
      for (let s = 0; s < segs; s++) {
        const a0 = (s * TWO_PI) / segs + 0.14;
        const a1 = ((s + 1) * TWO_PI) / segs - 0.14;
        ctx.moveTo(Math.cos(a0) * gR, Math.sin(a0) * gR);
        ctx.arc(0, 0, gR, a0, a1);
        // Protruding industrial gear teeth
        const tMid = (a0 + a1) * 0.5;
        const toothOut = gR + (g === 0 ? 12 : 15);
        ctx.moveTo(Math.cos(tMid - 0.04) * gR, Math.sin(tMid - 0.04) * gR);
        ctx.lineTo(Math.cos(tMid - 0.025) * toothOut, Math.sin(tMid - 0.025) * toothOut);
        ctx.lineTo(Math.cos(tMid + 0.025) * toothOut, Math.sin(tMid + 0.025) * toothOut);
        ctx.lineTo(Math.cos(tMid + 0.04) * gR, Math.sin(tMid + 0.04) * gR);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 2) Counter-Rotating Sacred-Geometry Hexagram Lattice
    const hexR = Math.max(outerRadius * 1.38, maxStarR * 0.64);
    ctx.strokeStyle = `rgba(${sector.accentRgb}, ${Math.min(0.22, 0.065 + beatPulse * 0.1)})`;
    ctx.lineWidth = 1.1;
    for (let h = 0; h < 2; h++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(skySpin * (h === 0 ? 0.09 : -0.07) + h * (Math.PI / 6));
      ctx.beginPath();
      for (let t = 0; t < 2; t++) {
        for (let v = 0; v < 3; v++) {
          const va = (v * TWO_PI) / 3 + t * (Math.PI / 3);
          const vx = Math.cos(va) * hexR;
          const vy = Math.sin(va) * hexR;
          if (v === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
      }
      ctx.stroke();
      ctx.restore();
    }

    // 3) 5 Orbiting Tumbling Monolith Pylons
    for (let p = 0; p < 5; p++) {
      const pDist = outerRadius * 1.42 + (p % 3) * (maxStarR * 0.14);
      const pAng = (p * TWO_PI) / 5 + skySpin * (p % 2 === 0 ? 0.12 : -0.09);
      const pxM = cx + Math.cos(pAng) * pDist;
      const pyM = cy + Math.sin(pAng) * pDist;
      const pLen = 14 + (p % 3) * 7;
      const pWid = 4.5 + (p % 2) * 2;
      ctx.save();
      ctx.translate(pxM, pyM);
      ctx.rotate(skySpin * (p % 2 === 0 ? 0.65 : -0.55) + p);
      ctx.fillStyle = "rgba(8, 14, 28, 0.56)";
      ctx.strokeStyle = `rgba(148, 163, 184, ${Math.min(0.28, 0.11 + mid * 0.09)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -pLen);
      ctx.lineTo(pWid, -pLen * 0.35);
      ctx.lineTo(pWid * 0.85, pLen);
      ctx.lineTo(-pWid * 0.85, pLen);
      ctx.lineTo(-pWid, -pLen * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = `rgba(${sector.accentRgb}, ${Math.min(0.22, 0.08 + beatPulse * 0.12)})`;
      ctx.fillRect(-1.1, -pLen * 0.55, 2.2, pLen * 1.1);
      ctx.restore();
    }

    // 4) Twin Sweeping Void-Radar Beams
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(skySpin * 0.32);
    const radarAlpha = Math.min(0.11, 0.03 + mid * 0.055);
    ctx.fillStyle = `rgba(${sector.accentRgb}, ${radarAlpha})`;
    for (let r = 0; r < 2; r++) {
      const ra = r * Math.PI;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxStarR * 1.15, ra - 0.16, ra + 0.16);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 5) 4 Rotating Cosmic Spiral Filaments
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(skySpin * (0.14 + audioEnergy * 0.08));
    ctx.strokeStyle = `rgba(203, 213, 225, ${Math.min(0.14, 0.04 + treb * 0.07)})`;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([8, 12]);
    ctx.beginPath();
    const spStart = outerRadius * 1.25;
    const spEnd = maxStarR * 1.15;
    for (let arm = 0; arm < 4; arm++) {
      const baseA = (arm * TWO_PI) / 4;
      for (let k = 0; k <= 14; k++) {
        const u = k / 14;
        const r = spStart + u * (spEnd - spStart);
        const a = baseA + u * 1.45;
        const sx = Math.cos(a) * r;
        const sy = Math.sin(a) * r;
        if (k === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // --- Weird-Celestial Cosmic Skybox (zero shadowBlur, 60fps) ---
    // 1) Iridescent Astral Nebula Rift (deep violet, eldritch teal, celestial gold)
    drawMoodCloud(
      width * 0.18 + Math.cos(slowT * 0.45) * 28,
      height * 0.22 + Math.sin(slowT * 0.35) * 22,
      maxStarR * 0.62,
      "139, 92, 246",
      0.13 + bass * 0.05
    );
    drawMoodCloud(
      width * 0.82 - Math.sin(slowT * 0.4) * 26,
      height * 0.28 + Math.cos(slowT * 0.32) * 20,
      maxStarR * 0.56,
      "20, 184, 166",
      0.11 + mid * 0.05
    );
    drawMoodCloud(
      width * 0.5 + Math.sin(slowT * 0.28) * width * 0.14,
      height * 0.88,
      maxStarR * 0.58,
      "251, 191, 36",
      0.085 + bass * 0.045
    );

    // 2) Colossal Eclipsed Celestial Leviathan (Fractured Ringed Planet — upper-left)
    {
      const plX = width * 0.16;
      const plY = height * 0.21;
      const plR = Math.max(26, Math.min(width, height) * 0.105);
      const ringTilt = -0.34 + Math.sin(skySpin * 0.08) * 0.04;
      ctx.save();
      ctx.translate(plX, plY);
      ctx.rotate(ringTilt);

      // Soft astral corona behind eclipsed planet
      const plAuraR = plR * 2.15;
      ctx.globalAlpha = 0.24 + bass * 0.08;
      ctx.drawImage(getGlowSprite("167, 139, 250"), -plAuraR, -plAuraR, plAuraR * 2, plAuraR * 2);
      ctx.globalAlpha = 1;

      // Back half of shattered iridescent rings
      for (let b = 0; b < 2; b++) {
        const rx = plR * (1.72 + b * 0.34);
        const ry = rx * 0.27;
        ctx.strokeStyle = b === 0 ? "rgba(253, 224, 71, 0.30)" : "rgba(167, 139, 250, 0.26)";
        ctx.lineWidth = b === 0 ? 4.2 : 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, Math.PI * 1.04, Math.PI * 1.56);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, Math.PI * 1.64, Math.PI * 1.96);
        ctx.stroke();
      }

      // Eclipsed obsidian-indigo sphere with glowing golden-violet crescent rim
      const plGrad = ctx.createRadialGradient(plR * 0.38, -plR * 0.38, plR * 0.18, 0, 0, plR);
      plGrad.addColorStop(0, "rgba(253, 224, 71, 0.22)");
      plGrad.addColorStop(0.32, "#1e1b4b");
      plGrad.addColorStop(0.75, "#090d1f");
      plGrad.addColorStop(1, "#020617");
      ctx.fillStyle = plGrad;
      ctx.beginPath();
      ctx.arc(0, 0, plR, 0, TWO_PI);
      ctx.fill();

      // Luminous crescent eclipse corona arc
      ctx.strokeStyle = `rgba(253, 224, 71, ${0.42 + beatPulse * 0.2})`;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, plR + 1.2, -Math.PI * 0.62, Math.PI * 0.08);
      ctx.stroke();
      ctx.strokeStyle = "rgba(192, 132, 252, 0.32)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, plR + 3.2, -Math.PI * 0.85, Math.PI * 0.35);
      ctx.stroke();

      // Front half of shattered rings
      for (let b = 0; b < 2; b++) {
        const rx = plR * (1.72 + b * 0.34);
        const ry = rx * 0.27;
        ctx.strokeStyle = b === 0 ? "rgba(253, 224, 71, 0.34)" : "rgba(167, 139, 250, 0.28)";
        ctx.lineWidth = b === 0 ? 4.4 : 2.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, Math.PI * 0.05, Math.PI * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, Math.PI * 0.50, Math.PI * 0.96);
        ctx.stroke();
      }

      // 2 tiny luminous moons orbiting the shattered ring plane
      for (let m = 0; m < 2; m++) {
        const ma = skySpin * (m === 0 ? 0.28 : -0.19) + m * 2.4;
        const mrx = plR * (1.88 + m * 0.42);
        const mx = Math.cos(ma) * mrx;
        const my = Math.sin(ma) * mrx * 0.27;
        ctx.fillStyle = m === 0 ? "#fef08a" : "#67e8f9";
        ctx.beginPath();
        ctx.arc(mx, my, m === 0 ? 3.2 : 2.4, 0, TWO_PI);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3) Weird-Celestial "Ophanim" Interlocking Astrolabe Halo (upper-right)
    {
      const opX = width * 0.83;
      const opY = height * 0.24;
      const opR = Math.max(24, Math.min(width, height) * 0.095);
      ctx.save();
      ctx.translate(opX, opY);

      const opAuraR = opR * 2.0;
      ctx.globalAlpha = 0.20 + treb * 0.08;
      ctx.drawImage(getGlowSprite("45, 212, 191"), -opAuraR, -opAuraR, opAuraR * 2, opAuraR * 2);
      ctx.globalAlpha = 1;

      // 3 counter-rotating tilted meridian rings
      for (let r = 0; r < 3; r++) {
        const ang = skySpin * (r === 0 ? 0.16 : r === 1 ? -0.12 : 0.09) + r * 1.05;
        const ryScale = 0.36 + 0.18 * Math.sin(skySpin * 0.22 + r * 2.1);
        ctx.save();
        ctx.rotate(ang);
        ctx.strokeStyle = r === 1
          ? `rgba(253, 224, 71, ${0.28 + beatPulse * 0.14})`
          : `rgba(94, 234, 212, ${0.24 + mid * 0.12})`;
        ctx.lineWidth = r === 1 ? 1.8 : 1.3;
        ctx.beginPath();
        ctx.ellipse(0, 0, opR * (0.9 + r * 0.16), opR * (0.9 + r * 0.16) * ryScale, 0, 0, TWO_PI);
        ctx.stroke();

        // 2 luminous celestial "eye" nodes per ring
        for (let e = 0; e < 2; e++) {
          const ea = e * Math.PI + skySpin * (r % 2 === 0 ? 0.4 : -0.35);
          const ex = Math.cos(ea) * opR * (0.9 + r * 0.16);
          const ey = Math.sin(ea) * opR * (0.9 + r * 0.16) * ryScale;
          ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
          ctx.strokeStyle = r === 1 ? "#fde047" : "#67e8f9";
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.ellipse(ex, ey, 5.2, 2.8, ea, 0, TWO_PI);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#fef9c3";
          ctx.beginPath();
          ctx.arc(ex, ey, 1.5 + beatPulse * 0.7, 0, TWO_PI);
          ctx.fill();
        }
        ctx.restore();
      }

      // Radiant center star-sigil
      const sigR = opR * (0.24 + beatPulse * 0.06);
      ctx.fillStyle = "rgba(254, 240, 138, 0.75)";
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const ka = (k * Math.PI) / 4 + skySpin * 0.25;
        const kr = k % 2 === 0 ? sigR * 1.4 : sigR * 0.45;
        if (k === 0) ctx.moveTo(Math.cos(ka) * kr, Math.sin(ka) * kr);
        else ctx.lineTo(Math.cos(ka) * kr, Math.sin(ka) * kr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 4) Sinuous Astral Aurora / Gravitational Wormhole Ribbons sweeping the upper sky
    if (!reducedMotion) {
      ctx.save();
      ctx.lineCap = "round";
      for (let f = 0; f < 2; f++) {
        ctx.strokeStyle = f === 0
          ? `rgba(192, 132, 252, ${0.11 + mid * 0.06})`
          : `rgba(253, 224, 71, ${0.08 + treb * 0.05})`;
        ctx.lineWidth = f === 0 ? 18 : 8;
        ctx.beginPath();
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const ax = -20 + u * (width + 40);
          const ay = height * (f === 0 ? 0.14 : 0.17) +
            Math.sin(u * Math.PI * 2.2 + skySpin * 0.45 + f * 1.7) * (24 + f * 12) +
            Math.cos(u * Math.PI * 4.0 - skySpin * 0.28) * 10;
          if (i === 0) ctx.moveTo(ax, ay);
          else ctx.lineTo(ax, ay);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // 5) 14 Crisp 4-Point Diffraction-Spike Celestial Stars + 2 Periodic Shooting Comets
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const ang = (i * 2.399963) + 0.4;
      const dist = outerRadius * 1.18 + ((i * 0.37) % 1) * (maxStarR * 0.72);
      const sx = cx + Math.cos(ang) * dist;
      const sy = cy + Math.sin(ang) * dist;
      if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;
      const tw = 0.55 + 0.45 * Math.sin(skySpin * (1.2 + (i % 5) * 0.45) + i * 1.9);
      const sr = (4.5 + (i % 4) * 2.4) * tw;
      ctx.strokeStyle = i % 3 === 0
        ? `rgba(254, 240, 138, ${0.42 * tw})`
        : i % 3 === 1
        ? `rgba(186, 230, 253, ${0.44 * tw})`
        : `rgba(216, 180, 254, ${0.42 * tw})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(sx - sr, sy); ctx.lineTo(sx + sr, sy);
      ctx.moveTo(sx, sy - sr); ctx.lineTo(sx, sy + sr);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.55 * tw;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.3, 0, TWO_PI);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (!reducedMotion) {
      for (let c = 0; c < 2; c++) {
        const cycle = (bgTime * 0.14 + c * 0.53) % 1;
        if (cycle > 0.28) continue;
        const p = cycle / 0.28;
        const startX = c === 0 ? width * 0.12 : width * 0.88;
        const startY = c === 0 ? -20 : height * 0.08;
        const dirX = c === 0 ? width * 0.72 : -width * 0.68;
        const dirY = height * 0.52;
        const hx = startX + dirX * p;
        const hy = startY + dirY * p;
        const tailLen = 95;
        const mag = Math.hypot(dirX, dirY) || 1;
        const tx = hx - (dirX / mag) * tailLen;
        const ty = hy - (dirY / mag) * tailLen;
        const cAlpha = Math.sin(p * Math.PI) * 0.58;
        ctx.strokeStyle = c === 0
          ? `rgba(186, 230, 253, ${cAlpha})`
          : `rgba(253, 224, 71, ${cAlpha})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, cAlpha * 1.4)})`;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.2, 0, TWO_PI);
        ctx.fill();
      }
    }
    ctx.restore();

    ctx.restore();

    // Soft ambient audio-reactive nebula pulse (no extra ring around the playable orbits)
    if (audioEnergy > 0.03) {
      drawMoodCloud(cx, cy, maxStarR * 0.95, sector.accentRgb, Math.min(0.11, audioEnergy * 0.085));
    }

    // Calm, delicate distant starfield batched into 2 alpha passes (eliminates 76 string allocs & draw calls)
    ctx.save();
    ctx.fillStyle = "#e2e8f0";
    ctx.globalAlpha = Math.min(0.45, 0.22 + treb * 0.08);
    ctx.beginPath();
    for (let i = 0; i < stars.length; i += 2) {
      const s = stars[i];
      const rNow = s.dist * maxStarR;
      const sx = cx + Math.cos(s.angle) * rNow;
      const sy = cy + Math.sin(s.angle) * rNow;
      const sr = s.r * 0.85;
      ctx.moveTo(sx + sr, sy);
      ctx.arc(sx, sy, sr, 0, TWO_PI);
    }
    ctx.fill();
    ctx.globalAlpha = Math.min(0.48, 0.34 + treb * 0.08);
    ctx.beginPath();
    for (let i = 1; i < stars.length; i += 2) {
      const s = stars[i];
      const rNow = s.dist * maxStarR;
      const sx = cx + Math.cos(s.angle) * rNow;
      const sy = cy + Math.sin(s.angle) * rNow;
      const sr = s.r * 0.85;
      ctx.moveTo(sx + sr, sy);
      ctx.arc(sx, sy, sr, 0, TWO_PI);
    }
    ctx.fill();
    ctx.restore();

    // Cached static arena vignette
    ctx.drawImage(getVignetteCanvas(maxStarR), 0, 0);

    // Subtle chromatic impact flash on Railgun / Chroma / Overdrive
    if (bgChromaFlash > 0 && !reducedMotion) {
      const flash = ctx.createRadialGradient(cx, cy, innerRadius * 0.3, cx, cy, maxStarR);
      flash.addColorStop(0, `rgba(${sector.accentRgb}, ${bgChromaFlash * 0.12})`);
      flash.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = flash;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function renderOrbit3DScene(cam, sector, renderMode, isDriftMode) {
    const SEG = 72;
    const rInDeck = Math.max(12, innerRadius - 14);
    const rOutDeck = outerRadius + 14;
    const inDeckTop = new Array(SEG + 1);
    const outDeckTop = new Array(SEG + 1);
    const inDeckBot = new Array(SEG + 1);
    const outDeckBot = new Array(SEG + 1);
    const inCurbTop = new Array(SEG + 1);
    const outCurbTop = new Array(SEG + 1);
    const inRail = new Array(SEG + 1);
    const outRail = new Array(SEG + 1);
    const inRailMid = new Array(SEG + 1);
    const outRailMid = new Array(SEG + 1);

    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * TWO_PI;
      inDeckTop[i] = projectOrbitAngle(a, rInDeck, 0, cam);
      outDeckTop[i] = projectOrbitAngle(a, rOutDeck, 0, cam);
      inDeckBot[i] = projectOrbitAngle(a, rInDeck, -11, cam);
      outDeckBot[i] = projectOrbitAngle(a, rOutDeck, -11, cam);
      inCurbTop[i] = projectOrbitAngle(a, rInDeck, 6, cam);
      outCurbTop[i] = projectOrbitAngle(a, rOutDeck, 6, cam);
      inRail[i] = projectOrbitAngle(a, innerRadius, 0.5, cam);
      outRail[i] = projectOrbitAngle(a, outerRadius, 0.5, cam);
      inRailMid[i] = projectOrbitAngle(a, innerRadius, 2.2, cam);
      outRailMid[i] = projectOrbitAngle(a, outerRadius, 2.2, cam);
    }

    // 1. Under-viaduct support pylons descending into the abyss (every 12th station)
    ctx.save();
    for (let i = 0; i < SEG; i += 12) {
      const a = (i / SEG) * TWO_PI;
      const pTopI = projectOrbitAngle(a, rInDeck + 6, -11, cam);
      const pBotI = projectOrbitAngle(a, rInDeck + 6, -64, cam);
      const pTopO = projectOrbitAngle(a, rOutDeck - 6, -11, cam);
      const pBotO = projectOrbitAngle(a, rOutDeck - 6, -64, cam);
      if (pTopI.visible && pBotI.visible) {
        ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
        ctx.lineWidth = Math.max(2, 7 * pTopI.scale);
        ctx.beginPath();
        ctx.moveTo(pTopI.x, pTopI.y);
        ctx.lineTo(pBotI.x, pBotI.y);
        ctx.stroke();
        ctx.strokeStyle = `rgba(${sector.accentRgb}, 0.25)`;
        ctx.lineWidth = Math.max(0.8, 1.4 * pTopI.scale);
        ctx.beginPath();
        ctx.moveTo(pTopI.x, pTopI.y);
        ctx.lineTo(pBotI.x, pBotI.y);
        ctx.stroke();
      }
      if (pTopO.visible && pBotO.visible) {
        ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
        ctx.lineWidth = Math.max(2, 8 * pTopO.scale);
        ctx.beginPath();
        ctx.moveTo(pTopO.x, pTopO.y);
        ctx.lineTo(pBotO.x, pBotO.y);
        ctx.stroke();
        ctx.strokeStyle = `rgba(${sector.accentRgb}, 0.25)`;
        ctx.lineWidth = Math.max(0.8, 1.5 * pTopO.scale);
        ctx.beginPath();
        ctx.moveTo(pTopO.x, pTopO.y);
        ctx.lineTo(pBotO.x, pBotO.y);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 2. Depth-sorted 3D Suspended Maglev Viaduct segments (painter's algorithm)
    const segOrder = [];
    for (let i = 0; i < SEG; i++) {
      const d = (inDeckTop[i].depth + inDeckTop[i + 1].depth + outDeckTop[i].depth + outDeckTop[i + 1].depth) * 0.25;
      segOrder.push({ i, d });
    }
    segOrder.sort((a, b) => b.d - a.d);

    const railCol0 = renderMode === "chroma" ? CHROMA_COLORS[0].hex : (player.lane === 0 ? sector.ringActive : sector.ringIdle);
    const railCol1 = renderMode === "chroma" ? CHROMA_COLORS[1].hex : (player.lane === 1 ? sector.ringActive : sector.ringIdle);
    const chevPhase = (bgTime * 1.4 * player.direction) % 1;
    const chevAlpha = 0.26 + audioBass * 0.34 + beatPulse * 0.16;

    ctx.save();
    for (let k = 0; k < segOrder.length; k++) {
      const i = segOrder[k].i;
      const i2 = i + 1;
      const iT1 = inDeckTop[i], iT2 = inDeckTop[i2];
      const oT1 = outDeckTop[i], oT2 = outDeckTop[i2];
      if (!iT1.visible || !iT2.visible || !oT1.visible || !oT2.visible) continue;

      const avgScale = Math.min(2.2, (iT1.scale + oT1.scale) * 0.5);

      // Underside dark structural skirt
      const iB1 = inDeckBot[i], iB2 = inDeckBot[i2];
      const oB1 = outDeckBot[i], oB2 = outDeckBot[i2];
      if (iB1.visible && iB2.visible) {
        ctx.fillStyle = "#020617";
        ctx.beginPath();
        ctx.moveTo(iT1.x, iT1.y);
        ctx.lineTo(iT2.x, iT2.y);
        ctx.lineTo(iB2.x, iB2.y);
        ctx.lineTo(iB1.x, iB1.y);
        ctx.closePath();
        ctx.fill();
      }
      if (oB1.visible && oB2.visible) {
        ctx.fillStyle = "#070d1d";
        ctx.beginPath();
        ctx.moveTo(oT1.x, oT1.y);
        ctx.lineTo(oT2.x, oT2.y);
        ctx.lineTo(oB2.x, oB2.y);
        ctx.lineTo(oB1.x, oB1.y);
        ctx.closePath();
        ctx.fill();
      }

      // Polished obsidian-chrome deck quad
      ctx.fillStyle = i % 2 === 0 ? "rgba(10, 18, 36, 0.88)" : "rgba(14, 24, 46, 0.84)";
      ctx.beginPath();
      ctx.moveTo(iT1.x, iT1.y);
      ctx.lineTo(iT2.x, iT2.y);
      ctx.lineTo(oT2.x, oT2.y);
      ctx.lineTo(oT1.x, oT1.y);
      ctx.closePath();
      ctx.fill();

      // Subtle deck seam cross-tie
      if (i % 2 === 0) {
        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
        ctx.lineWidth = Math.max(0.6, 1.0 * avgScale);
        ctx.beginPath();
        ctx.moveTo(iT1.x, iT1.y);
        ctx.lineTo(oT1.x, oT1.y);
        ctx.stroke();
      }

      // Animated directional chevron light-bars on deck surface
      if (i % 2 === 0) {
        const a0 = ((i + chevPhase) / SEG) * TWO_PI;
        const aTip = ((i + chevPhase + 0.65 * player.direction) / SEG) * TWO_PI;
        const midR = (innerRadius + outerRadius) * 0.5;
        const cIn = projectOrbitAngle(a0, innerRadius + 6, 0.8, cam);
        const cOut = projectOrbitAngle(a0, outerRadius - 6, 0.8, cam);
        const cTip = projectOrbitAngle(aTip, midR, 0.8, cam);
        if (cIn.visible && cOut.visible && cTip.visible) {
          ctx.strokeStyle = `rgba(${sector.accentRgb}, ${chevAlpha})`;
          ctx.lineWidth = Math.max(0.9, 1.9 * avgScale);
          ctx.beginPath();
          ctx.moveTo(cIn.x, cIn.y);
          ctx.lineTo(cTip.x, cTip.y);
          ctx.lineTo(cOut.x, cOut.y);
          ctx.stroke();
        }
      }

      // Extruded 3D inner & outer guardrail curbs
      const iC1 = inCurbTop[i], iC2 = inCurbTop[i2];
      const oC1 = outCurbTop[i], oC2 = outCurbTop[i2];
      if (iC1.visible && iC2.visible) {
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(iT1.x, iT1.y); ctx.lineTo(iT2.x, iT2.y);
        ctx.lineTo(iC2.x, iC2.y); ctx.lineTo(iC1.x, iC1.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = `rgba(${sector.accentRgb}, ${0.35 + audioBass * 0.4})`;
        ctx.lineWidth = Math.max(0.8, 1.5 * avgScale);
        ctx.beginPath();
        ctx.moveTo(iC1.x, iC1.y); ctx.lineTo(iC2.x, iC2.y);
        ctx.stroke();
      }
      if (oC1.visible && oC2.visible) {
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.moveTo(oT1.x, oT1.y); ctx.lineTo(oT2.x, oT2.y);
        ctx.lineTo(oC2.x, oC2.y); ctx.lineTo(oC1.x, oC1.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = `rgba(${sector.accentRgb}, ${0.35 + audioBass * 0.4})`;
        ctx.lineWidth = Math.max(0.8, 1.5 * avgScale);
        ctx.beginPath();
        ctx.moveTo(oC1.x, oC1.y); ctx.lineTo(oC2.x, oC2.y);
        ctx.stroke();
      }

      // Twin Maglev Rails (gunmetal trough -> plasma glow -> specular core)
      const ir1 = inRail[i], ir2 = inRail[i2];
      const irm1 = inRailMid[i], irm2 = inRailMid[i2];
      if (ir1.visible && ir2.visible && irm1.visible && irm2.visible) {
        const active0 = player.lane === 0;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = Math.max(2, (active0 ? 11 : 7.5) * avgScale);
        ctx.beginPath(); ctx.moveTo(ir1.x, ir1.y); ctx.lineTo(ir2.x, ir2.y); ctx.stroke();
        ctx.strokeStyle = railCol0;
        ctx.lineWidth = Math.max(1.2, (active0 ? 5.2 : 2.8) * avgScale);
        ctx.beginPath(); ctx.moveTo(irm1.x, irm1.y); ctx.lineTo(irm2.x, irm2.y); ctx.stroke();
        ctx.strokeStyle = active0 ? "#ffffff" : "rgba(226, 232, 240, 0.72)";
        ctx.lineWidth = Math.max(0.6, (active0 ? 1.8 : 0.9) * avgScale);
        ctx.beginPath(); ctx.moveTo(irm1.x, irm1.y); ctx.lineTo(irm2.x, irm2.y); ctx.stroke();
      }

      const or1 = outRail[i], or2 = outRail[i2];
      const orm1 = outRailMid[i], orm2 = outRailMid[i2];
      if (or1.visible && or2.visible && orm1.visible && orm2.visible) {
        const active1 = player.lane === 1;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = Math.max(2, (active1 ? 11 : 7.5) * avgScale);
        ctx.beginPath(); ctx.moveTo(or1.x, or1.y); ctx.lineTo(or2.x, or2.y); ctx.stroke();
        ctx.strokeStyle = railCol1;
        ctx.lineWidth = Math.max(1.2, (active1 ? 5.2 : 2.8) * avgScale);
        ctx.beginPath(); ctx.moveTo(orm1.x, orm1.y); ctx.lineTo(orm2.x, orm2.y); ctx.stroke();
        ctx.strokeStyle = active1 ? "#ffffff" : "rgba(226, 232, 240, 0.72)";
        ctx.lineWidth = Math.max(0.6, (active1 ? 1.8 : 0.9) * avgScale);
        ctx.beginPath(); ctx.moveTo(orm1.x, orm1.y); ctx.lineTo(orm2.x, orm2.y); ctx.stroke();
      }
    }
    ctx.restore();

    // 3. Collect all depth-sorted 3D renderables (Core, Lasers, Hazards, Orbs, Drones, Mines, Player)
    const items = [];

    // 3a. Center Singularity Core (upright, dead-center in world, never squashed)
    const hideArenaCoreForIntro = state === "MENU" && introAnim.active && !introAnim.exploded;
    const coreR = innerRadius * 0.34 + corePulse * 6 + beatPulse * 4.2 + audioBass * 3.5;
    const coreSkin = equippedCoreSkin || "reactor";
    const coreSkinObj = CORE_SKINS.find((c) => c.id === coreSkin) || CORE_SKINS[0];
    if (!coreExploded && !hideArenaCoreForIntro) {
      const pCore = projectOrbit3D(0, 0, 10, cam);
      const pBase = projectOrbit3D(0, 0, 0, cam);
      if (pCore.visible) {
        items.push({
          depth: pCore.depth,
          draw() {
            const sc = pCore.scale;
            const cr = coreR * sc;
            ctx.save();
            // Ground pedestal halo
            if (pBase.visible) {
              ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
              ctx.lineWidth = Math.max(1, 2 * sc);
              ctx.beginPath();
              ctx.ellipse(pBase.x, pBase.y, cr * 1.15, cr * 0.52, 0, 0, TWO_PI);
              ctx.stroke();
            }
            const coreGlowColor = bossActive
              ? "rgba(244, 63, 94, 0.72)"
              : overdriveTimer > 0
              ? `hsla(${hueShift}, 95%, 60%, 0.62)`
              : `${coreSkinObj.color}99`;
            const glowR = Math.max(10, cr * 2.35);
            const gGrad = ctx.createRadialGradient(pCore.x, pCore.y, 2, pCore.x, pCore.y, glowR);
            gGrad.addColorStop(0, coreGlowColor);
            gGrad.addColorStop(0.55, `rgba(${sector.accentRgb}, 0.16)`);
            gGrad.addColorStop(1, `rgba(${sector.accentRgb}, 0)`);
            ctx.fillStyle = gGrad;
            ctx.beginPath();
            ctx.arc(pCore.x, pCore.y, glowR, 0, TWO_PI);
            ctx.fill();

            ctx.translate(pCore.x, pCore.y);
            // Machined outer containment ring
            ctx.fillStyle = "#0b1120";
            ctx.strokeStyle = bossActive ? "#f43f5e" : coreSkinObj.color;
            ctx.lineWidth = Math.max(1.2, 2.4 * sc);
            ctx.beginPath();
            ctx.arc(0, 0, cr * 1.08, 0, TWO_PI);
            ctx.fill();
            ctx.stroke();

            // Spherical core body
            const sGrad = ctx.createRadialGradient(-cr * 0.28, -cr * 0.3, cr * 0.08, 0, 0, cr);
            sGrad.addColorStop(0, "#ffffff");
            sGrad.addColorStop(0.32, bossActive ? "#fda4af" : coreSkinObj.color);
            sGrad.addColorStop(0.78, bossActive ? "#9f1239" : "#0f172a");
            sGrad.addColorStop(1, "#020617");
            ctx.fillStyle = sGrad;
            ctx.beginPath();
            ctx.arc(0, 0, cr * 0.96, 0, TWO_PI);
            ctx.fill();

            // Rotating equatorial gyro rings
            ctx.save();
            ctx.rotate(coreRot * 0.7);
            ctx.strokeStyle = bossActive ? "#ffe4e6" : "rgba(226, 232, 240, 0.75)";
            ctx.lineWidth = Math.max(0.8, 1.8 * sc);
            ctx.beginPath();
            ctx.ellipse(0, 0, cr * 1.28, cr * 0.34, 0, 0, TWO_PI);
            ctx.stroke();
            ctx.rotate(1.1);
            ctx.strokeStyle = coreSkinObj.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, cr * 1.18, cr * 0.28, 0, 0, TWO_PI);
            ctx.stroke();
            ctx.restore();
            ctx.restore();
          },
        });
      }
    }

    // 3b. Twin Sweeping Laser Beams (pulseWaves) — true 3D beams, zero squashing!
    for (const w of pulseWaves) {
      const r = laneRadius(w.lane);
      const isOuter = w.lane === 1;
      const startR = isOuter ? outerRadius + 30 : Math.max(18, innerRadius * 0.36);
      const endR = isOuter ? r - 6 : r;
      const pMid = projectOrbitAngle(w.angle, (startR + endR) * 0.5, 12, cam);
      items.push({
        depth: pMid.visible ? pMid.depth : 1000,
        draw() {
          ctx.save();
          ctx.lineCap = "round";
          const hitHalfArc = 0.13;
          for (let b = 0; b < 2; b++) {
            const ang = b === 0 ? w.angle : w.angle + Math.PI;
            const pS = projectOrbitAngle(ang, startR, 12, cam);
            const pE = projectOrbitAngle(ang, endR, 12, cam);
            const pT = projectOrbitAngle(ang, r, 12, cam);
            if (!pS.visible || !pE.visible) continue;
            const sc = (pS.scale + pE.scale) * 0.5;
            if (!w.active) {
              const prog = 1 - Math.max(0, w.warmup / w.maxWarmup);
              ctx.beginPath();
              ctx.moveTo(pS.x, pS.y);
              ctx.lineTo(pE.x, pE.y);
              ctx.lineWidth = Math.max(1.2, (2 + prog * 3.0) * sc);
              ctx.strokeStyle = `rgba(244, 63, 94, ${0.34 + prog * 0.56})`;
              ctx.setLineDash([7 * sc, 6 * sc]);
              ctx.lineDashOffset = -bgTime * 42;
              ctx.stroke();
              ctx.setLineDash([]);

              // Warning arc on targeted ring
              ctx.beginPath();
              for (let s = 0; s <= 6; s++) {
                const pa = projectOrbitAngle(ang - hitHalfArc + (s / 6) * hitHalfArc * 2, r, 10, cam);
                if (!pa.visible) continue;
                if (s === 0) ctx.moveTo(pa.x, pa.y); else ctx.lineTo(pa.x, pa.y);
              }
              ctx.lineWidth = Math.max(2, (5 + prog * 4) * sc);
              ctx.strokeStyle = `rgba(244, 63, 94, ${0.3 + prog * 0.44})`;
              ctx.stroke();

              // Diamond lock marker
              if (pT.visible) {
                const ds = Math.max(3.5, (5 + prog * 3.5) * pT.scale);
                ctx.fillStyle = `rgba(253, 224, 71, ${0.5 + prog * 0.5})`;
                ctx.strokeStyle = "#f43f5e";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(pT.x, pT.y - ds);
                ctx.lineTo(pT.x + ds, pT.y);
                ctx.lineTo(pT.x, pT.y + ds);
                ctx.lineTo(pT.x - ds, pT.y);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
              }
            } else {
              // Active multi-layer plasma laser beam
              ctx.beginPath();
              ctx.moveTo(pS.x, pS.y);
              ctx.lineTo(pE.x, pE.y);
              ctx.lineWidth = Math.max(6, 18 * sc);
              ctx.strokeStyle = "rgba(244, 63, 94, 0.34)";
              ctx.stroke();
              ctx.lineWidth = Math.max(3, 9 * sc);
              ctx.strokeStyle = "#f43f5e";
              ctx.stroke();
              ctx.lineWidth = Math.max(1.2, 3.2 * sc);
              ctx.strokeStyle = "#fff1f2";
              ctx.stroke();

              if (pT.visible) {
                const flareR = Math.max(6, 16 * pT.scale);
                ctx.save();
                ctx.globalCompositeOperation = "lighter";
                ctx.drawImage(getGlowSprite("#f43f5e"), pT.x - flareR, pT.y - flareR, flareR * 2, flareR * 2);
                ctx.restore();
              }
            }
          }
          ctx.restore();
        },
      });
    }

    // 3c. Solar Flares (inner ring radial jet at z = 12)
    for (const f of solarFlares) {
      const coreEdgeR = Math.max(16, innerRadius * 0.34);
      const pS = projectOrbitAngle(f.angle, coreEdgeR, 12, cam);
      const pE = projectOrbitAngle(f.angle, innerRadius + 10, 12, cam);
      if (!pS.visible || !pE.visible) continue;
      items.push({
        depth: (pS.depth + pE.depth) * 0.5,
        draw() {
          const sc = (pS.scale + pE.scale) * 0.5;
          ctx.save();
          ctx.lineCap = "round";
          if (!f.active) {
            const prog = 1 - f.warmup / f.maxWarmup;
            ctx.beginPath(); ctx.moveTo(pS.x, pS.y); ctx.lineTo(pE.x, pE.y);
            ctx.lineWidth = Math.max(1.4, (2 + prog * 3.5) * sc);
            ctx.strokeStyle = `rgba(251, 146, 60, ${0.32 + prog * 0.55})`;
            ctx.setLineDash([6 * sc, 6 * sc]);
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            ctx.beginPath(); ctx.moveTo(pS.x, pS.y); ctx.lineTo(pE.x, pE.y);
            ctx.lineWidth = Math.max(5, 18 * sc);
            ctx.strokeStyle = "rgba(249, 115, 22, 0.34)";
            ctx.stroke();
            ctx.lineWidth = Math.max(3, 11 * sc);
            ctx.strokeStyle = "#fb923c";
            ctx.stroke();
            ctx.lineWidth = Math.max(1.2, 3.6 * sc);
            ctx.strokeStyle = "#fff7ed";
            ctx.stroke();
          }
          ctx.restore();
        },
      });
    }

    // 3d. Chroma Walls (tall radial polarity barriers spanning inner to outer rail)
    for (const w of chromaWalls) {
      const col = CHROMA_COLORS[w.colorType];
      const p1b = projectOrbitAngle(w.angle, innerRadius - 14, 0, cam);
      const p2b = projectOrbitAngle(w.angle, outerRadius + 14, 0, cam);
      const p1t = projectOrbitAngle(w.angle, innerRadius - 14, 24, cam);
      const p2t = projectOrbitAngle(w.angle, outerRadius + 14, 24, cam);
      if (!p1b.visible || !p2b.visible || !p1t.visible || !p2t.visible) continue;
      items.push({
        depth: (p1b.depth + p2b.depth) * 0.5,
        draw() {
          const alpha = w.active ? 1 : 0.4 + (1 - w.warmup / w.maxWarmup) * 0.45;
          const sc = (p1b.scale + p2b.scale) * 0.5;
          ctx.save();
          ctx.globalAlpha = alpha * 0.72;
          ctx.fillStyle = col.hex;
          ctx.beginPath();
          ctx.moveTo(p1b.x, p1b.y); ctx.lineTo(p2b.x, p2b.y);
          ctx.lineTo(p2t.x, p2t.y); ctx.lineTo(p1t.x, p1t.y);
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = col.hex;
          ctx.lineWidth = Math.max(1.5, (w.active ? 5 : 3) * sc);
          ctx.beginPath(); ctx.moveTo(p1t.x, p1t.y); ctx.lineTo(p2t.x, p2t.y); ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = Math.max(0.8, 1.8 * sc);
          ctx.beginPath(); ctx.moveTo(p1t.x, p1t.y); ctx.lineTo(p2t.x, p2t.y); ctx.stroke();
          ctx.restore();
        },
      });
    }

    // 3e. Standard Arc Hazards (TRUE 3D upright curved plasma wall barriers!)
    for (const h of hazards) {
      const r = laneRadius(h.lane);
      const startA = h.angle - h.arcSpan / 2;
      const endA = h.angle + h.arcSpan / 2;
      const pMid = projectOrbitAngle(h.angle, r, 11, cam);
      if (!pMid.visible) continue;
      const steps = Math.max(4, Math.ceil(h.arcSpan / 0.14));
      const basePts = [];
      const midPts = [];
      const topPts = [];
      let anyVis = false;
      for (let s = 0; s <= steps; s++) {
        const a = startA + (s / steps) * (endA - startA);
        const pb = projectOrbitAngle(a, r, 0, cam);
        const pm = projectOrbitAngle(a, r, 11, cam);
        const pt = projectOrbitAngle(a, r, 22, cam);
        basePts.push(pb); midPts.push(pm); topPts.push(pt);
        if (pb.visible && pt.visible) anyVis = true;
      }
      if (!anyVis) continue;
      items.push({
        depth: pMid.depth,
        draw() {
          const titanRed = renderMode === "titan" && h.phase === 1;
          const hCol = titanRed ? "#fb7185" : h.isSplitter ? "#f59e0b" : sector.hazard;
          const sc = pMid.scale;
          const alpha = h.isPhantom ? (0.45 + 0.55 * Math.sin(bgTime * 10 + h.angle)) : 1;
          ctx.save();
          ctx.globalAlpha = Math.max(0.25, alpha);

          // Vertical dark-gunmetal barrier wall
          ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
          ctx.beginPath();
          let started = false;
          for (let s = 0; s <= steps; s++) {
            if (!basePts[s].visible) continue;
            if (!started) { ctx.moveTo(basePts[s].x, basePts[s].y); started = true; }
            else ctx.lineTo(basePts[s].x, basePts[s].y);
          }
          for (let s = steps; s >= 0; s--) {
            if (!topPts[s].visible) continue;
            ctx.lineTo(topPts[s].x, topPts[s].y);
          }
          ctx.closePath();
          ctx.fill();

          // Glowing plasma mid & top strips
          ctx.lineCap = "round";
          ctx.strokeStyle = hCol;
          ctx.lineWidth = Math.max(1.5, 4.5 * sc);
          ctx.beginPath();
          started = false;
          for (let s = 0; s <= steps; s++) {
            if (!midPts[s].visible) continue;
            if (!started) { ctx.moveTo(midPts[s].x, midPts[s].y); started = true; }
            else ctx.lineTo(midPts[s].x, midPts[s].y);
          }
          ctx.stroke();

          ctx.strokeStyle = hCol;
          ctx.lineWidth = Math.max(1.8, 5.5 * sc);
          ctx.beginPath();
          started = false;
          for (let s = 0; s <= steps; s++) {
            if (!topPts[s].visible) continue;
            if (!started) { ctx.moveTo(topPts[s].x, topPts[s].y); started = true; }
            else ctx.lineTo(topPts[s].x, topPts[s].y);
          }
          ctx.stroke();

          // Crisp white specular top filament
          ctx.strokeStyle = titanRed ? "#ffe4e6" : "#ffffff";
          ctx.lineWidth = Math.max(0.8, 1.8 * sc);
          ctx.stroke();

          // Vertical steel end-posts
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = Math.max(1.2, 2.6 * sc);
          for (const endIdx of [0, steps]) {
            if (basePts[endIdx].visible && topPts[endIdx].visible) {
              ctx.beginPath();
              ctx.moveTo(basePts[endIdx].x, basePts[endIdx].y);
              ctx.lineTo(topPts[endIdx].x, topPts[endIdx].y);
              ctx.stroke();
            }
          }
          ctx.restore();
        },
      });
    }

    // 3f. Orbital Tier Hazards (bombs, rings, sweeps, etc.) — upright scaled in 3D
    for (const o of orbitalHazards) {
      const r = o.lane !== undefined ? laneRadius(o.lane) : innerRadius;
      const pO = projectOrbitAngle(o.angle || 0, r, 14, cam);
      if (!pO.visible) continue;
      items.push({
        depth: pO.depth,
        draw() {
          const sc = pO.scale;
          ctx.save();
          ctx.translate(pO.x, pO.y);
          if (o.type === "bomb") {
            const prog = 1 - Math.max(0, (o.warmup || 0) / Math.max(0.1, o.maxWarmup || 1));
            const rad = Math.max(4, (o.exploded ? 26 : 14) * sc);
            ctx.strokeStyle = o.exploded ? "#fde047" : `rgba(251, 146, 60, ${0.4 + prog * 0.55})`;
            ctx.lineWidth = Math.max(1.2, 2.2 * sc);
            ctx.beginPath(); ctx.arc(0, 0, rad * (o.exploded ? 1.4 : 1.0), 0, TWO_PI); ctx.stroke();
            ctx.fillStyle = o.exploded ? "#fb923c" : "#0f172a";
            ctx.beginPath(); ctx.arc(0, 0, rad * 0.68, 0, TWO_PI); ctx.fill();
            ctx.fillStyle = prog > 0.65 ? "#f43f5e" : "#fb923c";
            ctx.beginPath(); ctx.arc(0, 0, rad * 0.3, 0, TWO_PI); ctx.fill();
          } else {
            const rad = Math.max(4, 12 * sc);
            ctx.fillStyle = "#f43f5e";
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = Math.max(1, 1.8 * sc);
            ctx.beginPath(); ctx.arc(0, 0, rad, 0, TWO_PI); ctx.fill(); ctx.stroke();
          }
          ctx.restore();
        },
      });
    }

    // 3g. Proximity Mines (armored octagonal mine scaled upright)
    for (const m of mines) {
      const pM = projectOrbitAngle(m.angle, laneRadius(m.lane), 12, cam);
      if (!pM.visible) continue;
      items.push({
        depth: pM.depth,
        draw() {
          const mr = Math.max(4, playerSize * (0.78 + Math.sin(m.pulse) * 0.08) * pM.scale);
          ctx.save();
          ctx.translate(pM.x, pM.y);
          if (m.armTimer > 0) ctx.globalAlpha = 0.55;
          ctx.rotate(bgTime * 1.4 + m.angle);
          ctx.fillStyle = "#0f172a";
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = Math.max(1, 2 * pM.scale);
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const sa = (s * TWO_PI) / 8 + Math.PI / 8;
            if (s === 0) ctx.moveTo(Math.cos(sa) * mr, Math.sin(sa) * mr);
            else ctx.lineTo(Math.cos(sa) * mr, Math.sin(sa) * mr);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = Math.sin(m.pulse * 2.4) > 0 ? "#ffe4e6" : (m.armTimer > 0 ? "#fde047" : "#f43f5e");
          ctx.beginPath(); ctx.arc(0, 0, mr * 0.36, 0, TWO_PI); ctx.fill();
          ctx.restore();
        },
      });
    }

    // 3h. Hunter Drones
    for (const d of drones) {
      const cfg = DRONE_CLASSES[d.type] || DRONE_CLASSES.scout;
      const pD = projectOrbitAngle(d.angle, laneRadius(d.lane), 14, cam);
      if (!pD.visible) continue;
      items.push({
        depth: pD.depth,
        draw() {
          const s = Math.max(5, playerSize * (d.type === "ace" ? 1.45 : 1.15) * pD.scale);
          ctx.save();
          ctx.translate(pD.x, pD.y);
          const auraR = s * 2.0;
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.42;
          ctx.drawImage(getGlowSprite(d.isBounty ? "#fde047" : cfg.color), -auraR, -auraR, auraR * 2, auraR * 2);
          ctx.restore();
          ctx.fillStyle = "#0c1628";
          ctx.strokeStyle = d.isBounty ? "#fde047" : cfg.color;
          ctx.lineWidth = Math.max(1.2, 2.2 * pD.scale);
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * TWO_PI + bgTime * 1.4;
            if (k === 0) ctx.moveTo(Math.cos(a) * s, Math.sin(a) * s);
            else ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(0, 0, s * 0.28, 0, TWO_PI); ctx.fill();
          ctx.restore();
        },
      });
    }

    // 3i. Warp Gates
    for (const g of warpGates) {
      const pG = projectOrbitAngle(g.angle, laneRadius(g.lane), 12, cam);
      if (!pG.visible) continue;
      items.push({
        depth: pG.depth,
        draw() {
          const gr = Math.max(5, playerSize * (1.2 + Math.sin(g.pulse) * 0.16) * pG.scale);
          ctx.save();
          ctx.strokeStyle = "#22d3ee";
          ctx.lineWidth = Math.max(1.4, 3 * pG.scale);
          ctx.beginPath(); ctx.arc(pG.x, pG.y, gr, 0, TWO_PI); ctx.stroke();
          ctx.strokeStyle = "#e879f9";
          ctx.lineWidth = Math.max(1, 2 * pG.scale);
          ctx.beginPath(); ctx.arc(pG.x, pG.y, gr * 0.55, g.pulse, g.pulse + Math.PI * 1.3); ctx.stroke();
          ctx.restore();
        },
      });
    }

    // 3j. Boss Orbs
    for (const b of bossOrbs) {
      const pB = projectOrbitAngle(b.angle, laneRadius(b.lane), 14, cam);
      if (!pB.visible) continue;
      items.push({
        depth: pB.depth,
        draw() {
          const br = Math.max(5, playerSize * (1.25 + Math.sin(b.pulse) * 0.2) * pB.scale);
          ctx.save();
          ctx.globalAlpha = 0.52;
          ctx.drawImage(getGlowSprite("#f43f5e"), pB.x - br * 2.1, pB.y - br * 2.1, br * 4.2, br * 4.2);
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#f43f5e";
          ctx.beginPath(); ctx.arc(pB.x, pB.y, br, 0, TWO_PI); ctx.fill();
          ctx.fillStyle = "#fef08a";
          ctx.beginPath(); ctx.arc(pB.x, pB.y, br * 0.45, 0, TWO_PI); ctx.fill();
          ctx.restore();
        },
      });
    }

    // 3k. Energy Orbs & 5x Super Orbs
    for (const o of orbs) {
      const bob = 14 + Math.sin(bgTime * 5 + o.angle) * 3.5;
      const pO = projectOrbitAngle(o.angle, o.radius, bob, cam);
      const pGnd = projectOrbitAngle(o.angle, o.radius, 0.5, cam);
      if (!pO.visible) continue;
      items.push({
        depth: pO.depth,
        draw() {
          const sc = pO.scale;
          ctx.save();
          if (pGnd.visible) {
            ctx.strokeStyle = o.isSuper ? "rgba(253, 224, 71, 0.5)" : "rgba(251, 191, 36, 0.35)";
            ctx.lineWidth = Math.max(0.8, 1.4 * sc);
            ctx.beginPath();
            ctx.ellipse(pGnd.x, pGnd.y, Math.max(3, playerSize * 0.9 * sc), Math.max(1.5, playerSize * 0.42 * sc), 0, 0, TWO_PI);
            ctx.stroke();
          }
          if (o.isSuper) {
            const sr = Math.max(6, playerSize * (1.32 + Math.sin(o.pulse * 1.2) * 0.16) * sc);
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = 0.72;
            ctx.drawImage(getGlowSprite("#fde047"), pO.x - sr * 2.2, pO.y - sr * 2.2, sr * 4.4, sr * 4.4);
            ctx.restore();
            ctx.translate(pO.x, pO.y);
            ctx.rotate(bgTime * 2.2);
            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
              const a = (k * Math.PI) / 4;
              const rad = k % 2 === 0 ? sr * 1.05 : sr * 0.48;
              if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
              else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
            }
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath(); ctx.arc(0, 0, sr * 0.38, 0, TWO_PI); ctx.fill();
          } else {
            const gr = Math.max(3.5, playerSize * (0.95 + Math.sin(o.pulse) * 0.18) * sc);
            const oCol = o.chainId ? "#fde047" : "#fbbf24";
            ctx.globalAlpha = 0.55;
            ctx.drawImage(getGlowSprite(oCol), pO.x - gr * 1.6, pO.y - gr * 1.6, gr * 3.2, gr * 3.2);
            ctx.globalAlpha = 1;
            ctx.fillStyle = oCol;
            ctx.beginPath(); ctx.arc(pO.x, pO.y, gr * 0.72, 0, TWO_PI); ctx.fill();
            ctx.fillStyle = "#fef9c3";
            ctx.beginPath(); ctx.arc(pO.x, pO.y, gr * 0.34, 0, TWO_PI); ctx.fill();
          }
          ctx.restore();
        },
      });
    }

    // 3l. Power-Ups
    for (const p of powerups) {
      const meta = POWERUP_META[p.type];
      const pU = projectOrbitAngle(p.angle, laneRadius(p.lane), 14 + Math.sin(bgTime * 4 + p.angle) * 3, cam);
      if (!pU.visible) continue;
      items.push({
        depth: pU.depth,
        draw() {
          const pr = Math.max(6, playerSize * (1.15 + Math.sin(p.pulse) * 0.14) * pU.scale);
          ctx.save();
          ctx.globalAlpha = 0.45;
          ctx.drawImage(getGlowSprite(meta.color), pU.x - pr * 1.9, pU.y - pr * 1.9, pr * 3.8, pr * 3.8);
          ctx.globalAlpha = 1;
          ctx.fillStyle = "rgba(8, 15, 30, 0.92)";
          ctx.strokeStyle = meta.color;
          ctx.lineWidth = Math.max(1.2, 2.5 * pU.scale);
          ctx.beginPath(); ctx.arc(pU.x, pU.y, pr, 0, TWO_PI); ctx.fill(); ctx.stroke();
          ctx.fillStyle = meta.color;
          ctx.font = `900 ${Math.max(8, Math.round(pr * 1.05))}px system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(meta.symbol, pU.x, pU.y + 0.5);
          ctx.restore();
        },
      });
    }

    // 3m. Player Ship (3D hovering with trail, contact shadow, shield, magnet, Dual-Core twin)
    if (state !== "GAME_OVER" && state !== "VICTORY_ANIM" && !(state === "MENU" && introAnim.active)) {
      const skinColor = getSkinColor(sector);
      const activeOrbCol = renderMode === "chroma" ? CHROMA_COLORS[player.lane].hex : skinColor;
      const drawCore = renderMode === "chroma" ? CHROMA_COLORS[player.lane].core : sector.playerCore;
      const pShip = projectOrbitAngle(player.angle, player.radius, 14, cam);
      const pAhead = projectOrbitAngle(player.angle + player.direction * 0.08, player.radius, 14, cam);
      const pShadow = projectOrbitAngle(player.angle, player.radius, 0.5, cam);

      // 3D Plasma Trail Ribbon
      if (player.trail && player.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < player.trail.length; i++) {
          const prev = projectOrbit3D(player.trail[i - 1].x - cx, -(player.trail[i - 1].y - cy), 10, cam);
          const curr = projectOrbit3D(player.trail[i].x - cx, -(player.trail[i].y - cy), 10, cam);
          if (!prev.visible || !curr.visible) continue;
          const ratio = i / player.trail.length;
          ctx.globalAlpha = ratio * ratio * 0.62;
          ctx.strokeStyle = equippedSkin === "prism" || overdriveTimer > 0
            ? `hsl(${player.trail[i].hue}, 94%, 66%)`
            : activeOrbCol;
          ctx.lineWidth = Math.max(1.2, playerSize * 1.45 * ratio * curr.scale);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (pShip.visible) {
        items.push({
          depth: pShip.depth,
          draw() {
            const sc = pShip.scale;
            if (pShadow.visible) {
              ctx.save();
              ctx.fillStyle = "rgba(0, 0, 0, 0.58)";
              ctx.beginPath();
              ctx.ellipse(pShadow.x, pShadow.y, playerSize * 1.25 * pShadow.scale, playerSize * 0.62 * pShadow.scale, 0, 0, TWO_PI);
              ctx.fill();
              ctx.strokeStyle = `rgba(${sector.accentRgb}, 0.42)`;
              ctx.lineWidth = Math.max(0.8, 1.4 * pShadow.scale);
              ctx.beginPath();
              ctx.ellipse(pShadow.x, pShadow.y, playerSize * 1.48 * pShadow.scale, playerSize * 0.72 * pShadow.scale, 0, 0, TWO_PI);
              ctx.stroke();
              ctx.restore();
            }

            if (magnetTimer > 0) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(pShip.x, pShip.y, playerSize * (hasShield ? 1.95 : 1.75) * sc, 0, TWO_PI);
              ctx.strokeStyle = "rgba(74, 222, 128, 0.34)";
              ctx.lineWidth = 1.4;
              ctx.setLineDash([4, 5]);
              ctx.stroke();
              ctx.restore();
            }

            if (hasShield) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(pShip.x, pShip.y, playerSize * 1.52 * sc, 0, TWO_PI);
              ctx.strokeStyle = "rgba(45, 212, 191, 0.78)";
              ctx.lineWidth = Math.max(1.2, 2.0 * sc);
              ctx.stroke();
              ctx.restore();
            }

            const blinkHide = invulnTimer > 0 && Math.floor(invulnTimer * 18) % 2 === 0;
            if (!blinkHide) {
              const aheadAng = pAhead.visible
                ? Math.atan2(pAhead.y - pShip.y, pAhead.x - pShip.x)
                : -Math.PI / 2;
              if (isDriftMode) {
                const flareAmt = Math.min(1, audioBass * 0.65 + (dashPhaseTimer > 0 ? 0.5 : 0) + (driftMorph > 0.02 && driftMorph < 0.98 ? 0.85 : 0));
                drawSingularityBeetle(pShip.x, pShip.y, aheadAng + Math.PI / 2, sc * 1.12, 0, flareAmt);
              } else {
                drawPlayerShape(
                  pShip.x,
                  pShip.y,
                  activeOrbCol,
                  drawCore,
                  1,
                  aheadAng - (player.direction > 0 ? Math.PI / 2 : -Math.PI / 2),
                  sc * 1.08
                );
              }
              if (renderMode === "chroma") {
                ctx.save();
                ctx.font = `900 ${Math.max(9, Math.round(11 * sc))}px system-ui, sans-serif`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillStyle = "#070b14";
                ctx.fillText(CHROMA_COLORS[player.lane].symbol, pShip.x, pShip.y + 0.5);
                ctx.restore();
              }
            }
          },
        });
      }

      // Dual-Core twin ship + tether
      if (renderMode === "dual") {
        const twinAngle = normalizeAngle(player.angle + Math.PI);
        const pTwin = projectOrbitAngle(twinAngle, player.twinRadius, 14, cam);
        const pTwinAhead = projectOrbitAngle(twinAngle + player.direction * 0.08, player.twinRadius, 14, cam);
        if (pShip.visible && pTwin.visible) {
          ctx.save();
          ctx.strokeStyle = `rgba(${sector.accentRgb}, 0.36)`;
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(pShip.x, pShip.y);
          ctx.lineTo(pTwin.x, pTwin.y);
          ctx.stroke();
          ctx.restore();
        }
        if (pTwin.visible) {
          items.push({
            depth: pTwin.depth,
            draw() {
              const tAheadAng = pTwinAhead.visible
                ? Math.atan2(pTwinAhead.y - pTwin.y, pTwinAhead.x - pTwin.x)
                : Math.PI / 2;
              drawPlayerShape(
                pTwin.x,
                pTwin.y,
                activeOrbCol,
                drawCore,
                1,
                tAheadAng - (player.direction > 0 ? Math.PI / 2 : -Math.PI / 2),
                pTwin.scale * 1.04
              );
            },
          });
        }
      }
    }

    // Painter's algorithm sort: farthest first
    items.sort((a, b) => b.depth - a.depth);
    for (let i = 0; i < items.length; i++) {
      items[i].draw();
    }
  }

  function render() {
    const sector = SECTORS[currentSectorIndex];
    ctx.clearRect(0, 0, width, height);

    ctx.save();
    if (!reducedMotion && cameraZoom > 1.001) {
      ctx.translate(cx, cy);
      ctx.scale(cameraZoom, cameraZoom);
      ctx.translate(-cx, -cy);
    }
    if (!reducedMotion && shakeTime > 0) {
      const mag = shakeIntensity * (shakeTime / 0.35);
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    const maxStarR = Math.hypot(cx, cy);
    drawDynamicBackground(getBiomeIndex(), sector, maxStarR);

    // Never stack multiple full-screen power-up tints: show at most ONE subtle edge tint
    if (state === "PLAYING" && (overdriveTimer > 0 || slowmoTimer > 0)) {
      const tint = ctx.createRadialGradient(cx, cy, outerRadius * 0.95, cx, cy, maxStarR);
      if (overdriveTimer > 0) {
        tint.addColorStop(0, "rgba(253, 224, 71, 0)");
        tint.addColorStop(1, "rgba(251, 191, 36, 0.09)");
      } else {
        tint.addColorStop(0, "rgba(167, 139, 250, 0)");
        tint.addColorStop(1, "rgba(139, 92, 246, 0.10)");
      }
      ctx.fillStyle = tint;
      ctx.fillRect(0, 0, width, height);
    }

    // --- HYPER RAIL / SINGULARITY DRIFT Dedicated 2-Line Straight-Track & Curve-to-Line Morph Renderer ---
    const isDriftMode = getActivePlayMode() === "drift";
    const isDriftMorphing = isDriftMode && state !== "MENU" && driftMorph > 0.001 && driftMorph < 0.999;
    const isRailScene = isRailSubActive() && state !== "MENU";
    const drawSingularityCoreBody = (cr, shifting, shiftPulse, gyroSpeed) => {
        // Ambient glow sprite behind engine (zero shadowBlur)
        const cg = getGlowSprite(shifting ? "251, 146, 60" : "56, 189, 248");
        ctx.globalAlpha = 0.34 + audioBass * 0.2 + shiftPulse * 0.22;
        ctx.drawImage(cg, -cr * 2.5, -cr * 2.5, cr * 5.0, cr * 5.0);
        ctx.globalAlpha = 1;

        // Pre-shift CRT warning ring around the engine
        if (shifting) {
          const prog = 1 - Math.max(0, railShiftWarnTimer / 1.05);
          ctx.save();
          ctx.rotate(bgTime * 4.5);
          ctx.strokeStyle = shiftPulse > 0.45 ? "#fde047" : "#fb923c";
          ctx.lineWidth = 2.4;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.arc(0, 0, cr * (1.42 + (1 - prog) * 0.22), 0, TWO_PI);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // 8 radial armored heat-sink fins
        ctx.save();
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 1.3;
        for (let f = 0; f < 8; f++) {
          ctx.save();
          ctx.rotate((f * TWO_PI) / 8 + Math.PI / 8);
          ctx.beginPath();
          ctx.moveTo(cr * 0.82, -4.5);
          ctx.lineTo(cr * 1.26, -2.6);
          ctx.lineTo(cr * 1.26, 2.6);
          ctx.lineTo(cr * 0.82, 4.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();

        // Outer octagonal armored turbine housing
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = shifting ? "#fbbf24" : "#64748b";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let s = 0; s < 8; s++) {
          const sa = (s * TWO_PI) / 8 + Math.PI / 8;
          const px = Math.cos(sa) * (cr * 1.04);
          const py = Math.sin(sa) * (cr * 1.04);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Corner housing rivets
        ctx.fillStyle = "#cbd5e1";
        for (let s = 0; s < 8; s++) {
          const sa = (s * TWO_PI) / 8 + Math.PI / 8;
          ctx.beginPath();
          ctx.arc(Math.cos(sa) * (cr * 0.92), Math.sin(sa) * (cr * 0.92), 1.4, 0, TWO_PI);
          ctx.fill();
        }

        // Counter-rotating outer segmented armored gyro ring
        ctx.save();
        ctx.rotate(bgTime * 0.85 * gyroSpeed);
        ctx.strokeStyle = shifting ? "#fde047" : "#94a3b8";
        ctx.lineWidth = 3.2;
        for (let g = 0; g < 4; g++) {
          const a0 = g * Math.PI * 0.5 + 0.16;
          ctx.beginPath();
          ctx.arc(0, 0, cr * 0.8, a0, a0 + Math.PI * 0.5 - 0.32);
          ctx.stroke();
        }
        ctx.strokeStyle = shifting ? "#fb923c" : "#22d3ee";
        ctx.lineWidth = 1.4;
        for (let g = 0; g < 4; g++) {
          const a0 = g * Math.PI * 0.5 + 0.24;
          ctx.beginPath();
          ctx.arc(0, 0, cr * 0.72, a0, a0 + Math.PI * 0.5 - 0.48);
          ctx.stroke();
        }
        ctx.restore();

        // 6 rhythmic internal energy pistons pumping radially inward
        ctx.save();
        for (let p = 0; p < 6; p++) {
          const pa = (p * TWO_PI) / 6 + bgTime * 0.28 * gyroSpeed;
          const pump = 0.5 + 0.5 * Math.sin(bgTime * 5.2 * gyroSpeed + p * 1.05);
          const pr = cr * (0.62 + pump * 0.22);
          ctx.save();
          ctx.rotate(pa);
          ctx.fillStyle = "#334155";
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 1;
          ctx.fillRect(pr - 3.5, -2.5, 7, 5);
          ctx.strokeRect(pr - 3.5, -2.5, 7, 5);
          ctx.fillStyle = shifting ? "#fde047" : "#22d3ee";
          ctx.fillRect(pr - 1.2, -1.2, 2.4, 2.4);
          ctx.restore();
        }
        ctx.restore();

        // Counter-rotating inner dashed CRT calibration reticle + sweeping radar wedge + 12 ticks
        ctx.save();
        ctx.rotate(-bgTime * 1.15 * gyroSpeed);
        ctx.fillStyle = shifting ? "rgba(253, 224, 71, 0.14)" : "rgba(56, 189, 248, 0.14)";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, cr * 0.57, 0, 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = shifting ? "rgba(253, 224, 71, 0.78)" : "rgba(56, 189, 248, 0.68)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, cr * 0.58, 0, TWO_PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.1;
        for (let t = 0; t < 12; t++) {
          const ta = (t * TWO_PI) / 12;
          const rIn = t % 3 === 0 ? cr * 0.46 : cr * 0.52;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ta) * rIn, Math.sin(ta) * rIn);
          ctx.lineTo(Math.cos(ta) * (cr * 0.6), Math.sin(ta) * (cr * 0.6));
          ctx.stroke();
        }
        ctx.restore();

        // 3 flickering internal plasma micro-arcs between inner gyro ring and eye
        ctx.save();
        ctx.strokeStyle = shifting ? "#fde047" : "#67e8f9";
        ctx.lineWidth = 1.3;
        for (let a = 0; a < 3; a++) {
          const baseA = a * (TWO_PI / 3) + bgTime * 2.1 * gyroSpeed;
          const midA = baseA + Math.sin(bgTime * 34 + a * 2.7) * 0.24;
          ctx.globalAlpha = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(bgTime * 28 + a * 1.9));
          ctx.beginPath();
          ctx.moveTo(Math.cos(baseA) * (cr * 0.34), Math.sin(baseA) * (cr * 0.34));
          ctx.lineTo(Math.cos(midA) * (cr * 0.47), Math.sin(midA) * (cr * 0.47));
          ctx.lineTo(Math.cos(baseA + 0.08) * (cr * 0.58), Math.sin(baseA + 0.08) * (cr * 0.58));
          ctx.stroke();
        }
        ctx.restore();

        // 6 animated mechanical iris shutter blades opening/closing with audio & shift state
        const irisOpen = Math.min(1, 0.25 + audioBass * 0.45 + beatPulse * 0.22 + shiftPulse * 0.35);
        ctx.save();
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 1.0;
        for (let b = 0; b < 6; b++) {
          ctx.save();
          ctx.rotate((b * TWO_PI) / 6 + bgTime * 0.45);
          ctx.beginPath();
          ctx.moveTo(cr * (0.28 + irisOpen * 0.14), -4.5);
          ctx.lineTo(cr * 0.46, -2.5);
          ctx.lineTo(cr * 0.46, 5.5);
          ctx.lineTo(cr * (0.28 + irisOpen * 0.14), 3.0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();

        // Audio-reactive singularity eye (dark aperture -> plasma iris -> specular pinpoint)
        const pulseScale = 1 + audioBass * 0.16 + beatPulse * 0.1 + shiftPulse * 0.08;
        ctx.fillStyle = "#020617";
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, cr * 0.42, 0, TWO_PI);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = shifting ? "#fb923c" : "#0ea5e9";
        ctx.beginPath();
        ctx.arc(0, 0, cr * 0.31 * pulseScale, 0, TWO_PI);
        ctx.fill();

        ctx.fillStyle = shifting ? "#fde047" : "#67e8f9";
        ctx.beginPath();
        ctx.arc(0, 0, cr * 0.2 * pulseScale, 0, TWO_PI);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, cr * 0.085, 0, TWO_PI);
        ctx.fill();
      };

    if (isDriftMorphing) {
      // --- TRUE CONTINUOUS 44-VERTEX CURVE-TO-LINE GEOMETRIC MORPH (zero snap!) ---
      const u = driftMorph * driftMorph * (3 - 2 * driftMorph);
      const savedRailAngle = railAngle;
      railAngle = -Math.PI / 2;
      const m = getRailMetrics();
      const minVisX = Math.max(-m.edgeExtent, m.playerX - 180);
      const endX = m.coreX - m.coreR * 0.72;
      const oc = getOrbitCamParams();
      const N = 44;
      const pts0 = new Array(N + 1);
      const pts1 = new Array(N + 1);
      for (let i = 0; i <= N; i++) {
        const s = i / N;
        const ang = player.angle + player.direction * (-0.32 + s * (TWO_PI - 0.12));
        const rx = minVisX + s * (endX - minVisX);
        const o0 = orbitWorldToScreen(cx + Math.cos(ang) * innerRadius, cy + Math.sin(ang) * innerRadius);
        const o1 = orbitWorldToScreen(cx + Math.cos(ang) * outerRadius, cy + Math.sin(ang) * outerRadius);
        const r0 = projectRailPoint(rx, -m.laneOffset, 0, 1, m);
        const r1 = projectRailPoint(rx, m.laneOffset, 0, 1, m);
        pts0[i] = { x: o0.x + (r0.x - o0.x) * u, y: o0.y + (r0.y - o0.y) * u };
        pts1[i] = { x: o1.x + (r1.x - o1.x) * u, y: o1.y + (r1.y - o1.y) * u };
      }

      // 1. Obsidian Chrome Maglev Deck quad strip bridging both morphing rails
      ctx.save();
      ctx.fillStyle = "rgba(8, 14, 28, 0.56)";
      ctx.beginPath();
      ctx.moveTo(pts0[0].x, pts0[0].y);
      for (let i = 1; i <= N; i++) ctx.lineTo(pts0[i].x, pts0[i].y);
      for (let i = N; i >= 0; i--) ctx.lineTo(pts1[i].x, pts1[i].y);
      ctx.closePath();
      ctx.fill();

      // 2. 16 Bass-Reactive Embedded Floor Chevron Light-Bars curving into straight deck
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.28 + audioBass * 0.34 + beatPulse * 0.16})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let c = 0; c < 16; c++) {
        const sPos = ((c / 16 - bgTime * 0.28) % 1 + 1) % 1;
        const idx = Math.min(N - 1, Math.floor(sPos * N));
        const idxTip = Math.min(N, idx + 1);
        const a0 = pts0[idx];
        const a1 = pts1[idx];
        const mid = {
          x: (pts0[idxTip].x + pts1[idxTip].x) * 0.5,
          y: (pts0[idxTip].y + pts1[idxTip].y) * 0.5,
        };
        ctx.moveTo(a0.x, a0.y);
        ctx.lineTo(mid.x, mid.y);
        ctx.lineTo(a1.x, a1.y);
      }
      ctx.stroke();

      // 3. Inner & Outer Glowing Morphing Rails (gunmetal bed -> chrome rim -> plasma -> specular core)
      for (let l = 0; l < 2; l++) {
        const arr = l === 0 ? pts0 : pts1;
        const isActive = player.lane === l;
        ctx.beginPath();
        ctx.moveTo(arr[0].x, arr[0].y);
        for (let i = 1; i <= N; i++) ctx.lineTo(arr[i].x, arr[i].y);
        ctx.lineWidth = isActive ? 12 : 8;
        ctx.strokeStyle = "#0b1120";
        ctx.stroke();
        ctx.lineWidth = isActive ? 6.5 : 4.2;
        ctx.strokeStyle = "rgba(226, 232, 240, 0.38)";
        ctx.stroke();
        ctx.lineWidth = isActive ? 4.4 : 2.6;
        ctx.strokeStyle = isActive ? (l === 0 ? "#22d3ee" : "#fbbf24") : "rgba(186, 230, 253, 0.45)";
        ctx.stroke();
        if (isActive) {
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = "#ffffff";
          ctx.stroke();
        }
      }

      // 4. Morphing Singularity Engine Core gliding smoothly from orbit tower to horizon
      const orbitCoreX = cx + oc.shiftX;
      const orbitCoreY = cy + oc.shiftY;
      const railCoreP = projectRailPoint(m.coreX, 0, 0, 1, m);
      const railCoreX = railCoreP.x;
      const railCoreY = railCoreP.y - 20;
      const morphCoreX = orbitCoreX + (railCoreX - orbitCoreX) * u;
      const morphCoreY = orbitCoreY + (railCoreY - orbitCoreY) * u;
      const orbitCoreR = Math.max(24, innerRadius * 0.36);
      const railCoreR = m.coreR * Math.max(0.72, railCoreP.scale * 1.28);
      const morphCoreR = orbitCoreR + (railCoreR - orbitCoreR) * u;
      ctx.save();
      ctx.translate(morphCoreX, morphCoreY);
      drawSingularityCoreBody(morphCoreR, true, 0.5 + 0.5 * Math.sin(bgTime * 18), 3.6);
      ctx.restore();

      // 5. Morphing Singularity Beetle gliding & pivoting smoothly from track tangent to straight up!
      const oPx = cx + Math.cos(player.angle) * player.radius;
      const oPy = cy + Math.sin(player.angle) * player.radius;
      const oFloor = orbitWorldToScreen(oPx, oPy);
      const rFloor = projectRailPoint(m.playerX, railPlayerY, 0, 1, m);
      const bFloorX = oFloor.x + (rFloor.x - oFloor.x) * u;
      const bFloorY = oFloor.y + (rFloor.y - oFloor.y) * u;
      const bStartHeading = player.direction > 0 ? -Math.PI / 2 : Math.PI / 2;
      const bHeading = bStartHeading * (1 - u);
      ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
      ctx.beginPath();
      ctx.ellipse(bFloorX, bFloorY, playerSize * 1.35, playerSize * 0.5, 0, 0, TWO_PI);
      ctx.fill();
      drawSingularityBeetle(bFloorX, bFloorY - 18, bHeading, 1.12, 0, 0.85);
      ctx.restore();

      railAngle = savedRailAngle;
      for (const w of ringWaves) {
        const alpha = Math.max(0, w.life / w.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha * 0.7;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, TWO_PI);
        ctx.lineWidth = w.lineWidth;
        ctx.strokeStyle = w.color;
        ctx.stroke();
        ctx.restore();
      }
    } else if (isRailScene) {
      const m = getRailMetrics();
      const startX = -m.edgeExtent;
      const endX = m.coreX - m.coreR * 0.72;

      if (railCam3D > 0.002) {
        // --- 2.5D Elevated 3rd-Person Chase Perspective Renderer ---
        const e = railCam3D * railCam3D * (3 - 2 * railCam3D);
        const minVisX = Math.max(startX, m.playerX - 180);
        const shifting = railShiftWarnTimer > 0;
        const shiftPulse = shifting ? 0.5 + 0.5 * Math.sin(bgTime * 22) : 0;
        const gyroSpeed = shifting ? 4.2 : 1.0;

        ctx.save();
        // --- FULL 3D SUSPENDED MAGLEV VIADUCT (zero shadowBlur, 60fps) ---
        const curbOff = m.laneOffset + 26;
        const deckNearL = projectRailPoint(minVisX, -curbOff, 0, railCam3D, m);
        const deckNearR = projectRailPoint(minVisX, curbOff, 0, railCam3D, m);
        const deckFarR = projectRailPoint(endX, curbOff, 0, railCam3D, m);
        const deckFarL = projectRailPoint(endX, -curbOff, 0, railCam3D, m);

        // 1. Under-Viaduct Structural Support Pylons plunging into the dark void
        ctx.fillStyle = "rgba(8, 13, 26, 0.72)";
        ctx.strokeStyle = "rgba(71, 85, 105, 0.42)";
        ctx.lineWidth = 1.2;
        for (let px = endX - 60 - (railScrollOffset * 2) % 120; px > minVisX; px -= 120) {
          for (const side of [-1, 1]) {
            const topP = projectRailPoint(px, side * (curbOff - 6), 0, railCam3D, m);
            const botP = projectRailPoint(px, side * (curbOff + 8), -34 * e, railCam3D, m);
            const pw = Math.max(2, 5.5 * topP.scale);
            ctx.beginPath();
            ctx.moveTo(topP.x - pw, topP.y);
            ctx.lineTo(topP.x + pw, topP.y);
            ctx.lineTo(botP.x + pw * 0.7, botP.y);
            ctx.lineTo(botP.x - pw * 0.7, botP.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }

        // 2. 3D Highway Underside Slab Thickness
        const slabNearL = projectRailPoint(minVisX, -curbOff, -9 * e, railCam3D, m);
        const slabNearR = projectRailPoint(minVisX, curbOff, -9 * e, railCam3D, m);
        const slabFarR = projectRailPoint(endX, curbOff, -9 * e, railCam3D, m);
        const slabFarL = projectRailPoint(endX, -curbOff, -9 * e, railCam3D, m);
        ctx.fillStyle = "#030712";
        ctx.beginPath();
        ctx.moveTo(slabNearL.x, slabNearL.y);
        ctx.lineTo(slabNearR.x, slabNearR.y);
        ctx.lineTo(slabFarR.x, slabFarR.y);
        ctx.lineTo(slabFarL.x, slabFarL.y);
        ctx.closePath();
        ctx.fill();

        // 3. Polished Obsidian-Chrome Roadbed Deck with Core Specular Reflection
        const deckGrad = ctx.createLinearGradient(0, deckFarL.y, 0, deckNearL.y);
        deckGrad.addColorStop(0, "rgba(14, 24, 48, 0.88)");
        deckGrad.addColorStop(0.55, "rgba(8, 15, 32, 0.84)");
        deckGrad.addColorStop(1, "rgba(4, 8, 20, 0.92)");
        ctx.fillStyle = deckGrad;
        ctx.beginPath();
        ctx.moveTo(deckNearL.x, deckNearL.y);
        ctx.lineTo(deckNearR.x, deckNearR.y);
        ctx.lineTo(deckFarR.x, deckFarR.y);
        ctx.lineTo(deckFarL.x, deckFarL.y);
        ctx.closePath();
        ctx.fill();

        // Center shimmering core reflection streak along obsidian deck
        const refNearL = projectRailPoint(minVisX, -14, 0, railCam3D, m);
        const refNearR = projectRailPoint(minVisX, 14, 0, railCam3D, m);
        const refFarR = projectRailPoint(endX, 10, 0, railCam3D, m);
        const refFarL = projectRailPoint(endX, -10, 0, railCam3D, m);
        const refGrad = ctx.createLinearGradient(0, refFarL.y, 0, refNearL.y);
        refGrad.addColorStop(0, `rgba(56, 189, 248, ${0.26 + audioBass * 0.16})`);
        refGrad.addColorStop(0.5, `rgba(148, 163, 184, ${0.09 + audioBass * 0.06})`);
        refGrad.addColorStop(1, "rgba(14, 165, 233, 0.02)");
        ctx.fillStyle = refGrad;
        ctx.beginPath();
        ctx.moveTo(refNearL.x, refNearL.y);
        ctx.lineTo(refNearR.x, refNearR.y);
        ctx.lineTo(refFarR.x, refFarR.y);
        ctx.lineTo(refFarL.x, refFarL.y);
        ctx.closePath();
        ctx.fill();

        // 4. Embedded Bass-Reactive Glowing Floor Chevrons rushing toward camera
        const chevAlpha = Math.min(0.75, 0.24 + audioBass * 0.36 + beatPulse * 0.18);
        ctx.strokeStyle = `rgba(56, 189, 248, ${chevAlpha})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let tx = endX - railScrollOffset; tx > minVisX; tx -= 48) {
          const pL = projectRailPoint(tx, -m.laneOffset + 10, 0, railCam3D, m);
          const pR = projectRailPoint(tx, m.laneOffset - 10, 0, railCam3D, m);
          const pTip = projectRailPoint(tx - 16, 0, 0, railCam3D, m);
          ctx.moveTo(pL.x, pL.y);
          ctx.lineTo(pTip.x, pTip.y);
          ctx.lineTo(pR.x, pR.y);
        }
        ctx.stroke();

        // 5. 3D Extruded Outer Side-Wall Curbs + Rushing LED Edge Marker Lights
        for (const side of [-1, 1]) {
          const cBase0 = projectRailPoint(minVisX, side * curbOff, 0, railCam3D, m);
          const cBase1 = projectRailPoint(endX, side * curbOff, 0, railCam3D, m);
          const cTop0 = projectRailPoint(minVisX, side * (curbOff + 4), 13 * e, railCam3D, m);
          const cTop1 = projectRailPoint(endX, side * (curbOff + 4), 13 * e, railCam3D, m);
          // Outer armored steel wall face
          ctx.fillStyle = "#0f172a";
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cBase0.x, cBase0.y);
          ctx.lineTo(cBase1.x, cBase1.y);
          ctx.lineTo(cTop1.x, cTop1.y);
          ctx.lineTo(cTop0.x, cTop0.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Brushed liquid-chrome top bevel strip
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(cTop0.x, cTop0.y);
          ctx.lineTo(cTop1.x, cTop1.y);
          ctx.stroke();
          // Rushing cyan/amber LED edge marker lights along curb
          ctx.fillStyle = side < 0 ? "#22d3ee" : "#fbbf24";
          for (let lx = endX - railScrollOffset; lx > minVisX; lx -= 48) {
            const ledP = projectRailPoint(lx, side * (curbOff + 1), 8 * e, railCam3D, m);
            const rLed = Math.max(1.2, 2.4 * ledP.scale);
            ctx.beginPath();
            ctx.arc(ledP.x, ledP.y, rLed, 0, TWO_PI);
            ctx.fill();
          }
        }

        // 6. FILLED TAPERED CHROME-TROUGH RAILS (real 3D width quads, NOT thin strokes!)
        const drawTaperedQuad = (ly, halfW, fill, stroke = null, lw = 1) => {
          const a0 = projectRailPoint(minVisX, ly - halfW, 0.5 * e, railCam3D, m);
          const a1 = projectRailPoint(minVisX, ly + halfW, 0.5 * e, railCam3D, m);
          const b1 = projectRailPoint(endX, ly + halfW, 0.5 * e, railCam3D, m);
          const b0 = projectRailPoint(endX, ly - halfW, 0.5 * e, railCam3D, m);
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.moveTo(a0.x, a0.y); ctx.lineTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.lineTo(b0.x, b0.y);
          ctx.closePath();
          ctx.fill();
          if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
        };
        for (let l = 0; l < 2; l++) {
          const ly = l === 0 ? -m.laneOffset : m.laneOffset;
          const isActive = player.lane === l;
          const rCol = isActive ? (l === 0 ? "#22d3ee" : "#fbbf24") : "rgba(148, 163, 184, 0.45)";
          // Wide recessed dark gunmetal trough
          drawTaperedQuad(ly, isActive ? 10.5 : 8.0, "#050b16", isActive ? "#cbd5e1" : "#475569", 1.3);
          // Brushed liquid-chrome flange strips
          drawTaperedQuad(ly - (isActive ? 8.2 : 6.2), 1.6, isActive ? "#e2e8f0" : "#64748b");
          drawTaperedQuad(ly + (isActive ? 8.2 : 6.2), 1.6, isActive ? "#e2e8f0" : "#64748b");
          // Glowing plasma energy ribbon inside trough
          drawTaperedQuad(ly, isActive ? 5.2 : 3.0, rCol);
          if (isActive) {
            // White-hot specular core ribbon
            drawTaperedQuad(ly, 1.8, "#ffffff");
            // 3 traveling plasma energy surges racing down active trough
            ctx.fillStyle = "#ffffff";
            for (let p = 0; p < 3; p++) {
              const u = (bgTime * 0.95 + p / 3) % 1;
              const sx = endX - u * (endX - minVisX);
              const sp = projectRailPoint(sx, ly, 1 * e, railCam3D, m);
              ctx.beginPath();
              ctx.ellipse(sp.x, sp.y, Math.max(2, 4.2 * sp.scale), Math.max(3, 10 * sp.scale), 0, 0, TWO_PI);
              ctx.fill();
            }
          }
        }

        // Single-rail beam surges in perspective
        for (const b of railBeams) {
          const by = b.lane === 0 ? -m.laneOffset : m.laneOffset;
          const pNear = projectRailPoint(minVisX, by, 0, railCam3D, m);
          const pFar = projectRailPoint(endX, by, 0, railCam3D, m);
          ctx.beginPath();
          ctx.moveTo(pNear.x, pNear.y);
          ctx.lineTo(pFar.x, pFar.y);
          if (!b.active) {
            ctx.lineWidth = 3.2;
            ctx.strokeStyle = "rgba(244, 63, 94, 0.72)";
            ctx.setLineDash([10, 8]);
            ctx.lineDashOffset = bgTime * 50;
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            const fade = Math.max(0, b.duration / b.maxDuration);
            ctx.lineWidth = 15 * fade; ctx.strokeStyle = `rgba(244, 63, 94, ${0.44 * fade})`; ctx.stroke();
            ctx.lineWidth = 6.5 * fade; ctx.strokeStyle = "#f43f5e"; ctx.stroke();
            ctx.lineWidth = 2.4 * fade; ctx.strokeStyle = "#ffe4e6"; ctx.stroke();
          }
        }

        // Singularity Engine Core + twin armored support buttresses + 3D cylindrical drum rim
        if (!coreExploded) {
          const coreFloorP = projectRailPoint(m.coreX, 0, 0, railCam3D, m);
          const drawCoreR = m.coreR * Math.max(0.72, coreFloorP.scale * 1.28);
          const coreLiftY = 20 * e;
          const coreP = { x: coreFloorP.x, y: coreFloorP.y - coreLiftY, scale: coreFloorP.scale };

          // Twin angled armored steel support buttresses plunging into the abyss beneath the track
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 14 * coreFloorP.scale;
          ctx.beginPath();
          ctx.moveTo(coreP.x - drawCoreR * 0.65, coreP.y + drawCoreR * 0.45);
          ctx.lineTo(coreP.x - drawCoreR * 1.05, coreFloorP.y + drawCoreR * 1.5);
          ctx.moveTo(coreP.x + drawCoreR * 0.65, coreP.y + drawCoreR * 0.45);
          ctx.lineTo(coreP.x + drawCoreR * 1.05, coreFloorP.y + drawCoreR * 1.5);
          ctx.stroke();
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = 2 * coreFloorP.scale;
          ctx.stroke();

          // Twin plasma intake manifolds connecting rails up into lifted core
          for (let l = 0; l < 2; l++) {
            const my = l === 0 ? -m.laneOffset : m.laneOffset;
            const mCol = l === 0 ? "#22d3ee" : "#fbbf24";
            const railEndP = projectRailPoint(endX, my, 0, railCam3D, m);
            const entryX = coreP.x + (l === 0 ? -1 : 1) * drawCoreR * 0.42;
            const entryY = coreP.y + drawCoreR * 0.14;
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 10 * coreP.scale;
            ctx.beginPath(); ctx.moveTo(railEndP.x, railEndP.y); ctx.lineTo(entryX, entryY); ctx.stroke();
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 7.2 * coreP.scale;
            ctx.stroke();
            ctx.strokeStyle = shifting ? "#fde047" : mCol;
            ctx.lineWidth = 2.4 * coreP.scale;
            ctx.stroke();
            const pT = (bgTime * (shifting ? 3.2 : 1.7) + l * 0.5) % 1;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(entryX + (railEndP.x - entryX) * pT, entryY + (railEndP.y - entryY) * pT, 2.8 * coreP.scale, 0, TWO_PI);
            ctx.fill();
          }

          // 3D cylindrical armored drum rim behind turbine face for solid thickness
          ctx.save();
          ctx.translate(coreP.x, coreP.y + 9 * e);
          ctx.fillStyle = "#020617";
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const sa = (s * TWO_PI) / 8 + Math.PI / 8;
            const px = Math.cos(sa) * (drawCoreR * 1.06);
            const py = Math.sin(sa) * (drawCoreR * 1.06);
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.translate(coreP.x, coreP.y);
          drawSingularityCoreBody(drawCoreR, shifting, shiftPulse, gyroSpeed);
          ctx.restore();
        }

        // Depth-sorted hazards (far -> near) with 3D extruded barrier walls for clear readability
        const sortedHazards = railHazards.slice().sort((a, b) => b.x - a.x);
        for (const h of sortedHazards) {
          if (h.x < minVisX) continue;
          const hy = h.lane === 0 ? -m.laneOffset : m.laneOffset;
          const hw = h.len;
          const pCol = h.kind === "phantom" ? "#c084fc" : h.kind === "hopper" ? (h.hopWarn ? "#fde047" : "#fb923c") : h.kind === "bolt" ? "#fde047" : "#f43f5e";
          const xNear = Math.max(minVisX, h.x - hw * 0.5);
          const xFar = h.x + hw * 0.5;
          const pNear = projectRailPoint(xNear, hy, 0, railCam3D, m);
          const pFar = projectRailPoint(xFar, hy, 0, railCam3D, m);
          const pMid = projectRailPoint(h.x, hy, h.kind === "mine" ? 12 * e : h.kind === "bolt" ? 10 * e : 0, railCam3D, m);

          ctx.save();
          if (h.phasedOut) {
            ctx.globalAlpha = 0.42;
            const halfW = 14 * pMid.scale;
            const wallH = 26 * e * pMid.scale;
            ctx.strokeStyle = "rgba(216, 180, 254, 0.72)";
            ctx.lineWidth = 1.6;
            ctx.setLineDash([4, 4]);
            ctx.strokeRect(pNear.x - halfW, pNear.y - wallH, halfW * 2, wallH + 6 * pMid.scale);
            ctx.setLineDash([]);
          } else if (h.kind === "mine") {
            const pFloor = projectRailPoint(h.x, hy, 0, railCam3D, m);
            ctx.fillStyle = "rgba(244, 63, 94, 0.28)";
            ctx.beginPath();
            ctx.ellipse(pFloor.x, pFloor.y, 13 * pFloor.scale, 6 * pFloor.scale, 0, 0, TWO_PI);
            ctx.fill();
            ctx.translate(pMid.x, pMid.y);
            ctx.scale(pMid.scale, pMid.scale);
            ctx.rotate(bgTime * 1.4 + h.x * 0.02);
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 3;
            for (let k = 0; k < 6; k++) {
              const ka = (k * Math.PI) / 3;
              ctx.beginPath();
              ctx.moveTo(Math.cos(ka) * 8, Math.sin(ka) * 8);
              ctx.lineTo(Math.cos(ka) * 15, Math.sin(ka) * 15);
              ctx.stroke();
            }
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let s = 0; s < 8; s++) {
              const sa = (s * TWO_PI) / 8 + Math.PI / 8;
              const px = Math.cos(sa) * 11;
              const py = Math.sin(sa) * 11;
              if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = Math.sin(bgTime * 10) > 0 ? "#ffe4e6" : "#f43f5e";
            ctx.beginPath();
            ctx.arc(0, 0, 3.8, 0, TWO_PI);
            ctx.fill();
          } else if (h.kind === "bolt") {
            const pTail = projectRailPoint(xFar + 18, hy, 10 * e, railCam3D, m);
            ctx.strokeStyle = "rgba(251, 146, 60, 0.58)";
            ctx.lineWidth = 2.2 * pMid.scale;
            ctx.beginPath(); ctx.moveTo(pMid.x, pMid.y); ctx.lineTo(pTail.x, pTail.y); ctx.stroke();
            ctx.translate(pMid.x, pMid.y);
            ctx.scale(pMid.scale, pMid.scale);
            ctx.fillStyle = "#1e293b";
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(0, 12); ctx.lineTo(-9, -4); ctx.lineTo(0, -10); ctx.lineTo(9, -4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            ctx.moveTo(0, 11); ctx.lineTo(-4.5, 1); ctx.lineTo(4.5, 1);
            ctx.closePath();
            ctx.fill();
          } else {
            // Glowing warning stripe along the rail floor beneath barrier
            ctx.strokeStyle = pCol;
            ctx.globalAlpha = 0.45;
            ctx.lineWidth = Math.max(4, 14 * pNear.scale);
            ctx.beginPath();
            ctx.moveTo(pNear.x, pNear.y);
            ctx.lineTo(pFar.x, pFar.y);
            ctx.stroke();
            ctx.globalAlpha = 1;

            // 3D Extruded Armored Barrier Wall (solves foreshortening cleanly!)
            const halfW = 19 * pNear.scale;
            const wallH = Math.max(10, 30 * e * pNear.scale);
            const fx = pNear.x - halfW;
            const fy = pNear.y - wallH;
            const fw = halfW * 2;
            const fh = wallH + 5 * pNear.scale;
            // Side depth cap back to pFar
            const fHalfW = 19 * pFar.scale;
            const fWallH = Math.max(8, 30 * e * pFar.scale);
            ctx.fillStyle = "#1e293b";
            ctx.strokeStyle = "#475569";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            ctx.lineTo(pFar.x - fHalfW, pFar.y - fWallH);
            ctx.lineTo(pFar.x + fHalfW, pFar.y - fWallH);
            ctx.lineTo(fx + fw, fy);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Front armored gunmetal wall face
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(fx, fy, fw, fh, 3);
            ctx.fill();
            ctx.stroke();
            // Glowing recessed plasma panel
            const pad = Math.max(3, 4.5 * pNear.scale);
            ctx.fillStyle = pCol;
            ctx.fillRect(fx + pad, fy + pad * 1.1, Math.max(4, fw - pad * 2), Math.max(4, fh - pad * 2.2));
            ctx.fillStyle = "#ffe4e6";
            ctx.fillRect(fx + pad * 1.5, fy + fh * 0.42, Math.max(3, fw - pad * 3), Math.max(2, 3 * pNear.scale));
            // Steel top cap bar
            ctx.fillStyle = "#334155";
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 1.1;
            ctx.fillRect(fx - 2, fy - 2, fw + 4, Math.max(3.5, 5 * pNear.scale));
            ctx.strokeRect(fx - 2, fy - 2, fw + 4, Math.max(3.5, 5 * pNear.scale));
          }
          ctx.restore();
        }

        // Golden & 5x Super Orbs elevated above rails with contact reflection
        for (const o of railOrbs) {
          if (o.x < minVisX) continue;
          const oFloor = projectRailPoint(o.x, o.y, 0, railCam3D, m);
          const oTop = projectRailPoint(o.x, o.y, 12 * e, railCam3D, m);
          const or = playerSize * (o.isSuper ? 1.25 : 0.8) * oTop.scale;
          ctx.fillStyle = "rgba(251, 191, 36, 0.3)";
          ctx.beginPath();
          ctx.ellipse(oFloor.x, oFloor.y, or * 0.9, or * 0.42, 0, 0, TWO_PI);
          ctx.fill();
          ctx.fillStyle = o.isSuper ? "#fde047" : "#fbbf24";
          ctx.beginPath(); ctx.arc(oTop.x, oTop.y, or, 0, TWO_PI); ctx.fill();
          ctx.fillStyle = "#fef9c3";
          ctx.beginPath(); ctx.arc(oTop.x, oTop.y, or * 0.45, 0, TWO_PI); ctx.fill();
        }

        // Player plasma trail streaming behind in perspective
        if (state === "PLAYING" && railTrail.length > 1) {
          ctx.lineCap = "round";
          const pCol = getSkinColor(sector);
          for (let i = 1; i < railTrail.length; i++) {
            const prev = projectRailPoint(railTrail[i - 1].x, railTrail[i - 1].y, 6 * e, railCam3D, m);
            const curr = projectRailPoint(railTrail[i].x, railTrail[i].y, 6 * e, railCam3D, m);
            const u = i / railTrail.length;
            ctx.globalAlpha = railTrail[i].alpha * u * 0.55;
            ctx.strokeStyle = pCol;
            ctx.lineWidth = Math.max(1.5, playerSize * 1.3 * u * curr.scale);
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(curr.x, curr.y); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Player equipped Orb Skin or Liquid-Chrome Singularity Beetle hovering in foreground
        if (state === "PLAYING" || state === "PAUSED") {
          const pFloor = projectRailPoint(m.playerX, railPlayerY, 0, railCam3D, m);
          const pPos = projectRailPoint(m.playerX, railPlayerY, 16 * e, railCam3D, m);
          const targetYNow = player.lane === 0 ? -m.laneOffset : m.laneOffset;
          const bankTilt = Math.max(-0.35, Math.min(0.35, ((targetYNow - railPlayerY) / Math.max(1, m.laneOffset)) * 0.45)) * e;
          const pCol = isDriftMode ? "#38bdf8" : getSkinColor(sector);
          // Grounded floor shadow + glowing hover-beam cone
          ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
          ctx.beginPath();
          ctx.ellipse(pFloor.x, pFloor.y, playerSize * 1.35 * pFloor.scale, playerSize * 0.5 * pFloor.scale, 0, 0, TWO_PI);
          ctx.fill();
          ctx.fillStyle = "rgba(56, 189, 248, 0.24)";
          ctx.beginPath();
          ctx.moveTo(pPos.x - playerSize * 0.65 * pPos.scale, pPos.y + 3);
          ctx.lineTo(pPos.x + playerSize * 0.65 * pPos.scale, pPos.y + 3);
          ctx.lineTo(pFloor.x + playerSize * 1.15 * pFloor.scale, pFloor.y);
          ctx.lineTo(pFloor.x - playerSize * 1.15 * pFloor.scale, pFloor.y);
          ctx.closePath();
          ctx.fill();
          if (isDriftMode) {
            // Live chrome deck reflection beneath the Singularity Beetle
            ctx.fillStyle = "rgba(226, 232, 240, 0.18)";
            ctx.beginPath();
            ctx.ellipse(pFloor.x, pFloor.y, playerSize * 1.7 * pFloor.scale, playerSize * 0.34 * pFloor.scale, 0, 0, TWO_PI);
            ctx.fill();
            const flareAmt = Math.min(1, audioBass * 0.65 + (dashPhaseTimer > 0 ? 0.5 : 0) + (driftMorph > 0.02 && driftMorph < 0.98 ? 0.85 : 0));
            drawSingularityBeetle(pPos.x, pPos.y, 0, pPos.scale * 1.12, bankTilt, flareAmt);
          } else {
            // Dual rear thruster exhaust plumes
            const plumeL = (12 + audioBass * 9) * pPos.scale * e;
            ctx.fillStyle = "rgba(56, 189, 248, 0.68)";
            ctx.beginPath();
            ctx.ellipse(pPos.x - 5 * pPos.scale, pPos.y + 8 * pPos.scale + plumeL * 0.35, 2.8 * pPos.scale, plumeL * 0.55, 0, 0, TWO_PI);
            ctx.ellipse(pPos.x + 5 * pPos.scale, pPos.y + 8 * pPos.scale + plumeL * 0.35, 2.8 * pPos.scale, plumeL * 0.55, 0, 0, TWO_PI);
            ctx.fill();
            // 3D dark-steel under-hull keel for solid physical thickness
            drawPlayerShape(pPos.x, pPos.y + 5 * e * pPos.scale, "#0f172a", "#475569", 0.95, railAngle - Math.PI / 2 + bankTilt, pPos.scale * 1.04);
            drawPlayerShape(pPos.x, pPos.y, pCol, sector.playerCore, 1, railAngle - Math.PI / 2 + bankTilt, pPos.scale);
          }
        }
        ctx.restore();
      } else {
        // --- Fast Pure 2D Top-Down Renderer ---
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(railAngle);

        // Obsidian-Chrome Maglev Viaduct deck & outer guardrail curbs in 2D
        const curb2D = m.laneOffset + 22;
        ctx.fillStyle = "rgba(7, 13, 28, 0.72)";
        ctx.fillRect(startX, -curb2D, endX - startX, curb2D * 2);
        // Brushed liquid-chrome outer guardrails
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(startX, -curb2D); ctx.lineTo(endX, -curb2D);
        ctx.moveTo(startX, curb2D); ctx.lineTo(endX, curb2D);
        ctx.stroke();
        // Bass-reactive embedded floor chevron light-bars
        ctx.strokeStyle = `rgba(56, 189, 248, ${Math.min(0.65, 0.22 + audioBass * 0.34 + beatPulse * 0.16)})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let tx = endX - railScrollOffset; tx > startX; tx -= 48) {
          ctx.moveTo(tx, -m.laneOffset + 10);
          ctx.lineTo(tx - 14, 0);
          ctx.lineTo(tx, m.laneOffset - 10);
        }
        ctx.stroke();
        // Rushing LED edge marker lights along outer curbs
        for (const side of [-1, 1]) {
          ctx.fillStyle = side < 0 ? "#22d3ee" : "#fbbf24";
          for (let lx = endX - railScrollOffset; lx > startX; lx -= 48) {
            ctx.beginPath();
            ctx.arc(lx, side * curb2D, 2.2, 0, TWO_PI);
            ctx.fill();
          }
        }

        // Machined double-flange chrome-trough rail lanes
        for (let l = 0; l < 2; l++) {
          const ly = l === 0 ? -m.laneOffset : m.laneOffset;
          const isActive = player.lane === l;
          const bev = isActive ? 6.4 : 4.6;
          // Recessed dark gunmetal trough
          ctx.beginPath();
          ctx.moveTo(startX, ly);
          ctx.lineTo(endX, ly);
          ctx.lineWidth = isActive ? 14 : 10;
          ctx.strokeStyle = "#050b16";
          ctx.stroke();
          // Twin brushed liquid-chrome flange walls
          ctx.strokeStyle = isActive ? "#e2e8f0" : "#64748b";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(startX, ly - bev); ctx.lineTo(endX, ly - bev);
          ctx.moveTo(startX, ly + bev); ctx.lineTo(endX, ly + bev);
          ctx.stroke();
          // Glow + recessed plasma channel
          ctx.beginPath();
          ctx.moveTo(startX, ly);
          ctx.lineTo(endX, ly);
          if (isActive) {
            ctx.lineWidth = 12;
            ctx.strokeStyle = l === 0 ? "rgba(34, 211, 238, 0.25)" : "rgba(251, 191, 36, 0.25)";
            ctx.stroke();
          }
          ctx.lineWidth = isActive ? 5.0 : 2.6;
          ctx.strokeStyle = isActive ? (l === 0 ? "#22d3ee" : "#fbbf24") : "rgba(186, 230, 253, 0.35)";
          ctx.stroke();
          if (isActive) {
            ctx.lineWidth = 1.6;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
            ctx.stroke();
            ctx.fillStyle = "#ffffff";
            for (let p = 0; p < 3; p++) {
              const u = (bgTime * 0.72 + p / 3) % 1;
              const px = endX - u * (endX - Math.max(startX, -m.halfLen * 1.4));
              ctx.beginPath();
              ctx.arc(px, ly, 2.8, 0, TWO_PI);
              ctx.fill();
            }
          }
        }
        // Industrial sleeper brackets rushing from core toward player
        ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let tx = endX - railScrollOffset; tx > startX; tx -= 48) {
          ctx.moveTo(tx, -m.laneOffset - 11); ctx.lineTo(tx, -m.laneOffset - 4);
          ctx.moveTo(tx, m.laneOffset + 4); ctx.lineTo(tx, m.laneOffset + 11);
        }
        ctx.stroke();

        // Single-rail beam surges
        for (const b of railBeams) {
          const by = b.lane === 0 ? -m.laneOffset : m.laneOffset;
          ctx.beginPath(); ctx.moveTo(startX, by); ctx.lineTo(endX, by);
          if (!b.active) {
            ctx.lineWidth = 3;
            ctx.strokeStyle = "rgba(244, 63, 94, 0.65)";
            ctx.setLineDash([10, 8]);
            ctx.lineDashOffset = bgTime * 50;
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            const fade = Math.max(0, b.duration / b.maxDuration);
            ctx.lineWidth = 14 * fade; ctx.strokeStyle = `rgba(244, 63, 94, ${0.42 * fade})`; ctx.stroke();
            ctx.lineWidth = 6 * fade; ctx.strokeStyle = "#f43f5e"; ctx.stroke();
            ctx.lineWidth = 2.2 * fade; ctx.strokeStyle = "#ffe4e6"; ctx.stroke();
          }
        }

        // Incoming Rail Hazards (retro-industrial armored bars, phantom, hopper, mine, tungsten bolt)
        for (const h of railHazards) {
          const hy = h.lane === 0 ? -m.laneOffset : m.laneOffset;
          const hw = h.len;
          const hh = h.kind === "mine" ? 20 : h.kind === "bolt" ? 10 : 15;
          const pCol = h.kind === "phantom" ? "#c084fc" : h.kind === "hopper" ? (h.hopWarn ? "#fde047" : "#fb923c") : h.kind === "bolt" ? "#fde047" : "#f43f5e";
          ctx.save();
          if (h.phasedOut) {
            ctx.globalAlpha = 0.42;
            ctx.strokeStyle = "rgba(216, 180, 254, 0.7)";
            ctx.lineWidth = 1.6;
            ctx.setLineDash([4, 4]);
            ctx.strokeRect(h.x - hw * 0.5, hy - hh * 0.5, hw, hh);
            ctx.setLineDash([]);
          } else if (h.kind === "mine") {
            ctx.translate(h.x, hy);
            ctx.rotate(bgTime * 1.4 + h.x * 0.02);
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 3;
            for (let k = 0; k < 6; k++) {
              const ka = (k * Math.PI) / 3;
              ctx.beginPath();
              ctx.moveTo(Math.cos(ka) * 8, Math.sin(ka) * 8);
              ctx.lineTo(Math.cos(ka) * 14.5, Math.sin(ka) * 14.5);
              ctx.stroke();
            }
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let s = 0; s < 8; s++) {
              const sa = (s * TWO_PI) / 8 + Math.PI / 8;
              const px = Math.cos(sa) * 10.5;
              const py = Math.sin(sa) * 10.5;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = Math.sin(bgTime * 10) > 0 ? "#ffe4e6" : "#f43f5e";
            ctx.beginPath();
            ctx.arc(0, 0, 3.6, 0, TWO_PI);
            ctx.fill();
          } else if (h.kind === "bolt") {
            ctx.strokeStyle = "rgba(251, 146, 60, 0.55)";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(h.x + hw * 0.35, hy - 3.5); ctx.lineTo(h.x + hw * 0.85, hy - 4.5);
            ctx.moveTo(h.x + hw * 0.35, hy + 3.5); ctx.lineTo(h.x + hw * 0.85, hy + 4.5);
            ctx.stroke();
            ctx.fillStyle = "#1e293b";
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(h.x - hw * 0.58, hy);
            ctx.lineTo(h.x + hw * 0.25, hy - 6.5);
            ctx.lineTo(h.x + hw * 0.5, hy);
            ctx.lineTo(h.x + hw * 0.25, hy + 6.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            ctx.moveTo(h.x - hw * 0.58, hy);
            ctx.lineTo(h.x - hw * 0.2, hy - 3.2);
            ctx.lineTo(h.x - hw * 0.2, hy + 3.2);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(h.x - hw * 0.5, hy - hh * 0.5, hw, hh, 3);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = pCol;
            ctx.fillRect(h.x - hw * 0.5 + 6, hy - 3.2, Math.max(4, hw - 12), 6.4);
            ctx.fillStyle = "#ffe4e6";
            ctx.fillRect(h.x - hw * 0.5 + 7, hy - 1.0, Math.max(2, hw - 14), 2.0);
            ctx.fillStyle = "#334155";
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 1.2;
            ctx.fillRect(h.x - hw * 0.5, hy - hh * 0.5 - 1.5, 6, hh + 3);
            ctx.strokeRect(h.x - hw * 0.5, hy - hh * 0.5 - 1.5, 6, hh + 3);
            ctx.fillRect(h.x + hw * 0.5 - 6, hy - hh * 0.5 - 1.5, 6, hh + 3);
            ctx.strokeRect(h.x + hw * 0.5 - 6, hy - hh * 0.5 - 1.5, 6, hh + 3);
          }
          ctx.restore();
        }

        // Incoming Gold & 5x Super Orbs
        for (const o of railOrbs) {
          const or = playerSize * (o.isSuper ? 1.25 : 0.78);
          ctx.fillStyle = o.isSuper ? "#fde047" : "#fbbf24";
          ctx.beginPath(); ctx.arc(o.x, o.y, or, 0, TWO_PI); ctx.fill();
          ctx.fillStyle = "#fef9c3";
          ctx.beginPath(); ctx.arc(o.x, o.y, or * 0.45, 0, TWO_PI); ctx.fill();
        }

        // Hyper Rail Core: Retro-Industrial Singularity Engine (unless destroyed by Victory finisher!)
        if (!coreExploded) {
          const cr = m.coreR;
          const shifting = railShiftWarnTimer > 0;
          const shiftPulse = shifting ? 0.5 + 0.5 * Math.sin(bgTime * 22) : 0;
          const gyroSpeed = shifting ? 4.2 : 1.0;

          ctx.save();
          ctx.translate(m.coreX, 0);

          // Twin plasma intake manifolds connecting directly to both rails
          for (let l = 0; l < 2; l++) {
            const my = l === 0 ? -m.laneOffset : m.laneOffset;
            const mCol = l === 0 ? "#22d3ee" : "#fbbf24";
            const bendX = -cr * 0.65;
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 11;
            ctx.lineCap = "butt";
            ctx.beginPath();
            ctx.moveTo(bendX - 18, my);
            ctx.lineTo(bendX, my);
            ctx.lineTo(0, my * 0.42);
            ctx.stroke();
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 8.5;
            ctx.beginPath();
            ctx.moveTo(bendX - 18, my);
            ctx.lineTo(bendX, my);
            ctx.lineTo(0, my * 0.42);
            ctx.stroke();
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 5.2;
            ctx.beginPath();
            ctx.moveTo(bendX - 18, my);
            ctx.lineTo(bendX, my);
            ctx.lineTo(0, my * 0.42);
            ctx.stroke();
            ctx.strokeStyle = shifting ? "#fde047" : mCol;
            ctx.lineWidth = 2.2 + audioBass * 0.8;
            ctx.beginPath();
            ctx.moveTo(bendX - 18, my);
            ctx.lineTo(bendX, my);
            ctx.lineTo(0, my * 0.42);
            ctx.stroke();
            const pT = (bgTime * (shifting ? 3.2 : 1.7) + l * 0.5) % 1;
            const pxPulse = pT < 0.42 ? (bendX - 18) + (18 * pT) / 0.42 : bendX * (1 - (pT - 0.42) / 0.58);
            const pyPulse = pT < 0.42 ? my : my + (my * 0.42 - my) * ((pT - 0.42) / 0.58);
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(pxPulse, pyPulse, 2.8, 0, TWO_PI);
            ctx.fill();
            ctx.fillStyle = "#334155";
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 1.2;
            ctx.fillRect(bendX - 20, my - 7.5, 7, 15);
            ctx.strokeRect(bendX - 20, my - 7.5, 7, 15);
          }

          drawSingularityCoreBody(cr, shifting, shiftPulse, gyroSpeed);
          ctx.restore();
        }

        // Player plasma trail on rail
        if (state === "PLAYING" && railTrail.length > 1) {
          ctx.lineCap = "round";
          const pCol = getSkinColor(sector);
          for (let i = 1; i < railTrail.length; i++) {
            const prev = railTrail[i - 1], curr = railTrail[i];
            const u = i / railTrail.length;
            ctx.globalAlpha = curr.alpha * u * 0.55;
            ctx.strokeStyle = pCol;
            ctx.lineWidth = Math.max(1.5, playerSize * 1.3 * u);
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(curr.x, curr.y); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Player equipped Orb Skin or Liquid-Chrome Singularity Beetle facing straight into the Core
        if (state === "PLAYING" || state === "PAUSED") {
          if (isDriftMode) {
            const flareAmt = Math.min(1, audioBass * 0.6 + (dashPhaseTimer > 0 ? 0.5 : 0));
            drawSingularityBeetle(m.playerX, railPlayerY, Math.PI / 2, 1.05, 0, flareAmt);
          } else {
            drawPlayerShape(m.playerX, railPlayerY, getSkinColor(sector), sector.playerCore, 1, railAngle - Math.PI / 2, 1);
          }
        }

        ctx.restore();
      }

      // Render ring waves inside Hyper Rail mode (particles/floaters/victoryAnim are shared below)
      for (const w of ringWaves) {
        const alpha = Math.max(0, w.life / w.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha * 0.7;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, TWO_PI);
        ctx.lineWidth = w.lineWidth;
        ctx.strokeStyle = w.color;
        ctx.stroke();
        ctx.restore();
      }
    } else {
      const hasOrbitCam = state !== "MENU" && state !== "VICTORY_ANIM" && state !== "VICTORY" && orbitCam3D > 0.001;
      if (hasOrbitCam) {
        renderOrbit3DScene(buildOrbit3DCamera(), sector, renderMode, isDriftMode);
      } else {

    // Single-Ring Twin Sweeping Laser Beams:
    //   - Inner ring (lane 0): fires outward from the core and stops cleanly at innerRadius.
    //   - Outer ring (lane 1): fires inward from external emitter pods and stops at outerRadius (never crosses innerRadius!).
    for (const w of pulseWaves) {
      const r = laneRadius(w.lane);
      const isOuter = w.lane === 1;
      const startR = isOuter ? outerRadius + 30 : Math.max(18, innerRadius * 0.36);
      const endR = isOuter ? r - 6 : r;
      const cosA = Math.cos(w.angle);
      const sinA = Math.sin(w.angle);
      const oppA = w.angle + Math.PI;
      const cosO = Math.cos(oppA);
      const sinO = Math.sin(oppA);
      const sx1 = cx + cosA * startR, sy1 = cy + sinA * startR;
      const ex1 = cx + cosA * r,      ey1 = cy + sinA * r;
      const tx1 = cx + cosA * endR,   ty1 = cy + sinA * endR;
      const sx2 = cx + cosO * startR, sy2 = cy + sinO * startR;
      const ex2 = cx + cosO * r,      ey2 = cy + sinO * r;
      const tx2 = cx + cosO * endR,   ty2 = cy + sinO * endR;
      const hitHalfArc = 0.13;

      ctx.save();
      ctx.lineCap = "round";
      if (!w.active) {
        const prog = 1 - Math.max(0, w.warmup / w.maxWarmup);
        // Dashed pulsing sightlines strictly between source and targeted ring
        ctx.beginPath();
        ctx.moveTo(sx1, sy1); ctx.lineTo(ex1, ey1);
        ctx.moveTo(sx2, sy2); ctx.lineTo(ex2, ey2);
        ctx.lineWidth = 2 + prog * 3.0;
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.32 + prog * 0.56})`;
        ctx.setLineDash([7, 6]);
        ctx.lineDashOffset = -bgTime * 42;
        ctx.stroke();
        ctx.setLineDash([]);

        // Subtle warning arc directly on the targeted ring showing the exact sweep zone
        ctx.beginPath();
        ctx.arc(cx, cy, r, w.angle - hitHalfArc, w.angle + hitHalfArc);
        ctx.moveTo(cx + Math.cos(oppA - hitHalfArc) * r, cy + Math.sin(oppA - hitHalfArc) * r);
        ctx.arc(cx, cy, r, oppA - hitHalfArc, oppA + hitHalfArc);
        ctx.lineWidth = 5 + prog * 4;
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.28 + prog * 0.42})`;
        ctx.stroke();

        // Bright diamond lock markers on the targeted ring (and emitter pods when targeting outer ring)
        const dSize = 5 + prog * 3.5;
        ctx.fillStyle = `rgba(253, 224, 71, ${0.45 + prog * 0.55})`;
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 1.6;
        for (let b = 0; b < 2; b++) {
          const lx = b === 0 ? ex1 : ex2;
          const ly = b === 0 ? ey1 : ey2;
          ctx.beginPath();
          ctx.moveTo(lx, ly - dSize);
          ctx.lineTo(lx + dSize, ly);
          ctx.lineTo(lx, ly + dSize);
          ctx.lineTo(lx - dSize, ly);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          if (isOuter) {
            const pxE = b === 0 ? sx1 : sx2;
            const pyE = b === 0 ? sy1 : sy2;
            ctx.save();
            ctx.translate(pxE, pyE);
            unsquashInOrbitCam();
            ctx.rotate((b === 0 ? w.angle : oppA));
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let s = 0; s < 8; s++) {
              const sa = (s * TWO_PI) / 8 + Math.PI / 8;
              const px = Math.cos(sa) * 9.5;
              const py = Math.sin(sa) * 9.5;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = "#334155";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(0, 0, 5.2, 0, TWO_PI);
            ctx.stroke();
            ctx.fillStyle = `rgba(251, 146, 60, ${0.5 + prog * 0.5})`;
            ctx.beginPath();
            ctx.arc(0, 0, 2.8, 0, TWO_PI);
            ctx.fill();
            ctx.restore();
            ctx.fillStyle = `rgba(253, 224, 71, ${0.45 + prog * 0.55})`;
            ctx.strokeStyle = "#f43f5e";
            ctx.lineWidth = 1.6;
          }
        }
      } else {
        const fade = Math.max(0, Math.min(1, w.duration / 0.25, (w.maxDuration - w.duration + 0.08) / 0.08));
        // 3-layer plasma beam strictly outside/inside the targeted ring
        ctx.beginPath();
        ctx.moveTo(sx1, sy1); ctx.lineTo(tx1, ty1);
        ctx.moveTo(sx2, sy2); ctx.lineTo(tx2, ty2);
        ctx.lineWidth = 13 * fade;
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.38 * fade})`;
        ctx.stroke();
        ctx.lineWidth = 6.5 * fade;
        ctx.strokeStyle = "#f43f5e";
        ctx.stroke();
        ctx.lineWidth = 2.4 * fade;
        ctx.strokeStyle = "#ffe4e6";
        ctx.stroke();

        // Blazing plasma impact arcs riding directly on the targeted ring
        ctx.beginPath();
        ctx.arc(cx, cy, r, w.angle - hitHalfArc, w.angle + hitHalfArc);
        ctx.moveTo(cx + Math.cos(oppA - hitHalfArc) * r, cy + Math.sin(oppA - hitHalfArc) * r);
        ctx.arc(cx, cy, r, oppA - hitHalfArc, oppA + hitHalfArc);
        ctx.lineWidth = 15 * fade;
        ctx.strokeStyle = `rgba(244, 63, 94, ${0.4 * fade})`;
        ctx.stroke();
        ctx.lineWidth = 8.5 * fade;
        ctx.strokeStyle = "#f43f5e";
        ctx.stroke();
        ctx.lineWidth = 3 * fade;
        ctx.strokeStyle = "#ffe4e6";
        ctx.stroke();

        // Machined octagonal gunmetal emitter pods when targeting outer ring
        if (isOuter) {
          for (let b = 0; b < 2; b++) {
            const pxE = b === 0 ? sx1 : sx2;
            const pyE = b === 0 ? sy1 : sy2;
            ctx.save();
            ctx.translate(pxE, pyE);
            unsquashInOrbitCam();
            ctx.rotate((b === 0 ? w.angle : oppA));
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let s = 0; s < 8; s++) {
              const sa = (s * TWO_PI) / 8 + Math.PI / 8;
              const px = Math.cos(sa) * 10;
              const py = Math.sin(sa) * 10;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#f43f5e";
            ctx.beginPath();
            ctx.arc(0, 0, 4.2, 0, TWO_PI);
            ctx.fill();
            ctx.fillStyle = "#ffe4e6";
            ctx.beginPath();
            ctx.arc(0, 0, 2, 0, TWO_PI);
            ctx.fill();
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }

    // Inner-Ring Solar Flares (with thermal vent nozzle & impact clamp)
    for (const f of solarFlares) {
      const cosF = Math.cos(f.angle);
      const sinF = Math.sin(f.angle);
      const coreEdgeR = Math.max(16, innerRadius * 0.34);
      const sx = cx + cosF * coreEdgeR;
      const sy = cy + sinF * coreEdgeR;
      const fx = cx + cosF * (innerRadius + 10);
      const fy = cy + sinF * (innerRadius + 10);
      ctx.save();
      ctx.lineCap = "round";
      if (!f.active) {
        const prog = 1 - f.warmup / f.maxWarmup;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(fx, fy);
        ctx.lineWidth = 2 + prog * 3.5;
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.28 + prog * 0.55})`;
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(fx, fy);
        ctx.lineWidth = 18;
        ctx.strokeStyle = "rgba(249, 115, 22, 0.32)";
        ctx.stroke();
        ctx.lineWidth = 11;
        ctx.strokeStyle = "#fb923c";
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(fx, fy);
        ctx.lineWidth = 3.6;
        ctx.strokeStyle = "#fff7ed";
        ctx.stroke();
      }
      // Machined thermal vent nozzle at core edge
      ctx.save();
      ctx.translate(sx, sy);
      unsquashInOrbitCam();
      ctx.rotate(f.angle);
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-5, -6); ctx.lineTo(7, -8.5); ctx.lineTo(7, 8.5); ctx.lineTo(-5, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = f.active ? "#fde047" : "#fb923c";
      ctx.fillRect(3, -3.5, 4, 7);
      ctx.restore();
      // Metallic impact clamp on innerRadius
      ctx.save();
      ctx.translate(cx + cosF * innerRadius, cy + sinF * innerRadius);
      unsquashInOrbitCam();
      ctx.rotate(f.angle);
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = f.active ? "#fdba74" : "#64748b";
      ctx.lineWidth = 1.5;
      ctx.fillRect(-3.5, -8, 7, 16);
      ctx.strokeRect(-3.5, -8, 7, 16);
      ctx.restore();
      ctx.restore();
    }

    for (const w of ringWaves) {
      const alpha = Math.max(0, w.life / w.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha * 0.7;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.radius, 0, TWO_PI);
      ctx.lineWidth = w.lineWidth;
      ctx.strokeStyle = w.color;
      ctx.stroke();
      ctx.restore();
    }

    // Center Core (6 Living Audio-Reactive Core Skins — hidden during intro pre-blast & after Victory Finisher explosion!)
    const hideArenaCoreForIntro = state === "MENU" && introAnim.active && !introAnim.exploded;
    const coreR = innerRadius * 0.34 + corePulse * 6 + beatPulse * 4.2 + audioBass * 3.5;
    const coreSkin = equippedCoreSkin || "reactor";
    const coreSkinObj = CORE_SKINS.find((c) => c.id === coreSkin) || CORE_SKINS[0];
    if (!coreExploded && !hideArenaCoreForIntro) {
      const ocCore = hasOrbitCam ? getOrbitCamParams() : null;
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(8, coreR * 2.35));
      const coreGlowColor = bossActive
        ? "rgba(244, 63, 94, 0.68)"
        : overdriveTimer > 0
        ? `hsla(${hueShift}, 95%, 60%, 0.58)`
        : `${coreSkinObj.color}88`;
      coreGrad.addColorStop(0, coreGlowColor);
      coreGrad.addColorStop(0.55, `rgba(${sector.accentRgb}, 0.14)`);
      coreGrad.addColorStop(1, `rgba(${sector.accentRgb}, 0)`);
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(8, coreR * 2.35), 0, TWO_PI);
      ctx.fill();

      ctx.save();
      const vShake = state === "VICTORY_ANIM" && victoryAnim.fired && !victoryAnim.exploded ? 4 + victoryAnim.crackProg * 6 : 0;
      ctx.translate(cx + (Math.random() - 0.5) * vShake, cy + (Math.random() - 0.5) * vShake);
      if (ocCore) {
        // Undo camera rotation & Y-squash so core stays DEAD-CENTER and 1:1 spherical in 3rd-person!
        ctx.rotate(-ocCore.rot);
        ctx.scale(1, ocCore.scaleX / ocCore.scaleY);
        // Concentric machined gunmetal base bezel ring
        ctx.fillStyle = "#0b1120";
        ctx.strokeStyle = "rgba(148, 163, 184, 0.52)";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, coreR * 1.12, 0, TWO_PI);
        ctx.fill();
        ctx.stroke();
        // Subtle 3D underside depth crescent
        ctx.fillStyle = "#020617";
        ctx.beginPath();
        ctx.arc(0, 4.5 * ocCore.e, coreR * 1.02, 0, TWO_PI);
        ctx.fill();
      }
    const rimColor = bossActive
      ? "#f43f5e"
      : overdriveTimer > 0
      ? `hsl(${hueShift}, 95%, 68%)`
      : coreSkinObj.color;

    if (coreSkin === "solar") {
      // SOLAR STAR: blazing photosphere + 10 animated corona flares
      ctx.save();
      ctx.rotate(coreRot * 0.55);
      const spikes = 10;
      ctx.fillStyle = bossActive ? "rgba(244, 63, 94, 0.35)" : "rgba(251, 146, 60, 0.38)";
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const a = (i / (spikes * 2)) * TWO_PI;
        const rad = i % 2 === 0 ? coreR * (1.28 + audioBass * 0.18 + Math.sin(bgTime * 7 + i) * 0.06) : coreR * 0.88;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const sunGrad = ctx.createRadialGradient(0, 0, coreR * 0.1, 0, 0, coreR);
      sunGrad.addColorStop(0, "#fefce8");
      sunGrad.addColorStop(0.45, "#fde047");
      sunGrad.addColorStop(0.82, "#f97316");
      sunGrad.addColorStop(1, bossActive ? "#e11d48" : "#b45309");
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, TWO_PI);
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = "#fef08a";
      ctx.stroke();
    } else if (coreSkin === "blackhole") {
      // EVENT HORIZON: pitch-black singularity + warped accretion disk + photon ring
      ctx.save();
      ctx.rotate(coreRot * 0.35 - 0.35);
      ctx.strokeStyle = "rgba(253, 224, 71, 0.78)";
      ctx.shadowColor = "#a855f7";
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.6 + audioBass * 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, coreR * 1.42, coreR * 0.44, 0, 0, TWO_PI);
      ctx.stroke();
      ctx.strokeStyle = "rgba(192, 132, 252, 0.7)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, coreR * 1.24, coreR * 0.32, 0.25, 0, TWO_PI);
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.92, 0, TWO_PI);
      ctx.fillStyle = "#030108";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = bossActive ? "#f43f5e" : "#c084fc";
      ctx.shadowColor = "#a855f7";
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(0, 0, coreR * (0.68 + audioTreble * 0.08), 0, TWO_PI);
      ctx.strokeStyle = "rgba(253, 224, 71, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (coreSkin === "cyber") {
      // CYBER EYE: hex chassis + rotating shutter blades + player-tracking neon pupil
      ctx.fillStyle = bossActive ? "#380716" : "#042014";
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = coreRot * 0.25 + (i / 6) * TWO_PI;
        const vx = Math.cos(a) * coreR * 1.04;
        const vy = Math.sin(a) * coreR * 1.04;
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rotating segmented iris
      ctx.save();
      ctx.rotate(-coreRot * 0.8);
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TWO_PI;
        ctx.beginPath();
        ctx.arc(0, 0, coreR * 0.66, a, a + 0.62);
        ctx.stroke();
      }
      ctx.restore();

      // Tracking AI pupil looking toward player orb
      const lookDist = coreR * 0.2;
      const pxLook = Math.cos(player.angle) * lookDist;
      const pyLook = Math.sin(player.angle) * lookDist;
      ctx.fillStyle = bossActive ? "#fb7185" : "#4ade80";
      ctx.shadowColor = rimColor;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(pxLook, pyLook, coreR * (0.28 + audioBass * 0.08), 0, TWO_PI);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(pxLook + coreR * 0.08, pyLook - coreR * 0.08, coreR * 0.1, 0, TWO_PI);
      ctx.fill();
    } else if (coreSkin === "prism") {
      // PRISM CRYSTAL: iridescent spinning faceted crystal octahedron
      const pHue = (hueShift + bgTime * 35) % 360;
      ctx.save();
      ctx.rotate(coreRot * 0.65);
      const grad = ctx.createLinearGradient(-coreR, -coreR, coreR, coreR);
      grad.addColorStop(0, `hsla(${pHue}, 92%, 68%, 0.85)`);
      grad.addColorStop(0.5, `hsla(${(pHue + 90) % 360}, 92%, 65%, 0.7)`);
      grad.addColorStop(1, `hsla(${(pHue + 180) % 360}, 92%, 68%, 0.85)`);
      ctx.fillStyle = grad;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TWO_PI;
        const rad = coreR * (i % 2 === 0 ? 1.08 : 0.86);
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Internal crystal facet lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TWO_PI;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * coreR * 0.9, Math.sin(a) * coreR * 0.9);
        ctx.stroke();
      }
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 0, coreR * (0.24 + audioTreble * 0.1), 0, TWO_PI);
      ctx.fill();
      ctx.restore();
    } else if (coreSkin === "omega") {
      // OMEGA NOVA: twin counter-rotating sacred-geometry stars + supernova diamond core
      const bgG = ctx.createRadialGradient(0, 0, 2, 0, 0, coreR);
      bgG.addColorStop(0, "#fef08a");
      bgG.addColorStop(0.45, "#f43f5e");
      bgG.addColorStop(1, "#2b0716");
      ctx.fillStyle = bgG;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, TWO_PI);
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = "#fde047";
      ctx.stroke();

      for (const dir of [1, -1]) {
        ctx.save();
        ctx.rotate(coreRot * 0.85 * dir);
        ctx.strokeStyle = dir > 0 ? "#fde047" : "#fda4af";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * TWO_PI;
          const rad = i % 2 === 0 ? coreR * (1.14 + audioBass * 0.12) : coreR * 0.45;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#fde047";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 0.26, 0, TWO_PI);
      ctx.fill();
    } else {
      // ARC REACTOR (Default): rich luminous plasma iris + 3 rotating turbine fins + energy nucleus
      const rGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, coreR);
      rGrad.addColorStop(0, "#ffffff");
      rGrad.addColorStop(0.32, bossActive ? "#fb7185" : overdriveTimer > 0 ? `hsl(${hueShift}, 95%, 68%)` : sector.accent);
      rGrad.addColorStop(0.72, bossActive ? "#4c0519" : sector.coreBg);
      rGrad.addColorStop(1, "#050b16");
      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, TWO_PI);
      ctx.fill();
      ctx.lineWidth = bossActive ? 3 : 2.2;
      ctx.strokeStyle = rimColor;
      ctx.stroke();

      // 3 Rotating plasma turbine blades
      ctx.save();
      ctx.rotate(coreRot * 0.9);
      ctx.strokeStyle = bossActive ? "#fda4af" : `rgba(${sector.accentRgb}, 0.85)`;
      ctx.lineWidth = 2.2;
      for (let k = 0; k < 3; k++) {
        const a0 = (k * TWO_PI) / 3;
        ctx.beginPath();
        ctx.arc(0, 0, coreR * 0.68, a0, a0 + 1.05);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(Math.cos(a0) * coreR * 0.34, Math.sin(a0) * coreR * 0.34);
        ctx.lineTo(Math.cos(a0) * coreR * 0.92, Math.sin(a0) * coreR * 0.92);
        ctx.stroke();
      }
      ctx.restore();

      // Pulsing white-cyan reactor nucleus
      ctx.fillStyle = "#e0f2fe";
      ctx.shadowColor = rimColor;
      ctx.shadowBlur = 12 + audioBass * 10;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * (0.28 + audioBass * 0.08), 0, TWO_PI);
      ctx.fill();
    }
    ctx.restore();
    }

    const feverRatio =
      overdriveTimer > 0 ? overdriveTimer / getOverdriveDuration() : fever / 100;
    if (feverRatio > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, -Math.PI / 2, -Math.PI / 2 + TWO_PI * feverRatio);
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.strokeStyle = overdriveTimer > 0 ? `hsl(${hueShift}, 95%, 64%)` : "#fbbf24";
      ctx.shadowColor = "#fbbf24";
      ctx.shadowBlur = 10;
      ctx.stroke();

      ctx.restore();
    }

    // Rings (Dynamic Randomized Color + Non-Color Shape/Pattern cues in Chroma Shatter: Inner = solid ◆, Outer = dashed ▲)
    const renderMode = getActivePlayMode();
    if (renderMode === "chroma") {
      const c0 = CHROMA_COLORS[0];
      const c1 = CHROMA_COLORS[1];
      ctx.save();
      // Subtle dark rail backing for both Chroma playable orbits
      ctx.lineWidth = 7.5;
      ctx.strokeStyle = "rgba(2, 6, 23, 0.52)";
      ctx.beginPath();
      ctx.arc(cx, cy, innerRadius, 0, TWO_PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius, 0, TWO_PI);
      ctx.stroke();

      // Inner Ring: SOLID + ◆
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(cx, cy, innerRadius, 0, TWO_PI);
      ctx.lineWidth = player.lane === 0 ? 4.4 : 2.8;
      ctx.strokeStyle = player.lane === 0 ? c0.hex : `rgba(${c0.rgb}, 0.54)`;
      if (player.lane === 0) { ctx.shadowColor = c0.hex; ctx.shadowBlur = 18; }
      ctx.stroke();

      // Outer Ring: DASHED + ▲
      ctx.setLineDash([14, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius, 0, TWO_PI);
      ctx.lineWidth = player.lane === 1 ? 4.4 : 2.8;
      ctx.strokeStyle = player.lane === 1 ? c1.hex : `rgba(${c1.rgb}, 0.54)`;
      ctx.shadowColor = c1.hex;
      ctx.shadowBlur = player.lane === 1 ? 18 : 0;
      ctx.stroke();
      ctx.setLineDash([]);

      // Subtle non-color shape cues on rings (◆ inner top/bottom, ▲ outer top/bottom)
      ctx.shadowBlur = 0;
      ctx.font = "900 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = player.lane === 0 ? c0.core : `rgba(${c0.rgb}, 0.55)`;
      ctx.fillText("◆", cx, cy - innerRadius);
      ctx.fillText("◆", cx, cy + innerRadius);
      ctx.fillStyle = player.lane === 1 ? c1.core : `rgba(${c1.rgb}, 0.55)`;
      ctx.fillText("▲", cx, cy - outerRadius);
      ctx.fillText("▲", cx, cy + outerRadius);
      ctx.restore();
    } else {
      // Render Obsidian Chrome Maglev Viaduct deck & rhythmic bass-reactive chevron light-bars in SINGULARITY DRIFT
      if (isDriftMode && state !== "MENU") {
        const deckW = outerRadius - innerRadius;
        const deckMid = (innerRadius + outerRadius) * 0.5;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, deckMid, 0, TWO_PI);
        ctx.lineWidth = deckW;
        ctx.strokeStyle = "rgba(8, 14, 28, 0.52)";
        ctx.stroke();
        // Brushed liquid-metal outer/inner guardrail rims
        ctx.lineWidth = 2.0;
        ctx.strokeStyle = "rgba(226, 232, 240, 0.42)";
        ctx.beginPath();
        ctx.arc(cx, cy, innerRadius - 6, 0, TWO_PI);
        ctx.moveTo(cx + outerRadius + 6, cy);
        ctx.arc(cx, cy, outerRadius + 6, 0, TWO_PI);
        ctx.stroke();
        // 18 bass-reactive embedded floor chevron light-bars
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.22 + audioBass * 0.34 + beatPulse * 0.16})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i < 18; i++) {
          const a = (i * TWO_PI) / 18 - bgTime * 0.25;
          const ca = Math.cos(a), sa = Math.sin(a);
          const aTip = a + 0.045;
          const ct = Math.cos(aTip), st = Math.sin(aTip);
          ctx.moveTo(cx + ca * (innerRadius + 8), cy + sa * (innerRadius + 8));
          ctx.lineTo(cx + ct * deckMid, cy + st * deckMid);
          ctx.lineTo(cx + ca * (outerRadius - 8), cy + sa * (outerRadius - 8));
        }
        ctx.stroke();
        // Periodic plasma discharge nodes along outer chrome rim
        ctx.fillStyle = audioBass > 0.45 ? "#fde047" : "#38bdf8";
        for (let i = 0; i < 8; i++) {
          const na = (i * TWO_PI) / 8 + bgTime * 0.15;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(na) * (outerRadius + 6), cy + Math.sin(na) * (outerRadius + 6), 2.8, 0, TWO_PI);
          ctx.fill();
        }
        ctx.restore();
      }
      // Seamless Morph Shockwave Ribbon when uncoiling / coiling between Orbit & Hyper Rail
      if (isDriftMode && driftMorph > 0.02 && driftMorph < 0.98) {
        const mAlpha = Math.sin(driftMorph * Math.PI);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = `rgba(226, 232, 240, ${mAlpha * 0.65})`;
        ctx.lineWidth = 8 + mAlpha * 18;
        ctx.beginPath();
        ctx.arc(cx, cy, (innerRadius + outerRadius) * 0.5, 0, TWO_PI);
        ctx.stroke();
        ctx.strokeStyle = `rgba(56, 189, 248, ${mAlpha * 0.85})`;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
      }
      drawRing(innerRadius, (player.lane === 0 || renderMode === "dual") && state === "PLAYING", sector);
      drawRing(outerRadius, (player.lane === 1 || renderMode === "dual") && state === "PLAYING", sector);
    }

    // --- Render TITAN SLAYER Boss Armor, Distinct Cyan/Emerald Railgun Beacon & Laser ---
    if (isTitanBattle() && state === "PLAYING") {
      ctx.save();
      const armorR = coreR + 13;
      for (let k = 0; k < 4; k++) {
        const a0 = titanShieldAngle + (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, armorR, a0, a0 + 0.85);
        ctx.lineWidth = 4;
        ctx.strokeStyle = titanHp / titanMaxHp < 0.35 ? "#ff244c" : "#f43f5e";
        ctx.shadowColor = "#f43f5e";
        ctx.shadowBlur = 14;
        ctx.stroke();
      }

      // Unmistakable ELECTRIC CYAN / EMERALD Railgun Target Zone
      const ready = titanCharge >= 100;
      const halfSpan = titanLockSpan * 0.5;
      const lx = cx + Math.cos(titanLockAngle) * innerRadius;
      const ly = cy + Math.sin(titanLockAngle) * innerRadius;
      const pulse = 0.5 + 0.5 * Math.sin(bgTime * 11);

      ctx.beginPath();
      ctx.arc(cx, cy, innerRadius, titanLockAngle - halfSpan, titanLockAngle + halfSpan);
      ctx.lineWidth = ready ? 11 : 4;
      ctx.lineCap = "butt";
      if (!ready) ctx.setLineDash([5, 6]);
      ctx.strokeStyle = ready ? "rgba(34, 211, 238, 0.88)" : "rgba(34, 211, 238, 0.32)";
      ctx.stroke();
      ctx.setLineDash([]);

      // Radial targeting end-brackets [   ] framing the Lock-On Zone
      for (const edgeA of [titanLockAngle - halfSpan, titanLockAngle + halfSpan]) {
        const bx1 = cx + Math.cos(edgeA) * (innerRadius - 10);
        const by1 = cy + Math.sin(edgeA) * (innerRadius - 10);
        const bx2 = cx + Math.cos(edgeA) * (innerRadius + 10);
        const by2 = cy + Math.sin(edgeA) * (innerRadius + 10);
        ctx.beginPath();
        ctx.moveTo(bx1, by1);
        ctx.lineTo(bx2, by2);
        ctx.lineWidth = ready ? 3.5 : 2;
        ctx.strokeStyle = ready ? "#4ade80" : "rgba(34, 211, 238, 0.5)";
        ctx.stroke();
      }

      if (ready) {
        // Pulsing Cyan-Emerald Crosshair Reticle
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(bgTime * 2.5);
        const retR = 13 + pulse * 4;
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, retR, 0, TWO_PI);
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const ca = (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ca) * (retR - 5), Math.sin(ca) * (retR - 5));
          ctx.lineTo(Math.cos(ca) * (retR + 5), Math.sin(ca) * (retR + 5));
          ctx.stroke();
        }
        ctx.restore();

        // Animated inward chevrons pointing straight into the Boss Core
        const dirX = (cx - lx) / innerRadius;
        const dirY = (cy - ly) / innerRadius;
        const perpX = -dirY;
        const perpY = dirX;
        for (let c = 0; c < 3; c++) {
          const t = ((bgTime * 1.9 + c / 3) % 1);
          const dist = 16 + t * (innerRadius - coreR - 22);
          const pxC = lx + dirX * dist;
          const pyC = ly + dirY * dist;
          ctx.beginPath();
          ctx.moveTo(pxC - dirX * 7 + perpX * 7, pyC - dirY * 7 + perpY * 7);
          ctx.lineTo(pxC, pyC);
          ctx.lineTo(pxC - dirX * 7 - perpX * 7, pyC - dirY * 7 - perpY * 7);
          ctx.lineWidth = 2.6;
          ctx.strokeStyle = `rgba(74, 222, 128, ${1 - t * 0.7})`;
          ctx.stroke();
        }

        // Crisp "⚡ FIRE" callout
        const labelX = cx + Math.cos(titanLockAngle) * (innerRadius + 22);
        const labelY = cy + Math.sin(titanLockAngle) * (innerRadius + 22);
        ctx.font = "900 10px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.strokeStyle = "rgba(0, 0, 0, 0.85)";
        ctx.lineWidth = 3;
        ctx.strokeText("⚡ FIRE", labelX, labelY);
        ctx.fillStyle = "#ecfeff";
        ctx.fillText("⚡ FIRE", labelX, labelY);
      }

      // Blinding Electric-Cyan & White Railgun Hyper-Laser on Fire!
      if (titanBeamTimer > 0) {
        const bAlpha = titanBeamTimer / 0.32;
        ctx.beginPath();
        ctx.moveTo(titanBeamFrom.x, titanBeamFrom.y);
        ctx.lineTo(cx, cy);
        ctx.lineWidth = 20 * bAlpha;
        ctx.strokeStyle = `rgba(34, 211, 238, ${bAlpha})`;
        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 26;
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 7 * bAlpha;
        ctx.strokeStyle = `rgba(255, 255, 255, ${bAlpha})`;
        ctx.stroke();
      }
      ctx.restore();
    }

    // --- Render CHROMA SHATTER Energy Walls (Retro-Industrial Dual-Rail Barriers & Anchor Clamps) ---
    for (const w of chromaWalls) {
      const col = CHROMA_COLORS[w.colorType];
      const rStart = innerRadius - 14;
      const rEnd = outerRadius + 14;
      const rMid = (innerRadius + outerRadius) * 0.5;
      const cosA = Math.cos(w.angle);
      const sinA = Math.sin(w.angle);
      const x1 = cx + cosA * rStart;
      const y1 = cy + sinA * rStart;
      const x2 = cx + cosA * rEnd;
      const y2 = cy + sinA * rEnd;
      const mx = cx + cosA * rMid;
      const my = cy + sinA * rMid;
      const alpha = w.active ? 1 : 0.4 + (1 - w.warmup / w.maxWarmup) * 0.45;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = "butt";

      // Armored gunmetal backing rail
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = w.active ? 13 : 7;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Primary energy rail
      ctx.strokeStyle = col.hex;
      ctx.lineWidth = w.active ? 8 : 4;
      if (w.colorType === 1) {
        ctx.setLineDash([12, 8]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);

      if (w.active) {
        ctx.strokeStyle = col.core;
        ctx.lineWidth = 2.6;
        if (w.colorType === 1) ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Machined metallic anchor clamps on innerRadius & outerRadius
      for (const ar of [innerRadius, outerRadius]) {
        ctx.save();
        ctx.translate(cx + cosA * ar, cy + sinA * ar);
        ctx.rotate(w.angle);
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.5;
        ctx.fillRect(-5, -9, 10, 18);
        ctx.strokeRect(-5, -9, 10, 18);
        ctx.fillStyle = col.core;
        ctx.fillRect(-2, -3, 4, 6);
        ctx.restore();
      }

      // Riveted metallic center medallion around shape glyph
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(mx, my, 12.5, 0, TWO_PI);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = col.core;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(mx, my, 9.6, 0, TWO_PI);
      ctx.stroke();
      ctx.fillStyle = "#cbd5e1";
      for (let b = 0; b < 4; b++) {
        const ba = b * Math.PI * 0.5 + w.angle;
        ctx.beginPath();
        ctx.arc(mx + Math.cos(ba) * 12.5, my + Math.sin(ba) * 12.5, 1.3, 0, TWO_PI);
        ctx.fill();
      }

      ctx.fillStyle = col.core;
      ctx.font = "900 12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(col.symbol, mx, my + 0.5);
      ctx.restore();
    }

    // --- Render ORBIT HUNTER Redesigned Cyber-Geometric Drone Constructs ---
    const hunterPx = cx + Math.cos(player.angle) * player.radius;
    const hunterPy = cy + Math.sin(player.angle) * player.radius;
    for (const d of drones) {
      const cfg = DRONE_CLASSES[d.type] || DRONE_CLASSES.scout;
      const dx = cx + Math.cos(d.angle) * laneRadius(d.lane);
      const dy = cy + Math.sin(d.angle) * laneRadius(d.lane);
      const s = playerSize * (d.type === "ace" ? 1.48 : d.type === "aegis" ? 1.32 : d.type === "spark" ? 0.82 : 1.16);
      const spin = bgTime * (d.type === "dasher" ? 4.2 : d.type === "ace" ? 2.4 : 2.0) + (d.phase || 0);

      // Siphon Drone live fuel-drain tether beam to player
      if (d.type === "siphon" && state === "PLAYING") {
        ctx.save();
        ctx.strokeStyle = "rgba(251, 113, 133, 0.35)";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -bgTime * 48;
        ctx.beginPath();
        ctx.moveTo(dx, dy);
        ctx.lineTo(hunterPx, hunterPy);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(dx, dy);

      // Soft additive core aura via cached glow sprite
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = d.isBounty ? 0.52 : 0.38;
      const dSpr = getGlowSprite(d.isBounty ? "#fde047" : cfg.color);
      const auraR = s * 2.1;
      ctx.drawImage(dSpr, -auraR, -auraR, auraR * 2, auraR * 2);
      ctx.restore();

      // Golden Bounty HVT Crosshair Ring
      if (d.isBounty) {
        ctx.save();
        ctx.rotate(-bgTime * 1.6);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.0;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, s * 1.72, 0, TWO_PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = "900 10px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fde047";
        ctx.fillText("★", 0, -s * 1.92);
        ctx.restore();
      }

      if (d.blinkWarn > 0) {
        ctx.globalAlpha = 0.4 + 0.55 * Math.abs(Math.sin(bgTime * 40));
      }

      const strokeCol = d.hitFlash > 0 ? "#ffffff" : d.hp === 1 && d.maxHp > 1 ? "#fb7185" : cfg.color;

      if (d.type === "ace") {
        // ACE INTERCEPTOR MINI-BOSS: Royal obsidian 6-point star construct + orbiting HP pips
        ctx.save();
        ctx.rotate(spin * 0.65);
        ctx.fillStyle = "#0b1120";
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * TWO_PI;
          const rad = k % 2 === 0 ? s * 1.32 : s * 0.68;
          if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 3 Orbiting HP Pips
        for (let p = 0; p < d.maxHp; p++) {
          const pa = -Math.PI / 2 + (p / d.maxHp) * TWO_PI + bgTime * 1.4;
          ctx.fillStyle = p < d.hp ? "#f43f5e" : "rgba(255,255,255,0.16)";
          ctx.beginPath();
          ctx.arc(Math.cos(pa) * s * 1.62, Math.sin(pa) * s * 1.62, 3.2, 0, TWO_PI);
          ctx.fill();
        }
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.36, 0, TWO_PI);
        ctx.fill();
      } else if (d.type === "dasher") {
        // PHANTOM: Dual counter-rotating gyroscopic phase rings + plasma diamond core
        ctx.save();
        ctx.rotate(spin);
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 1.25, s * 0.5, 0, 0, TWO_PI);
        ctx.stroke();
        ctx.rotate(-spin * 2.1);
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 1.15, s * 0.42, Math.PI / 2, 0, TWO_PI);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#f5d0fe";
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.45); ctx.lineTo(s * 0.45, 0); ctx.lineTo(0, s * 0.45); ctx.lineTo(-s * 0.45, 0);
        ctx.closePath();
        ctx.fill();
      } else if (d.type === "bomber") {
        // MORTAR: Rotating 3-petal industrial orb with glowing amber ordnance pods
        ctx.save();
        ctx.rotate(spin * 0.7);
        ctx.fillStyle = "#14111c";
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.66, 0, TWO_PI);
        ctx.fill();
        ctx.stroke();
        for (let k = 0; k < 3; k++) {
          const a = (k / 3) * TWO_PI;
          const px2 = Math.cos(a) * s * 0.92;
          const py2 = Math.sin(a) * s * 0.92;
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(px2, py2, s * 0.28, 0, TWO_PI);
          ctx.fill();
        }
        ctx.restore();
      } else if (d.type === "aegis") {
        // AEGIS: Hexagonal bastion with 3 orbiting armor plates when shielded
        ctx.save();
        ctx.rotate(spin * 0.45);
        ctx.fillStyle = "#0c1628";
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * TWO_PI;
          if (k === 0) ctx.moveTo(Math.cos(a) * s * 0.95, Math.sin(a) * s * 0.95);
          else ctx.lineTo(Math.cos(a) * s * 0.95, Math.sin(a) * s * 0.95);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (d.hp > 1) {
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 3.2;
          ctx.lineCap = "round";
          for (let k = 0; k < 3; k++) {
            const a = (k / 3) * TWO_PI;
            ctx.beginPath();
            ctx.arc(0, 0, s * 1.38, a - 0.45, a + 0.45);
            ctx.stroke();
          }
        }
        ctx.restore();
        ctx.fillStyle = d.hp > 1 ? "#38bdf8" : "#fb7185";
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.34, 0, TWO_PI);
        ctx.fill();
      } else if (d.type === "siphon") {
        // SIPHON: Pulsing crimson vortex hourglass construct
        ctx.save();
        ctx.rotate(spin * 0.9);
        ctx.fillStyle = "#200913";
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-s * 0.85, -s * 0.85);
        ctx.lineTo(s * 0.85, -s * 0.85);
        ctx.lineTo(-s * 0.85, s * 0.85);
        ctx.lineTo(s * 0.85, s * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#fda4af";
        ctx.beginPath();
        ctx.arc(0, 0, s * (0.28 + 0.08 * Math.sin(bgTime * 12)), 0, TWO_PI);
        ctx.fill();
      } else if (d.type === "splitter") {
        // SPLITTER: Twin bonded plasma cells orbiting each other
        ctx.save();
        ctx.rotate(spin * 1.2);
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-s * 0.58, 0);
        ctx.lineTo(s * 0.58, 0);
        ctx.stroke();
        for (const ox of [-s * 0.58, s * 0.58]) {
          ctx.fillStyle = strokeCol;
          ctx.beginPath();
          ctx.arc(ox, 0, s * 0.42, 0, TWO_PI);
          ctx.fill();
          ctx.fillStyle = "#ecfeff";
          ctx.beginPath();
          ctx.arc(ox, 0, s * 0.16, 0, TWO_PI);
          ctx.fill();
        }
        ctx.restore();
      } else if (d.type === "spark") {
        // MINI-SPARK: Fast glowing cyan shard
        ctx.save();
        ctx.rotate(spin * 1.8);
        ctx.fillStyle = strokeCol;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.9); ctx.lineTo(s * 0.7, 0); ctx.lineTo(0, s * 0.9); ctx.lineTo(-s * 0.7, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        // STRIDER (Scout): Sleek split-crescent cyber-prism orb
        ctx.save();
        ctx.rotate(spin * 0.85);
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(0, 0, s * 1.02, -0.85, 0.85); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, s * 1.02, Math.PI - 0.85, Math.PI + 0.85); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#081b16";
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.62); ctx.lineTo(s * 0.62, 0); ctx.lineTo(0, s * 0.62); ctx.lineTo(-s * 0.62, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ecfdf5";
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.22, 0, TWO_PI);
        ctx.fill();
      }
      ctx.restore();
    }

    // Armored Octagonal Proximity Mines (with contact horns & tactical arming diode)
    for (const m of mines) {
      const mx = cx + Math.cos(m.angle) * laneRadius(m.lane);
      const my = cy + Math.sin(m.angle) * laneRadius(m.lane);
      const arming = m.armTimer > 0;
      const mr = playerSize * (0.78 + Math.sin(m.pulse) * 0.08);
      ctx.save();
      ctx.translate(mx, my);
      unsquashInOrbitCam();
      if (arming) ctx.globalAlpha = 0.52;
      ctx.rotate(bgTime * 1.4 + m.angle);
      // 6 beveled metallic contact horns
      ctx.fillStyle = "#334155";
      ctx.strokeStyle = arming ? "#fde047" : "#94a3b8";
      ctx.lineWidth = 1.2;
      for (let k = 0; k < 6; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(mr * 0.65, -2.2);
        ctx.lineTo(mr * 1.55, -1.0);
        ctx.lineTo(mr * 1.55, 1.0);
        ctx.lineTo(mr * 0.65, 2.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Octagonal armored dark-steel casing
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let s = 0; s < 8; s++) {
        const sa = (s * TWO_PI) / 8 + Math.PI / 8;
        const px = Math.cos(sa) * mr;
        const py = Math.sin(sa) * mr;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Inner steel bevel ring
      ctx.strokeStyle = arming ? "#fbbf24" : "#94a3b8";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, mr * 0.62, 0, TWO_PI);
      ctx.stroke();
      // Pulsing tactical arming LED
      const blink = Math.sin(m.pulse * 2.4) > 0;
      ctx.fillStyle = blink ? "#ffe4e6" : arming ? "#fde047" : "#f43f5e";
      ctx.beginPath();
      ctx.arc(0, 0, mr * 0.36, 0, TWO_PI);
      ctx.fill();
      ctx.restore();
    }

    // Draw Warp Gates
    for (const g of warpGates) {
      const gx = cx + Math.cos(g.angle) * laneRadius(g.lane);
      const gy = cy + Math.sin(g.angle) * laneRadius(g.lane);
      const gr = playerSize * (1.2 + Math.sin(g.pulse) * 0.16);
      ctx.save();
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, TWO_PI);
      ctx.stroke();
      ctx.strokeStyle = "#e879f9";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(gx, gy, gr * 0.55, g.pulse, g.pulse + Math.PI * 1.3);
      ctx.stroke();
      ctx.restore();
    }

    // Draw Boss Orbs
    for (const b of bossOrbs) {
      const bx = cx + Math.cos(b.angle) * laneRadius(b.lane);
      const by = cy + Math.sin(b.angle) * laneRadius(b.lane);
      const br = playerSize * (1.25 + Math.sin(b.pulse) * 0.2);
      ctx.save();
      const bSpr = getGlowSprite("#f43f5e");
      ctx.globalAlpha = 0.5;
      ctx.drawImage(bSpr, bx - br * 2.1, by - br * 2.1, br * 4.2, br * 4.2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, TWO_PI);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(bx, by, br * 0.45, 0, TWO_PI);
      ctx.fill();
      ctx.restore();
    }

    // Draw Gold Orbs & Special 5x Super Orbs
    for (const o of orbs) {
      const ox = cx + Math.cos(o.angle) * o.radius;
      const oy = cy + Math.sin(o.angle) * o.radius;
      if (o.isSuper) {
        const sr = playerSize * (1.32 + Math.sin(o.pulse * 1.2) * 0.16);
        ctx.save();
        ctx.translate(ox, oy);
        // Additive prism-gold radiant aura via cached sprite
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.72;
        const sAuraR = sr * 2.2;
        ctx.drawImage(getGlowSprite("#fde047"), -sAuraR, -sAuraR, sAuraR * 2, sAuraR * 2);
        ctx.restore();

        // Rotating 4-point starburst + outer energy halo
        ctx.save();
        ctx.rotate(bgTime * 2.2);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, sr * 1.28, 0, TWO_PI);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4;
          const rad = k % 2 === 0 ? sr * 1.05 : sr * 0.48;
          if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, sr * 0.38, 0, TWO_PI);
        ctx.fill();
        ctx.font = "900 10px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.strokeStyle = "rgba(0,0,0,0.85)";
        ctx.lineWidth = 3;
        ctx.strokeText("5×", 0, -sr * 1.48);
        ctx.fillStyle = "#fef08a";
        ctx.fillText("5×", 0, -sr * 1.48);
        ctx.restore();
      } else {
        const glowR = playerSize * (0.95 + Math.sin(o.pulse) * 0.18);
        const oCol = o.chainId ? "#fde047" : "#fbbf24";
        const oSpr = getGlowSprite(oCol);
        ctx.save();
        ctx.globalAlpha = 0.52;
        ctx.drawImage(oSpr, ox - glowR * 1.6, oy - glowR * 1.6, glowR * 3.2, glowR * 3.2);
        ctx.globalAlpha = 1;
        ctx.fillStyle = oCol;
        ctx.beginPath();
        ctx.arc(ox, oy, glowR * 0.72, 0, TWO_PI);
        ctx.fill();
        ctx.fillStyle = "#fef9c3";
        ctx.beginPath();
        ctx.arc(ox, oy, glowR * 0.34, 0, TWO_PI);
        ctx.fill();
        ctx.restore();
      }
    }

    // Draw Power-Ups
    for (const p of powerups) {
      const meta = POWERUP_META[p.type];
      const r = laneRadius(p.lane);
      const ux = cx + Math.cos(p.angle) * r;
      const uy = cy + Math.sin(p.angle) * r;
      const pr = playerSize * (1.15 + Math.sin(p.pulse) * 0.14);
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.drawImage(getGlowSprite(meta.color), ux - pr * 1.9, uy - pr * 1.9, pr * 3.8, pr * 3.8);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(8, 15, 30, 0.9)";
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(ux, uy, pr, 0, TWO_PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = meta.color;
      ctx.font = `900 ${Math.round(pr * 1.05)}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(meta.symbol, ux, uy + 0.5);
      ctx.restore();
    }

    // Draw Orbit, Phantom, Hopper & Splitter Blades (Retro-Industrial Plasma Rail-Blades)
    for (const h of hazards) {
      const r = laneRadius(h.lane);
      const startA = h.angle - h.arcSpan / 2;
      const endA = h.angle + h.arcSpan / 2;
      ctx.save();
      ctx.lineCap = "butt";
      if (!h.active) {
        const prog = 1 - h.warmup / h.maxWarmup;
        ctx.beginPath();
        ctx.arc(cx, cy, r, startA, endA);
        ctx.lineWidth = 3 + prog * 5;
        ctx.strokeStyle = `rgba(251, 113, 133, ${0.2 + prog * 0.4})`;
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
        // Small target bracket ticks at ends
        ctx.strokeStyle = `rgba(203, 213, 225, ${0.35 + prog * 0.45})`;
        ctx.lineWidth = 1.6;
        for (const ea of [startA, endA]) {
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ea) * (r - 6), cy + Math.sin(ea) * (r - 6));
          ctx.lineTo(cx + Math.cos(ea) * (r + 6), cy + Math.sin(ea) * (r + 6));
          ctx.stroke();
        }
      } else if (h.phasedOut) {
        // Crisp CRT holographic wireframe dashed outline
        ctx.beginPath();
        ctx.arc(cx, cy, r - 4, startA, endA);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = "rgba(232, 121, 249, 0.42)";
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r + 4, startA, endA);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        const titanRed = isTitanBattle() && overdriveTimer <= 0 && !h.isPhantom;
        const hCol = titanRed
          ? "#ff244c"
          : overdriveTimer > 0
          ? "#f59e0b"
          : h.isPhantom
          ? "#e879f9"
          : h.isHopper
          ? (h.hopWarn && Math.floor(bgTime * 16) % 2 === 0 ? "#fde047" : "#fb923c")
          : h.isSplitter
          ? "#f472b6"
          : sector.hazard;
        const hGlow = titanRed
          ? "rgba(225, 29, 72, 0.32)"
          : overdriveTimer > 0
          ? "rgba(251, 191, 36, 0.3)"
          : h.isPhantom
          ? "rgba(192, 38, 211, 0.32)"
          : h.isHopper
          ? "rgba(251, 146, 60, 0.34)"
          : h.isSplitter
          ? "rgba(244, 114, 182, 0.34)"
          : `rgba(${sector.hazardRgb || "244, 63, 94"}, 0.32)`;
        const baseW = Math.max(10, playerSize * 1.06);

        // Layer 1: Outer plasma glow halo
        ctx.beginPath();
        ctx.arc(cx, cy, r, startA, endA);
        ctx.lineWidth = baseW + 6;
        ctx.strokeStyle = hGlow;
        ctx.stroke();

        // Layer 2: Dark gunmetal armored backing
        ctx.beginPath();
        ctx.arc(cx, cy, r, startA, endA);
        ctx.lineWidth = baseW + 2;
        ctx.strokeStyle = "#0f172a";
        ctx.stroke();

        // Layer 3: Recessed glowing plasma channel
        ctx.beginPath();
        ctx.arc(cx, cy, r, startA, endA);
        ctx.lineWidth = baseW * 0.58;
        ctx.strokeStyle = hCol;
        ctx.stroke();

        // Layer 4: Crisp specular filament core
        ctx.beginPath();
        ctx.arc(cx, cy, r, startA, endA);
        ctx.lineWidth = 2;
        ctx.strokeStyle = titanRed ? "#ffe4e6" : sector.hazardCore;
        ctx.stroke();

        // Flush, track-mounted 3D curved plasma gate in 3rd-person (aligned cleanly along the rail!)
        if (orbitCam3D > 0.01 && state !== "MENU" && state !== "VICTORY_ANIM" && state !== "VICTORY") {
          const ocH = getOrbitCamParams();
          const hOffX = ocH.upX * 6.5 * ocH.e;
          const hOffY = ocH.upY * 6.5 * ocH.e;
          // Solid dark-gunmetal barrier wall mid-layer bridging track base to top cap
          ctx.beginPath();
          ctx.arc(cx + hOffX * 0.5, cy + hOffY * 0.5, r, startA, endA);
          ctx.lineWidth = baseW * 0.9;
          ctx.strokeStyle = "#0f172a";
          ctx.stroke();
          // Twin radial steel end-posts aligned to the ring
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          for (const ea of [startA, endA]) {
            const bx = cx + Math.cos(ea) * r;
            const by = cy + Math.sin(ea) * r;
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + hOffX, by + hOffY);
          }
          ctx.stroke();
          // Flush glowing plasma top-edge strip + specular filament
          ctx.beginPath();
          ctx.arc(cx + hOffX, cy + hOffY, r, startA, endA);
          ctx.lineWidth = baseW * 0.64;
          ctx.strokeStyle = "#0f172a";
          ctx.stroke();
          ctx.lineWidth = baseW * 0.4;
          ctx.strokeStyle = hCol;
          ctx.stroke();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = titanRed ? "#ffe4e6" : "#ffffff";
          ctx.stroke();
        }

        // Perpendicular steel end-cap emitter clamps at startA and endA
        const capHalf = baseW * 0.62;
        for (const ea of [startA, endA]) {
          ctx.save();
          ctx.translate(cx + Math.cos(ea) * r, cy + Math.sin(ea) * r);
          ctx.rotate(ea);
          ctx.fillStyle = "#334155";
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.2;
          ctx.fillRect(-capHalf, -3, capHalf * 2, 6);
          ctx.strokeRect(-capHalf, -3, capHalf * 2, 6);
          ctx.restore();
        }

        // Hopper directional chevron toward opposite ring during hop warning
        if (h.isHopper && h.hopWarn) {
          const dir = h.lane === 0 ? 1 : -1;
          const mx = cx + Math.cos(h.angle) * (r + dir * (baseW * 0.95));
          const my = cy + Math.sin(h.angle) * (r + dir * (baseW * 0.95));
          ctx.save();
          ctx.translate(mx, my);
          ctx.rotate(h.angle + (dir > 0 ? 0 : Math.PI));
          ctx.fillStyle = "#fde047";
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(6, 0); ctx.lineTo(-3, -5); ctx.lineTo(-3, 5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Splitter central fracture-seam notch with twin metallic collar rivets
        if (h.isSplitter) {
          ctx.save();
          ctx.translate(cx + Math.cos(h.angle) * r, cy + Math.sin(h.angle) * r);
          ctx.rotate(h.angle);
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(-capHalf - 1, -2.5, (capHalf + 1) * 2, 5);
          ctx.strokeStyle = "#f9a8d4";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(-capHalf, 0);
          ctx.lineTo(capHalf, 0);
          ctx.stroke();
          ctx.fillStyle = "#cbd5e1";
          ctx.beginPath();
          ctx.arc(-capHalf * 0.65, -3.5, 1.4, 0, TWO_PI);
          ctx.arc(capHalf * 0.65, 3.5, 1.4, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }

        if (titanRed) {
          ctx.fillStyle = "#ffe4e6";
          const teeth = Math.max(3, Math.round(h.arcSpan / 0.16));
          for (let t = 0; t < teeth; t++) {
            const ta = startA + ((t + 0.5) / teeth) * h.arcSpan;
            const tx1 = cx + Math.cos(ta) * (r + 9);
            const ty1 = cy + Math.sin(ta) * (r + 9);
            const tx2 = cx + Math.cos(ta - 0.04) * (r + 2);
            const ty2 = cy + Math.sin(ta - 0.04) * (r + 2);
            const tx3 = cx + Math.cos(ta + 0.04) * (r + 2);
            const ty3 = cy + Math.sin(ta + 0.04) * (r + 2);
            ctx.beginPath();
            ctx.moveTo(tx1, ty1);
            ctx.lineTo(tx2, ty2);
            ctx.lineTo(tx3, ty3);
            ctx.closePath();
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    renderOrbitalHazards();

    // Draw Timed Mirror Echo Clone with diegetic countdown halo (blinks in final 2 seconds)
    if (state === "PLAYING" && echoTimer > 0) {
      const echoAngle = normalizeAngle(player.angle + Math.PI);
      const echoRadius = laneRadius(player.lane === 0 ? 1 : 0);
      const ex = cx + Math.cos(echoAngle) * echoRadius;
      const ey = cy + Math.sin(echoAngle) * echoRadius;
      const echoPct = Math.max(0, Math.min(1, echoTimer / getPowerupDuration("echo")));
      const echoAlpha = echoTimer < 2.0 ? (Math.floor(echoTimer * 10) % 2 === 0 ? 0.28 : 0.78) : 0.68;
      drawPlayerShape(ex, ey, "#e879f9", "#fae8ff", echoAlpha, echoAngle);
      ctx.save();
      ctx.beginPath();
      ctx.arc(ex, ey, playerSize * 1.65, -Math.PI / 2, -Math.PI / 2 + TWO_PI * echoPct);
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.strokeStyle = echoTimer < 2.0 ? "#fde047" : "#f0abfc";
      ctx.shadowColor = echoTimer < 2.0 ? "#fde047" : "#e879f9";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.restore();
    }

    // Draw Player (and Twin Orb + Tether in Dual-Core!)
    if (state !== "GAME_OVER" && state !== "VICTORY_ANIM" && !(state === "MENU" && introAnim.active)) {
      const skinColor = getSkinColor(sector);
      const px = cx + Math.cos(player.angle) * player.radius;
      const py = cy + Math.sin(player.angle) * player.radius;
      const activeOrbCol = renderMode === "chroma" ? CHROMA_COLORS[player.lane].hex : skinColor;

      // Grounded 3D contact shadow under player orb when in 3rd-person chase view
      const ocP = hasOrbitCam ? getOrbitCamParams() : null;
      if (ocP) {
        ctx.save();
        ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
        ctx.beginPath();
        ctx.arc(px, py, playerSize * 1.25, 0, TWO_PI);
        ctx.fill();
        ctx.strokeStyle = `rgba(${sector.accentRgb}, 0.35)`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(px, py, playerSize * 1.45, 0, TWO_PI);
        ctx.stroke();
        ctx.restore();
      }

      // Dual-Core glowing tether + tapered twin plasma ribbon
      if (renderMode === "dual") {
        const twinAngle = normalizeAngle(player.angle + Math.PI);
        const tx = cx + Math.cos(twinAngle) * player.twinRadius;
        const ty = cy + Math.sin(twinAngle) * player.twinRadius;

        ctx.save();
        ctx.strokeStyle = `rgba(${sector.accentRgb}, 0.36)`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.restore();

        if (player.twinTrail.length > 1) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.lineCap = "round";
          for (let i = 1; i < player.twinTrail.length; i++) {
            const prev = player.twinTrail[i - 1];
            const curr = player.twinTrail[i];
            const ratio = i / player.twinTrail.length;
            ctx.globalAlpha = curr.alpha * ratio * 0.52;
            ctx.strokeStyle = "#e879f9";
            ctx.lineWidth = Math.max(1.2, playerSize * 1.45 * ratio);
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
          ctx.restore();
        }
        drawPlayerShape(tx, ty, "#e879f9", "#fae8ff", 1, twinAngle);
      }

      // Smooth tapered plasma ribbon trail
      if (player.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < player.trail.length; i++) {
          const prev = player.trail[i - 1];
          const curr = player.trail[i];
          const ratio = i / player.trail.length;
          ctx.globalAlpha = curr.alpha * ratio * 0.56;
          ctx.strokeStyle =
            equippedSkin === "prism" || overdriveTimer > 0
              ? `hsl(${curr.hue}, 94%, 66%)`
              : activeOrbCol;
          ctx.lineWidth = Math.max(1.2, playerSize * 1.55 * ratio);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (magnetTimer > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, playerSize * (hasShield ? 1.95 : 1.75), 0, TWO_PI);
        ctx.strokeStyle = "rgba(74, 222, 128, 0.28)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 5]);
        ctx.stroke();
        ctx.restore();
      }

      if (hasShield) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, playerSize * 1.5, 0, TWO_PI);
        ctx.strokeStyle = "rgba(45, 212, 191, 0.72)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();
      }

      const blinkHide = invulnTimer > 0 && Math.floor(invulnTimer * 18) % 2 === 0;
      if (!blinkHide) {
        const drawCol = activeOrbCol;
        const drawCore = renderMode === "chroma" ? CHROMA_COLORS[player.lane].core : sector.playerCore;
        if (ocP) {
          const hoverH = 18 * ocP.e;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(-ocP.rot);
          ctx.scale(1, ocP.scaleX / ocP.scaleY);
          // Translucent vertical hover-thruster glow column
          ctx.fillStyle = `rgba(${sector.accentRgb}, 0.25)`;
          ctx.beginPath();
          ctx.moveTo(-playerSize * 0.55, -hoverH + 4);
          ctx.lineTo(playerSize * 0.55, -hoverH + 4);
          ctx.lineTo(playerSize * 0.9, 0);
          ctx.lineTo(-playerSize * 0.9, 0);
          ctx.closePath();
          ctx.fill();
          // 3D dark-gunmetal under-hull keel (or Liquid-Chrome Singularity Beetle in Drift mode!)
          const screenHeading = player.angle + ocP.rot;
          if (isDriftMode) {
            const flareAmt = Math.min(1, audioBass * 0.65 + (dashPhaseTimer > 0 ? 0.5 : 0) + (driftMorph > 0.02 && driftMorph < 0.98 ? 0.85 : 0));
            const orbitBeetleHeading = player.direction > 0 ? -Math.PI / 2 : Math.PI / 2;
            drawSingularityBeetle(0, -hoverH, orbitBeetleHeading, 1.12, 0, flareAmt);
          } else {
            drawPlayerShape(0, -hoverH + 5 * ocP.e, "#0f172a", "#475569", 0.95, screenHeading, 1.05);
            drawPlayerShape(0, -hoverH, drawCol, drawCore, 1, screenHeading, 1.05);
          }
          if (renderMode === "chroma") {
            ctx.font = "900 11px system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#070b14";
            ctx.fillText(CHROMA_COLORS[player.lane].symbol, 0, -hoverH + 0.5);
          }
          ctx.restore();
        } else {
          drawPlayerShape(px, py, drawCol, drawCore, 1);
          if (renderMode === "chroma") {
            ctx.save();
            ctx.font = "900 11px system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#070b14";
            ctx.fillText(CHROMA_COLORS[player.lane].symbol, px, py + 0.5);
            ctx.restore();
          }
        }
      }
    }

    // --- Landing Page Intro: Big Core -> Orb Rips It In Half -> Cracking -> Full-Screen Explosion ---
    if (state === "MENU" && introAnim.active) {
      const p = Math.min(1, introAnim.t / introAnim.duration);
      const slashAng = -Math.PI / 5;
      const bigR = innerRadius * 0.86 * Math.min(1, 0.35 + (p / 0.24) * 0.65);

      if (!introAnim.exploded) {
        // Glowing molten plasma leak between the two ripped halves
        if (introAnim.splitGap > 0.5) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(slashAng);
          ctx.globalCompositeOperation = "lighter";
          const seamGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, bigR * 1.45);
          seamGrad.addColorStop(0, "#ffffff");
          seamGrad.addColorStop(0.35, "rgba(253, 224, 71, 0.9)");
          seamGrad.addColorStop(0.7, "rgba(56, 189, 248, 0.45)");
          seamGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = seamGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, bigR * 1.35, Math.max(4, introAnim.splitGap * 0.9), 0, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }

        // Render Big Core as two separating clipped halves
        const shakeAmt = introAnim.crackProg * 7.5;
        for (const side of [-1, 1]) {
          ctx.save();
          const nx = -Math.sin(slashAng) * side * introAnim.splitGap;
          const ny = Math.cos(slashAng) * side * introAnim.splitGap;
          ctx.translate(cx + nx + (Math.random() - 0.5) * shakeAmt, cy + ny + (Math.random() - 0.5) * shakeAmt);
          ctx.rotate(slashAng);
          ctx.beginPath();
          if (side < 0) ctx.rect(-bigR * 1.8, -bigR * 1.8, bigR * 3.6, bigR * 1.8);
          else ctx.rect(-bigR * 1.8, 0, bigR * 3.6, bigR * 1.8);
          ctx.clip();

          const bGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, bigR);
          bGrad.addColorStop(0, "#ffffff");
          bGrad.addColorStop(0.35, "#38bdf8");
          bGrad.addColorStop(0.75, "#1e1b4b");
          bGrad.addColorStop(1, "#050b16");
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.arc(0, 0, bigR, 0, TWO_PI);
          ctx.fill();
          ctx.lineWidth = 3.2;
          ctx.strokeStyle = "#7dd3fc";
          ctx.stroke();

          // Inner turbine rings
          ctx.save();
          ctx.rotate(coreRot * 0.8);
          ctx.strokeStyle = "rgba(125, 211, 252, 0.72)";
          ctx.lineWidth = 2.4;
          for (let k = 0; k < 3; k++) {
            const a0 = (k * TWO_PI) / 3;
            ctx.beginPath();
            ctx.arc(0, 0, bigR * 0.66, a0, a0 + 1.05);
            ctx.stroke();
          }
          ctx.restore();

          // Spreading glowing fracture cracks across each half
          if (introAnim.crackProg > 0.02) {
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            ctx.lineCap = "round";
            const rays = 4;
            for (let r = 0; r < rays; r++) {
              const baseA = side < 0 ? -0.35 - r * 0.75 : 0.35 + r * 0.75;
              const len = bigR * (0.25 + introAnim.crackProg * 0.85);
              ctx.strokeStyle = "#fde047";
              ctx.lineWidth = 2.6 + introAnim.crackProg * 2.2;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(Math.cos(baseA) * len * 0.48, Math.sin(baseA) * len * 0.48);
              ctx.lineTo(Math.cos(baseA + 0.16) * len * 0.78, Math.sin(baseA + 0.16) * len * 0.78);
              ctx.lineTo(Math.cos(baseA - 0.08) * len, Math.sin(baseA - 0.08) * len);
              ctx.stroke();
              ctx.strokeStyle = "#ffffff";
              ctx.lineWidth = 1.2;
              ctx.stroke();
            }
            ctx.restore();
          }
          ctx.restore();
        }
      }

      // Blazing Plasma Slash Ribbon Trail from the ripping Orb
      if (introAnim.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < introAnim.trail.length; i++) {
          const prev = introAnim.trail[i - 1];
          const curr = introAnim.trail[i];
          const ratio = i / introAnim.trail.length;
          ctx.globalAlpha = curr.alpha * ratio * 0.85;
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = Math.max(2, playerSize * 2.1 * ratio);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = Math.max(1, playerSize * 0.75 * ratio);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Blinding anime fracture light beams erupting from the cracking Big Core before explosion
      if (!introAnim.exploded && introAnim.crackProg > 0.25) {
        const rayAlpha = (introAnim.crackProg - 0.25) / 0.75;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalCompositeOperation = "lighter";
        const beamLen = Math.max(width, height) * (0.28 + rayAlpha * 0.55);
        const spread = 0.035 + rayAlpha * 0.045;
        const grad = ctx.createRadialGradient(0, 0, 6, 0, 0, beamLen);
        grad.addColorStop(0, `rgba(255, 255, 255, ${rayAlpha * 0.85})`);
        grad.addColorStop(0.35, `rgba(253, 224, 71, ${rayAlpha * 0.45})`);
        for (let r = 0; r < 8; r++) {
          const a = (r / 8) * TWO_PI + slashAng + Math.sin(bgTime * 4 + r) * 0.04;
          grad.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a - spread) * beamLen, Math.sin(a - spread) * beamLen);
          ctx.lineTo(Math.cos(a + spread) * beamLen, Math.sin(a + spread) * beamLen);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      if (introAnim.orbAlpha > 0.02) {
        const introSkinCol = getSkinColor(sector);
        const aimAng = Math.atan2(cy - introAnim.orbY, cx - introAnim.orbX) - Math.PI / 2;
        drawPlayerShape(introAnim.orbX, introAnim.orbY, introSkinCol, sector.playerCore, introAnim.orbAlpha, aimAng, introAnim.orbScale);
      }
    }
      } // end 2D circular arena
    } // end else (non-rail arena)

    // --- Level Complete Finisher: 3D Orbit Leap + Massive Core-Cracking Hyper-Laser -> Center Dive / Rail Exit ---
    if (state === "VICTORY_ANIM" && victoryAnim.active) {
      const t = victoryAnim.t;
      const jumpEnd = victoryAnim.duration * 0.27;
      const beamEnd = victoryAnim.duration * 0.62;
      const vtx = victoryAnim.isRail ? victoryAnim.coreX : cx;
      const vty = victoryAnim.isRail ? victoryAnim.coreY : cy;
      const vCoreR = victoryAnim.isRail
        ? getRailMetrics().coreR
        : innerRadius * 0.34 + corePulse * 6 + beatPulse * 4.2 + audioBass * 3.5;
      const aimAngle =
        t < beamEnd
          ? Math.atan2(vty - victoryAnim.py, vtx - victoryAnim.px)
          : Math.atan2(vty - victoryAnim.diveStartY, vtx - victoryAnim.diveStartX);

      // 3D Perspective Shadow, Launch Ripple & Luminous Parabolic Leap Ribbon on the orbit track
      if (victoryAnim.lift > 2) {
        const depthRatio = Math.min(1, victoryAnim.lift / 88);
        ctx.save();
        // Dark 3D elevation shadow on the orbit track
        ctx.fillStyle = "rgba(0, 0, 0, 0.64)";
        ctx.beginPath();
        ctx.ellipse(
          victoryAnim.anchorX,
          victoryAnim.anchorY,
          playerSize * (1.5 - depthRatio * 0.45),
          playerSize * 0.58,
          0,
          0,
          TWO_PI
        );
        ctx.fill();
        // Glowing launch shockwave rings left behind on the orbit track
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = victoryAnim.color;
        ctx.globalAlpha = 0.65 * (1 - depthRatio * 0.35);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(
          victoryAnim.anchorX,
          victoryAnim.anchorY,
          playerSize * (1.8 + depthRatio * 1.35),
          playerSize * (0.72 + depthRatio * 0.48),
          0,
          0,
          TWO_PI
        );
        ctx.stroke();
        ctx.strokeStyle = "#fde047";
        ctx.globalAlpha = 0.45 * (1 - depthRatio * 0.4);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(
          victoryAnim.anchorX,
          victoryAnim.anchorY,
          playerSize * (1.2 + depthRatio * 0.85),
          playerSize * (0.48 + depthRatio * 0.3),
          0,
          0,
          TWO_PI
        );
        ctx.stroke();

        // Curved 3D launch ribbon trail connecting track to airborne orb
        if (t < beamEnd && victoryAnim.leapTrail.length > 2) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (let i = 1; i < victoryAnim.leapTrail.length; i++) {
            const prev = victoryAnim.leapTrail[i - 1];
            const curr = victoryAnim.leapTrail[i];
            const u = i / victoryAnim.leapTrail.length;
            ctx.globalAlpha = u * 0.55 * (t < jumpEnd ? 1 : Math.max(0, 1 - (t - jumpEnd) * 1.4));
            ctx.strokeStyle = victoryAnim.color;
            ctx.lineWidth = Math.max(1.5, playerSize * 0.9 * u);
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Visible Core Cracking, Glowing Magma Fault Lines & Pressurized Plasma Vents (zero triangles!)
      if (t >= jumpEnd && !victoryAnim.exploded && victoryAnim.crackProg > 0.02) {
        const cp = victoryAnim.crackProg;
        ctx.save();
        ctx.translate(vtx, vty);
        ctx.globalCompositeOperation = "lighter";
        // Swelling incandescent core overload aura
        const overloadR = vCoreR * (1.6 + cp * 1.9);
        const overloadGrad = ctx.createRadialGradient(0, 0, vCoreR * 0.15, 0, 0, overloadR);
        overloadGrad.addColorStop(0, `rgba(255, 255, 255, ${0.4 + cp * 0.58})`);
        overloadGrad.addColorStop(0.45, `rgba(253, 224, 71, ${0.25 + cp * 0.52})`);
        overloadGrad.addColorStop(0.8, `rgba(249, 115, 22, ${cp * 0.32})`);
        overloadGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = overloadGrad;
        ctx.beginPath();
        ctx.arc(0, 0, overloadR, 0, TWO_PI);
        ctx.fill();

        // Branching jagged fracture fissures splitting across the core surface
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (const f of victoryAnim.faults) {
          const len = vCoreR * f.lenScale * (0.35 + cp * 0.95);
          const x1 = Math.cos(f.angle) * len * 0.42;
          const y1 = Math.sin(f.angle) * len * 0.42;
          const x2 = Math.cos(f.angle + f.bend1) * len * 0.76;
          const y2 = Math.sin(f.angle + f.bend1) * len * 0.76;
          const x3 = Math.cos(f.angle + f.bend2) * len;
          const y3 = Math.sin(f.angle + f.bend2) * len;
          const bx = x2 + Math.cos(f.angle + f.branchAngle) * len * 0.36;
          const by = y2 + Math.sin(f.angle + f.branchAngle) * len * 0.36;

          // Outer fiery magma crack glow
          ctx.strokeStyle = "rgba(249, 115, 22, 0.55)";
          ctx.lineWidth = 8.2 + cp * 6.4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineTo(x3, y3);
          ctx.moveTo(x2, y2);
          ctx.lineTo(bx, by);
          ctx.stroke();

          ctx.strokeStyle = "#f97316";
          ctx.lineWidth = 4.2 + cp * 5.2;
          ctx.stroke();

          // Molten gold fissure core
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.4 + cp * 2.8;
          ctx.stroke();

          // White-hot fracture center
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.2 + cp * 1.5;
          ctx.stroke();

          // Rounded pressurized plasma vent jet erupting out of the crack
          if (cp > 0.22) {
            const jetLen = vCoreR * (0.45 + (cp - 0.22) * 2.1);
            const jx = Math.cos(f.angle + f.bend2) * (len + jetLen);
            const jy = Math.sin(f.angle + f.bend2) * (len + jetLen);
            const jetGrad = ctx.createLinearGradient(x3, y3, jx, jy);
            jetGrad.addColorStop(0, `rgba(255, 255, 255, ${cp * 0.92})`);
            jetGrad.addColorStop(0.4, `rgba(253, 224, 71, ${cp * 0.65})`);
            jetGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
            ctx.strokeStyle = jetGrad;
            ctx.lineWidth = 2.8 + cp * 3.8;
            ctx.beginPath();
            ctx.moveTo(x3, y3);
            ctx.lineTo(jx, jy);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Tumbling Cracked Core Debris Shards blasting outward after Core Supernova!
      if (victoryAnim.exploded && victoryAnim.shards.length > 0) {
        ctx.save();
        for (const sh of victoryAnim.shards) {
          if (sh.life <= 0) continue;
          const a = Math.min(1, sh.life / (sh.maxLife * 0.75));
          ctx.save();
          ctx.translate(sh.x, sh.y);
          ctx.rotate(sh.rot);
          ctx.globalAlpha = a;
          ctx.fillStyle = "#0f172a";
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let k = 0; k < sh.sides; k++) {
            const ang = (k / sh.sides) * TWO_PI;
            const rad = sh.size * (k % 2 === 0 ? 1.0 : 0.68);
            if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Glowing magma core edge
          ctx.fillStyle = "rgba(253, 224, 71, 0.55)";
          ctx.beginPath();
          ctx.arc(0, 0, sh.size * 0.28, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      // Massive Multi-Layered Hyper-Laser Cannon + Spiraling Double Helix (starts cleanly in front of orb!)
      if (t >= jumpEnd && t < beamEnd) {
        const bp = (t - jumpEnd) / (beamEnd - jumpEnd);
        const pulse = 1 + Math.sin(t * 64) * 0.16;
        const muzzleOffset = playerSize * victoryAnim.scale * 1.18;
        const sx = victoryAnim.px + Math.cos(aimAngle) * muzzleOffset;
        const sy = victoryAnim.py + Math.sin(aimAngle) * muzzleOffset;
        const dx = vtx - sx;
        const dy = vty - sy;
        const bLen = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / bLen;
        const ny = dx / bLen;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        const vSkin = victoryAnim.skin || equippedSkin || "default";
        if (vSkin === "comet") {
          // COMET: Solar Meteor Barrage — blazing molten core + 3 sweeping flame ribbons + racing embers
          ctx.strokeStyle = "#fb923c";
          ctx.shadowColor = "#f97316";
          ctx.shadowBlur = 34;
          ctx.lineWidth = (30 + bp * 18) * pulse;
          ctx.globalAlpha = 0.62;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = (14 + bp * 9) * pulse;
          ctx.globalAlpha = 0.96;
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = (6 + bp * 4) * pulse;
          ctx.globalAlpha = 1;
          ctx.stroke();
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = k === 0 ? "#ffffff" : k === 1 ? "#fde047" : "#fb923c";
            ctx.lineWidth = k === 0 ? 2.4 : 3.2;
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            for (let s = 0; s <= 24; s++) {
              const u = s / 24;
              const wave = Math.sin(u * 12 - t * 38 + k * 2.1) * (16 + bp * 9) * Math.sin(u * Math.PI);
              const bx = sx + dx * u + nx * wave;
              const by = sy + dy * u + ny * wave;
              if (s === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
            }
            ctx.stroke();
          }
          ctx.fillStyle = "#fef08a";
          for (let e = 0; e < 7; e++) {
            const u = (e / 7 + t * 3.1) % 1;
            const ex = sx + dx * u + nx * Math.sin(u * 18 + e) * 14;
            const ey = sy + dy * u + ny * Math.sin(u * 18 + e) * 14;
            ctx.beginPath(); ctx.arc(ex, ey, 3.6 + (1 - u) * 2.5, 0, TWO_PI); ctx.fill();
          }
        } else if (vSkin === "ring") {
          // HALO: Orbital Accelerator Tunnel — sleek teal beam + 6 elliptical rings pulsing down the corridor
          ctx.strokeStyle = "#2dd4bf";
          ctx.shadowColor = "#14b8a6";
          ctx.shadowBlur = 30;
          ctx.lineWidth = (22 + bp * 12) * pulse;
          ctx.globalAlpha = 0.56;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#ccfbf1";
          ctx.lineWidth = (9 + bp * 6) * pulse;
          ctx.globalAlpha = 0.96;
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 4 * pulse;
          ctx.globalAlpha = 1;
          ctx.stroke();
          for (let k = 0; k < 6; k++) {
            const u = (k / 6 + t * 2.6) % 1;
            const rx = sx + dx * u;
            const ry = sy + dy * u;
            const rMaj = (20 + bp * 12) * (0.72 + Math.sin(u * Math.PI) * 0.55);
            ctx.save();
            ctx.translate(rx, ry);
            ctx.rotate(aimAngle);
            ctx.strokeStyle = k % 2 === 0 ? "#2dd4bf" : "#ffffff";
            ctx.globalAlpha = 0.9 * Math.sin(u * Math.PI);
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.ellipse(0, 0, rMaj * 0.34, rMaj, 0, 0, TWO_PI);
            ctx.stroke();
            ctx.restore();
          }
        } else if (vSkin === "star") {
          // NOVA: Supernova Starburst Lance — golden-white lance + rotating 8-point flares + orbiting star beads
          ctx.strokeStyle = "#fde047";
          ctx.shadowColor = "#facc15";
          ctx.shadowBlur = 36;
          ctx.lineWidth = (26 + bp * 16) * pulse;
          ctx.globalAlpha = 0.62;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#fef08a";
          ctx.lineWidth = (12 + bp * 8) * pulse;
          ctx.globalAlpha = 0.96;
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = (6 + bp * 4) * pulse;
          ctx.globalAlpha = 1;
          ctx.stroke();
          for (let f = 0; f < 2; f++) {
            const fx = f === 0 ? sx : vtx;
            const fy = f === 0 ? sy : vty;
            const fRad = (f === 0 ? 28 : 48 + bp * 26) * pulse;
            ctx.save();
            ctx.translate(fx, fy);
            ctx.rotate(t * (f === 0 ? 5.2 : -4.0));
            ctx.fillStyle = "#fef08a";
            ctx.globalAlpha = 0.9;
            ctx.beginPath();
            for (let p = 0; p < 16; p++) {
              const ang = (p * Math.PI) / 8;
              const rad = p % 2 === 0 ? fRad : fRad * 0.28;
              if (p === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
              else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = "#ffffff";
          for (let b = 0; b < 2; b++) {
            const u = (b * 0.5 + t * 2.9) % 1;
            const off = Math.sin(u * 14 - t * 24 + b * Math.PI) * (18 + bp * 8);
            ctx.beginPath();
            ctx.arc(sx + dx * u + nx * off, sy + dy * u + ny * off, 5.2, 0, TWO_PI);
            ctx.fill();
          }
        } else if (vSkin === "prism") {
          // PRISM: Chromatic Spectrum Splitter — 3 intertwined spectral refraction beams + white prism core
          const prismCols = ["#22d3ee", "#f472b6", `hsl(${(hueShift + 60) % 360}, 95%, 68%)`];
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = prismCols[k];
            ctx.lineWidth = (9 + bp * 5) * pulse;
            ctx.globalAlpha = 0.78;
            ctx.beginPath();
            for (let s = 0; s <= 26; s++) {
              const u = s / 26;
              const phase = k * ((TWO_PI) / 3);
              const wave = Math.sin(u * 14 - t * 30 + phase) * (17 + bp * 10) * Math.sin(u * Math.PI);
              const bx = sx + dx * u + nx * wave;
              const by = sy + dy * u + ny * wave;
              if (s === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
            }
            ctx.stroke();
          }
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = (7 + bp * 4) * pulse;
          ctx.globalAlpha = 1;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
        } else if (vSkin === "hex") {
          // HEX: Emerald Rail-Matrix Beam — neon emerald/cyan beam + 4 spinning hexagonal lock-gates
          ctx.strokeStyle = "#4ade80";
          ctx.shadowColor = "#22c55e";
          ctx.shadowBlur = 32;
          ctx.lineWidth = (24 + bp * 14) * pulse;
          ctx.globalAlpha = 0.58;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#22d3ee";
          ctx.lineWidth = (11 + bp * 7) * pulse;
          ctx.globalAlpha = 0.94;
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 4.5 * pulse;
          ctx.globalAlpha = 1;
          ctx.stroke();
          const gateStops = [0.2, 0.42, 0.64, 0.84];
          for (let g = 0; g < gateStops.length; g++) {
            const u = gateStops[g];
            const gx = sx + dx * u;
            const gy = sy + dy * u;
            const gr = (18 + bp * 10) * (1 + Math.sin(t * 20 + g) * 0.08);
            ctx.save();
            ctx.translate(gx, gy);
            ctx.rotate(t * (g % 2 === 0 ? 4.2 : -4.2));
            ctx.strokeStyle = g % 2 === 0 ? "#4ade80" : "#22d3ee";
            ctx.lineWidth = 2.6;
            ctx.globalAlpha = 0.9;
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (k * TWO_PI) / 6;
              if (k === 0) ctx.moveTo(Math.cos(a) * gr, Math.sin(a) * gr);
              else ctx.lineTo(Math.cos(a) * gr, Math.sin(a) * gr);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.restore();
          }
          ctx.strokeStyle = "#bbf7d0";
          ctx.lineWidth = 2;
          ctx.setLineDash([12, 10]);
          ctx.lineDashOffset = -t * 160;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
          ctx.setLineDash([]);
        } else {
          // DEFAULT (Pulse): Hyper-Laser Cannon + Spiraling Double Helix
          ctx.strokeStyle = victoryAnim.color;
          ctx.shadowColor = victoryAnim.color;
          ctx.shadowBlur = 38;
          ctx.lineWidth = (28 + bp * 18) * pulse;
          ctx.globalAlpha = 0.58;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(vtx, vty); ctx.stroke();
          ctx.strokeStyle = "#fde047";
          ctx.shadowColor = "#fde047";
          ctx.shadowBlur = 22;
          ctx.lineWidth = (15 + bp * 10) * pulse;
          ctx.globalAlpha = 0.94;
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = (7 + bp * 5) * pulse;
          ctx.globalAlpha = 1;
          ctx.stroke();
          for (const phaseSign of [-1, 1]) {
            ctx.strokeStyle = phaseSign > 0 ? "#ffffff" : victoryAnim.color;
            ctx.lineWidth = 2.8;
            ctx.globalAlpha = 0.88;
            ctx.beginPath();
            const segs = 26;
            for (let s = 0; s <= segs; s++) {
              const u = s / segs;
              const wave = Math.sin(u * 16 - t * 32) * (15 + bp * 8) * phaseSign * Math.sin(u * Math.PI);
              const bx = sx + dx * u + nx * wave;
              const by = sy + dy * u + ny * wave;
              if (s === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
            }
            ctx.stroke();
          }
        }

        // Focused circular plasma muzzle lens right in front of the orb
        const mR = (20 + bp * 12) * pulse;
        const mFlare = ctx.createRadialGradient(sx, sy, 2, sx, sy, mR);
        mFlare.addColorStop(0, "#ffffff");
        mFlare.addColorStop(0.45, "#fde047");
        mFlare.addColorStop(0.75, victoryAnim.color);
        mFlare.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = mFlare;
        ctx.beginPath();
        ctx.arc(sx, sy, mR, 0, TWO_PI);
        ctx.fill();

        // Blazing core impact corona
        const impactR = (42 + bp * 60) * pulse;
        const flare = ctx.createRadialGradient(vtx, vty, 4, vtx, vty, impactR);
        flare.addColorStop(0, "#ffffff");
        flare.addColorStop(0.4, "rgba(253, 224, 71, 0.94)");
        flare.addColorStop(0.75, "rgba(249, 115, 22, 0.45)");
        flare.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = flare;
        ctx.beginPath();
        ctx.arc(vtx, vty, impactR, 0, TWO_PI);
        ctx.fill();
        ctx.restore();
      }

      // Elevated 3D Gyroscopic Charge Rings around the airborne orb
      ctx.save();
      ctx.translate(victoryAnim.px, victoryAnim.py);
      if (t < beamEnd) {
        const cp = Math.min(1, t / jumpEnd);
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.6;
        ctx.globalAlpha = 0.82;
        ctx.beginPath();
        ctx.ellipse(0, 0, playerSize * victoryAnim.scale * (1.8 - cp * 0.22), playerSize * victoryAnim.scale * 0.64, -0.32 + t * 2.4, 0, TWO_PI);
        ctx.stroke();
        ctx.strokeStyle = victoryAnim.color;
        ctx.globalAlpha = 0.62;
        ctx.beginPath();
        ctx.ellipse(0, 0, playerSize * victoryAnim.scale * 1.55, playerSize * victoryAnim.scale * 0.56, 0.85 - t * 3.0, 0, TWO_PI);
        ctx.stroke();
      }
      ctx.restore();

      // Glowing dive ribbon trail as the orb flies straight into the destroyed core's center
      if (t >= beamEnd && victoryAnim.diveTrail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < victoryAnim.diveTrail.length; i++) {
          const prev = victoryAnim.diveTrail[i - 1];
          const curr = victoryAnim.diveTrail[i];
          const u = i / victoryAnim.diveTrail.length;
          ctx.globalAlpha = u * 0.72;
          ctx.strokeStyle = victoryAnim.color;
          ctx.lineWidth = Math.max(2, playerSize * 1.45 * u);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = Math.max(1, playerSize * 0.55 * u);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Render exact equipped Orb Skin floating in 3D foreground
      const orbFacingAngle = aimAngle - (player.direction > 0 ? Math.PI / 2 : -Math.PI / 2);
      drawPlayerShape(victoryAnim.px, victoryAnim.py, victoryAnim.color, victoryAnim.coreColor, 1, orbFacingAngle, victoryAnim.scale);
    }

    const postOrbitCam = !isRailScene && state !== "MENU" && state !== "VICTORY_ANIM" && state !== "VICTORY" && orbitCam3D > 0.001;
    const postCam3D = postOrbitCam ? buildOrbit3DCamera() : null;

    // Electric Near-Miss Graze Tether Arcs
    if (grazeArcs.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const g of grazeArcs) {
        const a = Math.max(0, g.life / g.maxLife);
        const g1 = postCam3D ? projectOrbit3D(g.x1 - cx, -(g.y1 - cy), 10, postCam3D) : { visible: true, x: g.x1, y: g.y1 };
        const g2 = postCam3D ? projectOrbit3D(g.x2 - cx, -(g.y2 - cy), 10, postCam3D) : { visible: true, x: g.x2, y: g.y2 };
        if (!g1.visible || !g2.visible) continue;
        const mx = (g1.x + g2.x) * 0.5 + (Math.random() - 0.5) * 14;
        const my = (g1.y + g2.y) * 0.5 + (Math.random() - 0.5) * 14;
        ctx.globalAlpha = a * 0.9;
        ctx.strokeStyle = g.color;
        ctx.lineWidth = 2.8 * a;
        ctx.beginPath();
        ctx.moveTo(g1.x, g1.y);
        ctx.lineTo(mx, my);
        ctx.lineTo(g2.x, g2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const p of particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      const pp = postCam3D ? projectOrbit3D(p.x - cx, -(p.y - cy), 10, postCam3D) : { visible: true, x: p.x, y: p.y, scale: 1 };
      if (!pp.visible) continue;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, Math.max(0.8, p.size * pp.scale), 0, TWO_PI);
      ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    if (floatingTexts.length > 0) {
      ctx.save();
      ctx.font = "900 13px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(0,0,0,0.8)";
      ctx.lineWidth = 3;
      for (const f of floatingTexts) {
        const fp = postOrbitCam ? orbitWorldToScreen(f.x, f.y) : f;
        ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
        ctx.strokeText(f.text, fp.x, fp.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, fp.x, fp.y);
      }
      ctx.restore();
    }

    // Zero-friction visual hint on canvas until first swap (mentions both touch & keyboard)
    if (state === "PLAYING" && !firstTapDone && !tutorialActive) {
      const pulse = reducedMotion ? 0.9 : 0.55 + 0.45 * Math.sin(bgTime * 6);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.font = "900 13px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(0,0,0,0.8)";
      ctx.lineWidth = 3;
      ctx.strokeText("TAP / CLICK OR SPACE / ↑ ↓ TO SWAP RINGS", cx, cy + outerRadius + 46);
      ctx.fillStyle = "#e0f2fe";
      ctx.fillText("TAP / CLICK OR SPACE / ↑ ↓ TO SWAP RINGS", cx, cy + outerRadius + 46);
      ctx.restore();
    }

    // Full-Screen Supernova Core Explosion Flash (covers entire screen cleanly!)
    if (screenBlastAlpha > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const blastGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(40, screenBlastRadius));
      blastGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, screenBlastAlpha * 1.15)})`);
      blastGrad.addColorStop(0.45, `rgba(253, 224, 71, ${screenBlastAlpha * 0.85})`);
      blastGrad.addColorStop(0.8, `rgba(56, 189, 248, ${screenBlastAlpha * 0.48})`);
      blastGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = blastGrad;
      ctx.fillRect(-width * 0.2, -height * 0.2, width * 1.4, height * 1.4);
      ctx.restore();
    }

    ctx.restore();

    // Widescreen Cinematic Letterbox Bars during App Start Intro & Level Complete Finisher
    let cinemaBarPct = 0;
    if (state === "MENU" && introAnim.active) {
      const ip = introAnim.t / introAnim.duration;
      cinemaBarPct = ip < 0.1 ? ip / 0.1 : ip > 0.78 ? Math.max(0, (1 - ip) / 0.22) : 1;
    } else if (state === "VICTORY_ANIM" && victoryAnim.active) {
      const vp = victoryAnim.t / victoryAnim.duration;
      cinemaBarPct = vp < 0.12 ? vp / 0.12 : vp > 0.8 ? Math.max(0, (1 - vp) / 0.2) : 1;
    }
    if (cinemaBarPct > 0.01 && !reducedMotion) {
      const barH = Math.round(height * 0.085 * cinemaBarPct);
      ctx.save();
      ctx.fillStyle = "#03060f";
      ctx.fillRect(0, 0, width, barH);
      ctx.fillRect(0, height - barH, width, barH);
      ctx.restore();
    }
  }

  // --- Main RAF Loop ---
  let lastTime = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
    lastTime = now;
    try {
      update(dt);
      render();
    } catch (err) {
      console.error("Orbit Dodge frame error:", err);
    }
  }

  // --- Input Handlers ---
  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (state === "MENU" && introAnim.active) {
      finishIntro();
      return;
    }
    if (state === "PLAYING") {
      switchLane();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "KeyP" || e.code === "Escape") {
      if (!hangarOverlay.classList.contains("hidden")) {
        e.preventDefault();
        closeHangar();
        return;
      }
      if (!trophiesOverlay.classList.contains("hidden")) {
        e.preventDefault();
        closeTrophies();
        return;
      }
      if (!campaignOverlay.classList.contains("hidden")) {
        e.preventDefault();
        closeCampaignMap();
        return;
      }
      if (!leaderboardOverlay.classList.contains("hidden")) {
        e.preventDefault();
        closeRanksOverlay();
        return;
      }
      if (!chestOverlay.classList.contains("hidden") && chestOpened) {
        e.preventDefault();
        closeChestOverlay();
        return;
      }
      if (state === "PLAYING" || state === "PAUSED") {
        e.preventDefault();
        togglePause();
      }
      return;
    }
    if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
      if (
        state === "MENU" &&
        !startOverlay.classList.contains("hidden") &&
        hangarOverlay.classList.contains("hidden") &&
        trophiesOverlay.classList.contains("hidden") &&
        campaignOverlay.classList.contains("hidden") &&
        leaderboardOverlay.classList.contains("hidden") &&
        chestOverlay.classList.contains("hidden")
      ) {
        e.preventDefault();
        stepCarouselMode(e.code === "ArrowRight" ? 1 : -1);
      }
      return;
    }
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "ArrowDown") {
      if (
        !hangarOverlay.classList.contains("hidden") ||
        !trophiesOverlay.classList.contains("hidden") ||
        !campaignOverlay.classList.contains("hidden") ||
        !leaderboardOverlay.classList.contains("hidden") ||
        !chestOverlay.classList.contains("hidden")
      ) {
        return;
      }
      e.preventDefault();
      if (state === "PLAYING") {
        switchLane();
      } else if (state === "PAUSED") {
        resumeGame();
      } else if (state === "MENU") {
        if (currentMode === "campaign") openCampaignMap();
        else startGame();
      } else if (state === "GAME_OVER" && !gameOverOverlay.classList.contains("hidden")) {
        startGame();
      }
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      flushProgressionIfDirty();
      if (state === "PLAYING") pauseGame();
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
    } else if (audioCtx && audioCtx.state === "suspended" && (musicEnabled || soundEnabled)) {
      audioCtx.resume().then(() => {
        if (audioCtx) musicNextTime = audioCtx.currentTime + 0.05;
      }).catch(() => {});
    }
  });

  window.addEventListener("pagehide", flushProgressionIfDirty);

  startBtn.addEventListener("click", () => {
    currentMode = selectedMenuMode;
    startGame();
  });
  const openModeLevelsBtn = document.getElementById("openModeLevelsBtn");
  if (openModeLevelsBtn) {
    openModeLevelsBtn.addEventListener("click", () => {
      initAudio();
      currentMode = "campaign";
      campaignPlayMode = selectedMenuMode;
      openCampaignMap();
    });
  }
  restartBtn.addEventListener("click", startGame);
  reviveBtn.addEventListener("click", reviveRun);
  changeModeBtn.addEventListener("click", returnToMenu);
  pauseRestartBtn.addEventListener("click", startGame);
  pauseMenuBtn.addEventListener("click", returnToMenu);
  resumeBtn.addEventListener("click", resumeGame);
  openHangarBtn.addEventListener("click", () => openHangar(startOverlay));
  gameOverHangarBtn.addEventListener("click", () => openHangar(gameOverOverlay));
  closeHangarBtn.addEventListener("click", closeHangar);
  openTrophiesBtn.addEventListener("click", () => openTrophies(startOverlay));
  closeTrophiesBtn.addEventListener("click", closeTrophies);
  openRanksBtn.addEventListener("click", openRanksOverlay);
  closeRanksBtn.addEventListener("click", closeRanksOverlay);
  tabRanksBtn.addEventListener("click", () => setRanksTab("ranks"));
  tabPassBtn.addEventListener("click", () => setRanksTab("pass"));
  dailyTrialBtn.addEventListener("click", () => {
    initAudio();
    dailyTrialActive = !dailyTrialActive;
    updateDailyCountdown();
    playTone(dailyTrialActive ? 290 : 210, 0.1, "triangle", 0.07, dailyTrialActive ? 390 : 165);
    vibrate(15);
    showToast(dailyTrialActive ? "⚡ DAILY TRIAL ACTIVE" : "DAILY TRIAL OFF", dailyTrialActive ? "1.22x SPEED · 2x STARDUST!" : "Standard speed restored");
  });
  menuChestBtn.addEventListener("click", () => openChestOverlay(startOverlay));
  openChestBtn.addEventListener("click", () => openChestOverlay(gameOverOverlay));
  chestBoxBtn.addEventListener("click", tapMysteryChest);
  closeChestBtn.addEventListener("click", closeChestOverlay);
  closeCampaignBtn.addEventListener("click", closeCampaignMap);
  nextLevelBtn.addEventListener("click", () => startCampaignLevel(activeCampaignLevelIndex + 1));
  replayLevelBtn.addEventListener("click", () => startCampaignLevel(activeCampaignLevelIndex));
  victoryMapBtn.addEventListener("click", openCampaignMap);
  tabUpgradesBtn.addEventListener("click", () => setHangarTab("upgrades"));
  tabSkinsBtn.addEventListener("click", () => setHangarTab("skins"));
  tabCoreSkinsBtn.addEventListener("click", () => setHangarTab("cores"));

  pauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePause();
  });

  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    musicEnabled = !musicEnabled;
    safeStorageSet(MUSIC_KEY, musicEnabled ? "1" : "0");
    syncToggleButtons();
    if (musicEnabled) initAudio();
  });

  hapticBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    hapticEnabled = !hapticEnabled;
    safeStorageSet(HAPTIC_KEY, hapticEnabled ? "1" : "0");
    syncToggleButtons();
    if (hapticEnabled) vibrate(20);
  });

  motionBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    reducedMotion = !reducedMotion;
    safeStorageSet(MOTION_KEY, reducedMotion ? "1" : "0");
    syncToggleButtons();
    showToast(
      reducedMotion ? "REDUCED MOTION ON" : "FULL MOTION ON",
      reducedMotion ? "Camera shake & flashes toned down" : "Dynamic camera effects restored"
    );
  });

  skipTutorialBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    finishTutorial(true);
  });

  toggleExtrasBtn.addEventListener("click", () => {
    menuExtrasExpanded = !menuExtrasExpanded;
    syncMenuClutter();
  });

  soundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    soundEnabled = !soundEnabled;
    safeStorageSet(SOUND_KEY, soundEnabled ? "1" : "0");
    syncToggleButtons();
    if (soundEnabled) {
      initAudio();
      playTone(262, 0.08, "sine", 0.06);
    }
  });

  window.addEventListener("resize", resize);

  // --- PWA Service Worker & Install Prompt ---
  const installAppBtn = document.getElementById("installAppBtn");
  let deferredInstallPrompt = null;

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installAppBtn) installAppBtn.classList.remove("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installAppBtn) installAppBtn.classList.add("hidden");
    showToast("APP INSTALLED!", "Orbit Dodge is ready on your home screen");
  });

  if (installAppBtn) {
    installAppBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (_) {}
      deferredInstallPrompt = null;
      installAppBtn.classList.add("hidden");
    });
  }

  // Seed browser history guard so Back button navigates to previous view instead of closing the game
  try {
    window.history.replaceState({ orbitDodge: "root" }, "");
    window.history.pushState({ orbitDodge: "menu" }, "");
  } catch (_) {}

  window.addEventListener("popstate", () => {
    if (!hangarOverlay.classList.contains("hidden")) {
      closeHangar();
    } else if (!trophiesOverlay.classList.contains("hidden")) {
      closeTrophies();
    } else if (!leaderboardOverlay.classList.contains("hidden")) {
      closeRanksOverlay();
    } else if (!chestOverlay.classList.contains("hidden")) {
      if (chestOpened) {
        closeChestOverlay();
      } else {
        chestOverlay.classList.add("hidden");
        if (chestReturnOverlay) chestReturnOverlay.classList.remove("hidden");
      }
    } else if (!campaignOverlay.classList.contains("hidden")) {
      closeCampaignMap();
    } else if (state === "PLAYING") {
      pauseGame();
    } else if (state === "PAUSED" || state === "GAME_OVER" || state === "VICTORY") {
      returnToMenu();
    } else if (state === "MENU" && menuExtrasExpanded) {
      menuExtrasExpanded = false;
      syncMenuClutter();
    }
    pushNavState("guard");
  });

  // Start audio immediately on load + unlock silently on the very first gesture if browser suspends autoplay
  const unlockAudioOnFirstGesture = () => {
    if (musicEnabled || soundEnabled) initAudio();
    if (audioCtx && audioCtx.state === "running") {
      ["pointerdown", "touchstart", "keydown", "click"].forEach((ev) => {
        window.removeEventListener(ev, unlockAudioOnFirstGesture, true);
      });
    }
  };
  if (musicEnabled || soundEnabled) initAudio();
  ["pointerdown", "touchstart", "keydown", "click"].forEach((ev) => {
    window.addEventListener(ev, unlockAudioOnFirstGesture, { capture: true, passive: true });
  });

  syncToggleButtons();
  syncMenuClutter();
  selectMode("classic");
  resize();
  player.radius = laneRadius(1);
  player.twinRadius = laneRadius(0);
  requestAnimationFrame(loop);
})();
