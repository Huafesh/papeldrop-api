(() => {
  const $ = (id) => document.getElementById(id);

  // Header, Nav, Theme, Mood & PWA
  const engineStatus = $("engine-status");
  const engineStatusText = $("engine-status-text");
  const sfxMuteBtn = $("sfx-mute-btn");
  const themeToggle = $("theme-toggle");
  const metaThemeColor = $("meta-theme-color");
  const installPwaBtn = $("install-pwa-btn");
  const historyJumpBtn = $("history-jump-btn");
  const historyBadgeCount = $("history-badge-count");
  const favBadgeCount = $("fav-badge-count");
  const navButtons = Array.from(document.querySelectorAll("[data-nav]"));

  // Mood & Poppable Emoji Bubbles UI
  const bubbleLayer = $("emoji-bubble-layer");
  const moodPillBtn = $("mood-pill-btn");
  const moodPillEmoji = $("mood-pill-emoji");
  const moodPillLabel = $("mood-pill-label");
  const bubblePopCountEl = $("bubble-pop-count");
  const moodPopover = $("mood-popover");
  const bubblesQuickToggle = $("bubbles-quick-toggle");
  const moodSelectorGrid = $("mood-selector-grid");
  const bubbleSoundToggle = $("bubble-sound-toggle");
  const spawnWaveBtn = $("spawn-wave-btn");

  // Omnibar & Quick Format Banners
  const analyzeForm = $("analyze-form");
  const urlInput = $("url-input");
  const detectedPlatformIcon = $("detected-platform-icon");
  const clearBtn = $("clear-btn");
  const pasteBtn = $("paste-btn");
  const analyzeBtn = $("analyze-btn");
  const analyzeLabel = analyzeBtn.querySelector(".btn-label");
  const analyzeBolt = analyzeBtn.querySelector(".btn-bolt");
  const analyzeSpinner = analyzeBtn.querySelector(".btn-spinner");
  const quickMp3Banner = $("quick-mp3-banner");
  const quickMp4Banner = $("quick-mp4-banner");

  // Alerts & Loading & Search
  const errorBox = $("error-box");
  const errorText = $("error-text");
  const errorClose = $("error-close");
  const loadingCard = $("loading-card");
  const loadingCaptionText = $("loading-caption-text");
  const searchCard = $("search-card");
  const searchHeading = $("search-heading");
  const searchCloseBtn = $("search-close-btn");
  const searchResultsGrid = $("search-results-grid");

  // Platform Pills & Vibe Explorer
  const platformTagBtns = Array.from(document.querySelectorAll(".plat-tag[data-p]"));
  const vibeCards = Array.from(document.querySelectorAll(".vibe-card"));
  const DEFAULT_PLACEHOLDER =
    "Busca tu canción, video favorito o pega cualquier link...";

  // Single Media Workbench
  const resultCard = $("result-card");
  const ambientThumb = $("ambient-thumb");
  const mediaSleeve = $("media-sleeve");
  const mediaThumbBox = $("media-thumb-box");
  const vinylCenterImg = $("vinyl-center-img");
  const mediaThumb = $("media-thumb");
  const mediaPlatform = $("media-platform");
  const mediaDuration = $("media-duration");
  const previewPlayBtn = $("preview-play-btn");
  const previewPlayerWrap = $("preview-player-wrap");
  const previewCloseBtn = $("preview-close-btn");
  const previewVideo = $("preview-video");
  const previewAudioBar = $("preview-audio-bar");
  const previewAudio = $("preview-audio");
  const previewIframe = $("preview-iframe");
  const previewLoadingBadge = $("preview-loading-badge");
  const favoriteMediaBtn = $("favorite-media-btn");
  const favoriteMediaLabel = $("favorite-media-label");
  const downloadThumbBtn = $("download-thumb-btn");
  const mediaSourceLink = $("media-source-link");
  const mediaTitle = $("media-title");
  const mediaUploader = $("media-uploader");
  const playlistNotice = $("playlist-notice");
  const linkedPlaylistBanner = $("linked-playlist-banner");
  const loadLinkedPlaylistBtn = $("load-linked-playlist-btn");
  const mediaQuickSpecs = $("media-quick-specs");
  const subtitlesBox = $("subtitles-box");
  const subtitleLangSelect = $("subtitle-lang-select");
  const downloadSubBtn = $("download-sub-btn");

  const segmented = document.querySelector("#result-card .segmented");
  const tabMp4 = $("tab-mp4");
  const tabMp3 = $("tab-mp3");
  const countMp4 = $("count-mp4");
  const countMp3 = $("count-mp3");
  const embedThumbToggle = $("embed-thumb-toggle");
  const askSaveWrap = $("ask-save-wrap");
  const askSaveToggle = $("ask-save-toggle");
  const trimToggleBtn = $("trim-toggle-btn");
  const trimPanel = $("trim-panel");
  const trimStartInput = $("trim-start-input");
  const trimEndInput = $("trim-end-input");
  const trimDurationBadge = $("trim-duration-badge");
  const trimLiveStamps = $("trim-live-stamps");
  const trimMarkStartBtn = $("trim-mark-start-btn");
  const trimMarkEndBtn = $("trim-mark-end-btn");
  const sourceAudioStrip = $("source-audio-strip");
  const qualityHeading = $("quality-heading");
  const qualityHint = $("quality-hint");
  const qualityGrid = $("quality-grid");
  const singleEstimateStrip = $("single-estimate-strip");
  const singleEstimateText = $("single-estimate-text");

  const downloadBtn = $("download-btn");
  const downloadBtnText = $("download-btn-text");
  const progressPanel = $("progress-panel");
  const phaseSteps = $("phase-steps");
  const progressStage = $("progress-stage");
  const progressPercent = $("progress-percent");
  const progressFill = $("progress-fill");
  const progressStats = $("progress-stats");
  const cancelBtn = $("cancel-btn");
  const manualDownloadLink = $("manual-download-link");

  // Playlist Workbench
  const playlistCard = $("playlist-card");
  const plAmbientThumb = $("pl-ambient-thumb");
  const plThumb = $("pl-thumb");
  const plPlatform = $("pl-platform");
  const plDuration = $("pl-duration");
  const plCountPill = $("pl-count-pill");
  const plParallelPill = $("pl-parallel-pill");
  const plMoodPill = $("pl-mood-pill");
  const favoritePlBtn = $("favorite-pl-btn");
  const favoritePlLabel = $("favorite-pl-label");
  const plTitle = $("pl-title");
  const plUploader = $("pl-uploader");
  const plSourceLink = $("pl-source-link");
  const plNotice = $("pl-notice");
  const plUnavailableWrap = $("pl-unavailable-wrap");
  const plUnavailToggle = $("pl-unavail-toggle");
  const plUnavailSummary = $("pl-unavail-summary");
  const plUnavailList = $("pl-unavail-list");
  const plSegmented = $("pl-segmented");
  const plTabMp4 = $("pl-tab-mp4");
  const plTabMp3 = $("pl-tab-mp3");
  const plEmbedThumbToggle = $("pl-embed-thumb-toggle");
  const plAskSaveWrap = $("pl-ask-save-wrap");
  const plAskSaveToggle = $("pl-ask-save-toggle");
  const plPresetHeading = $("pl-preset-heading");
  const plPresetGrid = $("pl-preset-grid");
  const plSelectedCount = $("pl-selected-count");
  const plSelectAllBtn = $("pl-select-all");
  const plSelectNoneBtn = $("pl-select-none");
  const plFilterInput = $("pl-filter-input");
  const plItemsList = $("pl-items-list");
  const plEstimateStrip = $("pl-estimate-strip");
  const plEstimateText = $("pl-estimate-text");
  const plDownloadBtn = $("pl-download-btn");
  const plDownloadBtnText = $("pl-download-btn-text");
  const plProgressPanel = $("pl-progress-panel");
  const plPhaseSteps = $("pl-phase-steps");
  const plProgressStage = $("pl-progress-stage");
  const plProgressPercent = $("pl-progress-percent");
  const plProgressFill = $("pl-progress-fill");
  const plProgressStats = $("pl-progress-stats");
  const plCancelBtn = $("pl-cancel-btn");
  const plManualDownloadLink = $("pl-manual-download-link");
  const plFailedBox = $("pl-failed-box");
  const plFailedHead = $("pl-failed-head");
  const plFailedList = $("pl-failed-list");

  // History, Favorites & Settings Modal
  const historySection = $("history-section");
  const historyList = $("history-list");
  const clearHistoryBtn = $("clear-history-btn");
  const favoritesSection = $("favorites-section");
  const favoritesList = $("favorites-list");
  const clearFavoritesBtn = $("clear-favorites-btn");

  const settingsModal = $("settings-modal");
  const closeSettingsBtn = $("close-settings-btn");
  const settingsBubblesToggle = $("settings-bubbles-toggle");
  const settingsAiMoodToggle = $("settings-ai-mood-toggle");
  const settingsAiStatus = $("settings-ai-status");
  const settingsAiDesc = $("settings-ai-desc");
  const settingsSoundToggle = $("settings-sound-toggle");
  const settingsSfxVolWrap = $("settings-sfx-vol-wrap");
  const settingsSfxVol = $("settings-sfx-vol");
  const settingsSfxVolVal = $("settings-sfx-vol-val");
  const settingsSfxTest = $("settings-sfx-test");
  const settingsEmbedToggle = $("settings-embed-toggle");
  const settingsSaveRow = $("settings-save-row");
  const settingsSaveToggle = $("settings-save-toggle");
  const settingsChameleonToggle = $("settings-chameleon-toggle");
  const settingsChameleonSub = $("settings-chameleon-sub");
  const settingsOpenBgBtn = $("settings-open-bg-btn");
  const settingsBgSummary = $("settings-bg-summary");
  const settingsThemeBtns = Array.from(document.querySelectorAll("[data-theme-pick]"));
  const settingsDefModeBtns = Array.from(document.querySelectorAll("[data-def-mode]"));
  const settingsMp3PrefBtns = Array.from(document.querySelectorAll("[data-mp3-pref]"));
  const settingsPopTotal = $("settings-pop-total");
  const settingsResetPops = $("settings-reset-pops");
  const settingsClearHistoryBtn = $("settings-clear-history");
  const settingsClearFavsBtn = $("settings-clear-favs");
  const settingsHistCount = $("settings-hist-count");
  const settingsFavCount = $("settings-fav-count");

  // Multi-Download Queue Pill & Floating Tray
  const queuePillBtn = $("queue-pill-btn");
  const queuePillLabel = $("queue-pill-label");
  const dlTray = $("dl-tray");
  const dlTrayHead = $("dl-tray-head");
  const dlTrayPulse = $("dl-tray-pulse");
  const dlTraySummary = $("dl-tray-summary");
  const dlTrayClearBtn = $("dl-tray-clear-btn");
  const dlTrayToggleBtn = $("dl-tray-toggle-btn");
  const dlTrayCloseBtn = $("dl-tray-close-btn");
  const dlTrayMiniFill = $("dl-tray-mini-fill");
  const dlTrayList = $("dl-tray-list");
  const dlTrayMaxSlots = $("dl-tray-max-slots");

  // Custom Hero Background Studio & Chameleon Mode
  const heroStage = $("hero-stage");
  const heroBgImg = $("hero-bg-img");
  const heroBgVideo = $("hero-bg-video");
  const heroMoodMascot = $("hero-mood-mascot");
  const heroMascotGlyph = $("hero-mascot-glyph");
  const heroStatusText = $("hero-status-text");
  const stageStickers = Array.from(document.querySelectorAll(".stage-sticker"));
  const openBgModalBtn = $("open-bg-modal-btn");
  const bgModal = $("bg-modal");
  const closeBgModalBtn = $("close-bg-modal-btn");
  const bgDoneBtn = $("bg-done-btn");
  const bgDropzone = $("bg-dropzone");
  const bgFileInput = $("bg-file-input");
  const bgCurrentStatus = $("bg-current-status");
  const bgModalError = $("bg-modal-error");
  const bgUrlForm = $("bg-url-form");
  const bgUrlInput = $("bg-url-input");
  const bgPresetBtns = Array.from(document.querySelectorAll("[data-bg-preset]"));
  const bgChameleonToggle = $("bg-chameleon-toggle");
  const chameleonStatusLabel = $("chameleon-status-label");
  const toolChameleonBadge = $("tool-chameleon-badge");
  const toolCards = Array.from(document.querySelectorAll("[data-tool-action]"));
  const bgDimRange = $("bg-dim-range");
  const bgDimVal = $("bg-dim-val");
  const bgBlurRange = $("bg-blur-range");
  const bgBlurVal = $("bg-blur-val");
  const bgPosBtns = Array.from(document.querySelectorAll("[data-bg-pos]"));
  const bgResetBtn = $("bg-reset-btn");

  const LINK_SVG = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;
  const SEARCH_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`;

  const PLATFORM_SIGNATURES = [
    {
      key: "youtube",
      label: "YouTube",
      test: /(youtube\.com|youtu\.be)/i,
      svg: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
    },
    {
      key: "spotify",
      label: "Spotify",
      test: /(spotify\.com|spotify\.link|spoti\.fi|^spotify$)/i,
      svg: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.58 14.42a.62.62 0 0 1-.86.2c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.81-.87 7.08-.5 9.73 1.12a.62.62 0 0 1 .21.86zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.64-1.1 8.16-.57 11.24 1.33a.78.78 0 0 1 .25 1.07zm.1-2.83C14.68 8.95 9.37 8.78 6.29 9.71a.93.93 0 1 1-.54-1.79c3.53-1.07 9.4-.86 13.11 1.34a.93.93 0 0 1-.96 1.61z"/></svg>`,
    },
    {
      key: "tiktok",
      label: "TikTok",
      test: /tiktok\.com/i,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    },
    {
      key: "instagram",
      label: "Instagram",
      test: /instagram\.com/i,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    },
    {
      key: "twitter",
      label: "X / Twitter",
      test: /(twitter\.com|x\.com)/i,
      svg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    },
    {
      key: "facebook",
      label: "Facebook",
      test: /(facebook\.com|fb\.watch)/i,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.13 22 16.99 22 12z"/></svg>`,
    },
    {
      key: "soundcloud",
      label: "SoundCloud",
      test: /soundcloud\.com/i,
      svg: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M11.56 8.87V17h8.76c1.48 0 2.68-1.2 2.68-2.68 0-1.41-1.08-2.56-2.46-2.67-.22-2.65-2.44-4.74-5.15-4.74-1.56 0-2.96.69-3.83 1.96zM8.5 11.2V17h1.6v-6.4c-.58.14-1.12.35-1.6.6zm-3 1.4V17h1.6v-4.8c-.58.18-1.12.46-1.6.8zm-3 1.7V17h1.6v-3.2c-.64.16-1.18.36-1.6.5z"/></svg>`,
    },
    {
      key: "twitch",
      label: "Twitch",
      test: /twitch\.tv/i,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.3 3L2 7v13h5v3h3l3-3h4l5-5V3H4.3zm15.7 11l-3 3h-5l-3 3v-3H5V5h15v9zm-4-6h-2v5h2V8zm-5 0H9v5h2V8z"/></svg>`,
    },
    {
      key: "reddit",
      label: "Reddit",
      test: /(reddit\.com|redd\.it)/i,
      svg: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5.8 11.4a1.6 1.6 0 0 1 .1.6c0 2.7-3.1 4.9-6.9 4.9S4.1 16.7 4.1 14a1.6 1.6 0 0 1 .1-.6 1.6 1.6 0 1 1 1.7-2.6 8.3 8.3 0 0 1 4.6-1.5l.9-4.1a.4.4 0 0 1 .5-.3l2.9.6a1.2 1.2 0 1 1-.2.8l-2.5-.5-.7 3.5a8.3 8.3 0 0 1 4.5 1.5 1.6 1.6 0 1 1 1.9 2.6z"/></svg>`,
    },
    {
      key: "vimeo",
      label: "Vimeo",
      test: /vimeo\.com/i,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.8 7.5c-.1 2.1-1.6 5-4.4 8.7-2.9 3.8-5.4 5.7-7.4 5.7-1.2 0-2.3-1.1-3.1-3.4-.6-2.1-1.2-4.2-1.7-6.3-.6-2.3-1.3-3.4-2-3.4-.2 0-.7.3-1.6.9L1.6 8.4c1-.9 2-1.8 3-2.6 1.3-1.2 2.4-1.8 3.1-1.9 1.6-.2 2.6 1 3 3.4.4 2.6.7 4.3.9 5 .5 2.2 1 3.3 1.6 3.3.4 0 1.1-.7 2-2.1.9-1.4 1.4-2.5 1.5-3.3.1-1.3-.4-1.9-1.5-1.9-.5 0-1.1.1-1.7.4 1.1-3.6 3.2-5.4 6.4-5.3 2.3.1 3.4 1.6 3.3 4.1z"/></svg>`,
    },
  ];

  const PLACEHOLDER_THUMB =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
        <rect width="320" height="180" fill="#121318"/>
        <circle cx="160" cy="90" r="26" fill="none" stroke="#ff4d2e" stroke-width="2.5"/>
        <polygon points="153,79 175,90 153,101" fill="#f3f2ee"/>
      </svg>`
    );

  // State
  let currentMedia = null;
  let currentMode = "mp4";
  let preferredMode = null; // "mp3" | "mp4" | null
  let defaultFormatPref = "auto"; // "auto" | "mp4" | "mp3"
  let preferredMp3Bitrate = "auto"; // "auto" | "192" | "320"
  let selectedOption = null;
  let trimEnabled = false;
  let currentPlaylist = null;
  let plMode = "mp4";
  let plSelectedPreset = null;
  let plSelectedIds = new Set();
  let plFilterQuery = "";
  let plItemStatuses = {};
  let playlistConcurrency = 3;
  let maxConcurrentJobs = 3;
  let downloadTasks = [];
  let nextTaskSeq = 1;
  let focusedSingleTaskId = null;
  let focusedPlaylistTaskId = null;
  let trayCollapsed = false;
  let trayDismissed = false;
  let singleBtnFlashTimer = null;
  let plBtnFlashTimer = null;
  let autoDownloadQueue = [];
  let autoDownloadFlushing = false;
  let isLoading = false;
  let isPreviewPlaying = false;
  let sessionHistory = [];
  let favoriteItems = [];
  let deferredPwaPrompt = null;

  // Mood & Poppable Emoji Bubbles State
  let activeMood = "default";
  let moodManualOverride = "auto";
  let aiMoodAvailable = false;
  let aiMoodEnabled = true;
  let activeAiMoodProfile = null;
  let aiMoodReqSeq = 0;
  let lastTrackPulseAt = 0;
  let bubblesEnabled = true;
  let bubbleSoundEnabled = true;
  let sfxVolume = 0.7;
  let poppedTotal = 0;
  let audioCtx = null;

  const supportsSavePicker =
    window.isSecureContext && typeof window.showSaveFilePicker === "function";

  // =========================================================
  // Music Mood Classifier & Poppable Emoji Bubbles Engine
  // =========================================================
  const MOOD_PROFILES = {
    default: {
      label: "Mix",
      badgeEmoji: "🎵",
      emojis: ["🎵", "🎧", "⚡", "💜", "✨", "🔥", "🎶", "👑"],
      tint: "#a855f7",
      tint2: "#e879f9",
      speed: 1.0,
    },
    triste: {
      label: "Triste",
      badgeEmoji: "😢",
      emojis: ["😢", "💔", "🥀", "🌧️", "🥺", "😭", "💧", "🖤"],
      tint: "#60a5fa",
      tint2: "#818cf8",
      speed: 0.68,
    },
    alegre: {
      label: "Alegre",
      badgeEmoji: "😄",
      emojis: ["😄", "🎉", "✨", "☀️", "🥳", "🕺", "💛", "🌈", "🎶"],
      tint: "#fbbf24",
      tint2: "#f472b6",
      speed: 1.2,
    },
    epica: {
      label: "Épica / NCS",
      badgeEmoji: "⚡",
      emojis: ["⚡", "🔥", "👑", "🚀", "💥", "🎧", "🌌", "⚔️"],
      tint: "#a855f7",
      tint2: "#38bdf8",
      speed: 1.25,
    },
    phonk: {
      label: "Phonk / Rock",
      badgeEmoji: "💀",
      emojis: ["💀", "😈", "🔥", "⚡", "💪", "🎸", "🕶️", "💢"],
      tint: "#ef4444",
      tint2: "#a855f7",
      speed: 1.32,
    },
    anime: {
      label: "Anime",
      badgeEmoji: "🌸",
      emojis: ["🌸", "⚡", "🗡️", "✨", "🌙", "🎌", "⭐", "💜"],
      tint: "#e879f9",
      tint2: "#a855f7",
      speed: 1.1,
    },
    romantica: {
      label: "Romántica",
      badgeEmoji: "💖",
      emojis: ["💖", "💘", "🌹", "😍", "💌", "✨", "💞", "🦋"],
      tint: "#ec4899",
      tint2: "#fb7185",
      speed: 0.85,
    },
    chill: {
      label: "Chill / Lo-Fi",
      badgeEmoji: "🌙",
      emojis: ["🌙", "☕", "🎧", "✨", "☁️", "🌿", "🫧", "💫"],
      tint: "#2dd4bf",
      tint2: "#a78bfa",
      speed: 0.62,
    },
  };

  const MOOD_KEYWORDS = {
    triste: {
      words: [
        "sad", "cry", "crying", "pain", "hurt", "alone", "lonely", "tears", "broken",
        "triste", "tristeza", "dolor", "llorar", "lloro", "llorando", "soledad", "desamor",
        "sufrir", "sufrimiento", "traicion", "engano", "olvido", "olvidar", "melancolia",
        "melancholy", "depres", "nostalgia", "cortavenas", "dolidas", "despedida", "adios",
        "balada", "ballad", "bolero", "lagrimas", "unravel", "joji", "adele", "canserbero",
        "morat", "reik", "yuridia", "jeanette", "jeannette"
      ],
      phrases: [
        "hasta que te conoci", "amor eterno", "abrazame muy fuerte", "asi fue", "yo no naci para amar",
        "te lo pido por favor", "la gata bajo la lluvia", "el triste", "gavilan o paloma",
        "lo pasado pasado", "me vas a extranar", "te hubieras ido antes", "ya te olvide",
        "si nos dejan", "rata de dos patas", "como te extrano", "a puro dolor", "que lloro",
        "por que te vas", "comienzame a vivir", "frente a frente", "muchacho triste",
        "triste cancion", "corazon roto", "me duele", "me dejaste", "no vuelvas", "no llores",
        "sin ti", "te extrano", "para llorar", "musica triste", "sad song", "sad piano",
        "heartbreak", "miss you", "goodbye", "slowed", "reverb", "someone like you",
        "drivers license", "let her go", "another love", "when the partys over",
        "happier than ever", "see you again", "the scientist", "fix you", "careless whisper",
        "tears in heaven", "guts theme", "billie eilish", "xxxtentacion", "juice wrld",
        "sin bandera", "jose jose", "rocio durcal", "camilo sesto", "mon laferte",
        "ha ash", "ha-ash", "jesse y joy", "jesse & joy", "los bukis", "marco antonio solis",
        "ana gabriel", "paulo londra"
      ],
    },
    alegre: {
      words: [
        "happy", "party", "fiesta", "alegre", "alegria", "feliz", "carnaval", "verano",
        "summer", "dance", "baila", "bailar", "bailable", "cumbia", "salsa", "merengue",
        "reggaeton", "perreo", "guaracha", "chicha", "huayno", "disco", "funk", "twist",
        "cheer", "sunshine", "feid", "shakira", "pepas", "bichota", "caray"
      ],
      phrases: [
        "good vibes", "buena vibra", "happy song", "happy pop", "dance pop", "party pop",
        "party mix", "musica alegre", "noa noa", "buenos dias senor sol", "vivir mi vida",
        "danza kuduro", "la vida es un carnaval", "suavemente", "la bamba", "uptown funk",
        "cant stop the feeling", "bad bunny", "karol g", "daddy yankee", "dua lipa",
        "pharrell", "jimmy santi", "celia cruz", "elvis crespo", "marc anthony",
        "grupo 5", "agua marina", "armonia 10", "los angeles azules", "rock and roll"
      ],
    },
    epica: {
      words: [
        "ncs", "edm", "epic", "epica", "epico", "dubstep", "dnb", "electro", "electronic",
        "janji", "cartoon", "tobu", "itro", "elektronomia", "diviners", "neffex", "marshmello",
        "avicii", "skrillex", "thefatrat", "gaming", "montage", "orchestral", "warriors",
        "legend", "heroes", "trailer", "boss", "victory", "tiesto"
      ],
      phrases: [
        "nocopyrightsounds", "no copyright sounds", "progressive house", "melodic dubstep",
        "future bass", "drum and bass", "alan walker", "lost sky", "imagine dragons",
        "two steps from hell", "hans zimmer", "epic music", "musica epica", "battle theme",
        "heroes tonight", "why we lose", "martin garrix", "david guetta", "calvin harris"
      ],
    },
    phonk: {
      words: [
        "phonk", "hardstyle", "gym", "workout", "sigma", "drill", "rap", "metal", "rock",
        "punk", "grunge", "skillet", "slipknot", "rammstein", "metallica", "nirvana",
        "eminem", "kordhell", "dvrst", "interworld", "montagem", "monster", "rage",
        "aggressive", "disturbed", "caifanes"
      ],
      phrases: [
        "brazilian phonk", "drift phonk", "not gonna die", "linkin park", "travis scott",
        "playboi carti", "bass boosted", "dark trap", "hip hop", "metamorphosis",
        "heavy metal", "hard rock", "nu metal", "gym music", "funk proibido",
        "guns n roses", "system of a down", "soda stereo", "heroes del silencio",
        "mago de oz", "rata blanca", "enanitos verdes"
      ],
    },
    anime: {
      words: [
        "anime", "opening", "ending", "naruto", "bleach", "evangelion", "jojo", "vocaloid",
        "jpop", "kpop", "nightcore", "amv", "yoasobi", "ado", "bts", "blackpink", "newjeans"
      ],
      phrases: [
        "one piece", "dragon ball", "attack on titan", "shingeki", "demon slayer", "kimetsu",
        "jujutsu kaisen", "chainsaw man", "tokyo ghoul", "my hero academia", "boku no hero",
        "hatsune miku", "kenshi yonezu", "stray kids", "j-pop", "k-pop", "anime op",
        "anime ed", "ost anime"
      ],
    },
    romantica: {
      words: [
        "love", "amor", "beso", "kiss", "romantica", "romantico", "romantic", "corazon",
        "enamorado", "enamorada", "camilo", "chayanne", "lover", "darling", "wedding",
        "contigo", "querida"
      ],
      phrases: [
        "te amo", "te quiero", "mi vida", "besame mucho", "siempre en mi mente",
        "la incondicional", "por debajo de la mesa", "sabor a mi", "el dia que me quieras",
        "puertas del cielo", "gigliola", "a thousand years", "until i found you",
        "die with a smile", "thinking out loud", "stand by me", "cant help falling in love",
        "ed sheeran", "bruno mars", "luis miguel", "sebastian yatra", "ricardo arjona",
        "alejandro sanz", "franco de vita", "armando manzanero", "pablo alboran",
        "love song", "musica romantica", "para dedicar", "always love"
      ],
    },
    chill: {
      words: [
        "lofi", "chill", "relax", "study", "sleep", "ambient", "piano", "instrumental",
        "jazz", "bossa", "coffee", "lluvia", "rain", "midnight", "calm", "synthwave",
        "vaporwave", "retrowave", "aesthetic", "meditation"
      ],
      phrases: [
        "lo-fi", "chill beats", "study music", "relaxing", "hip hop beats", "chill vibes",
        "musica relajante", "noche tranquila", "soft guitar", "acoustic chill"
      ],
    },
  };

  function normalizeMoodText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’]/g, "");
  }

  function scoreMoodBlock(normText, rules, weight) {
    if (!normText) return 0;
    let score = 0;
    for (const phrase of rules.phrases) {
      if (normText.includes(phrase)) score += 3.5 * weight;
    }
    for (const word of rules.words) {
      const re = new RegExp(`(?:^|[^a-z0-9])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^a-z0-9])`, "i");
      if (re.test(normText)) score += 2 * weight;
    }
    return score;
  }

  function detectMusicMood(input) {
    let titleNorm = "";
    let uploaderNorm = "";
    let extraNorm = "";

    if (input && typeof input === "object" && !Array.isArray(input)) {
      titleNorm = normalizeMoodText(input.title || "");
      uploaderNorm = normalizeMoodText(input.uploader || "");
      const extraParts = Array.isArray(input.extra) ? input.extra.filter(Boolean).join(" ") : (input.extra || "");
      extraNorm = normalizeMoodText(extraParts);
    } else {
      const raw = Array.isArray(input) ? input.filter(Boolean).join(" ") : String(input || "");
      titleNorm = normalizeMoodText(raw);
    }

    if (!titleNorm && !uploaderNorm && !extraNorm) return "default";

    let bestMood = "default";
    let bestScore = 0;

    for (const [moodKey, rules] of Object.entries(MOOD_KEYWORDS)) {
      // Title carries 3x weight so generic YouTube tags/descriptions never hijack a song's real emotion!
      const score =
        scoreMoodBlock(titleNorm, rules, 3.0) +
        scoreMoodBlock(uploaderNorm, rules, 1.5) +
        scoreMoodBlock(extraNorm, rules, 0.75);
      if (score > bestScore) {
        bestScore = score;
        bestMood = moodKey;
      }
    }
    return bestScore >= 2.0 ? bestMood : "default";
  }

  // =========================================================
  // Studio Web Audio SFX Synthesizer (Zero external audio files!)
  // =========================================================
  function getSfxContext() {
    if (!bubbleSoundEnabled) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone({
    freq = 520,
    freqEnd = null,
    dur = 0.06,
    delay = 0,
    type = "sine",
    gain = 0.06,
    attack = 0.008,
  } = {}) {
    const ctx = getSfxContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + delay;
      const peak = Math.max(0.001, gain * sfxVolume);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd !== null && freqEnd !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
      }
      g.gain.setValueAtTime(0.0008, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + Math.min(attack, dur * 0.4));
      g.gain.exponentialRampToValueAtTime(0.0006, t0 + dur + 0.015);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.025);
    } catch {}
  }

  const sfx = {
    pop() {
      const base = 260 + Math.random() * 140;
      playTone({ freq: base, freqEnd: base * 2.45, dur: 0.072, type: "sine", gain: 0.082 });
      playTone({ freq: base * 2.8, freqEnd: base * 3.5, dur: 0.045, delay: 0.018, type: "triangle", gain: 0.028 });
    },
    click() {
      playTone({ freq: 540, freqEnd: 330, dur: 0.028, type: "triangle", gain: 0.042, attack: 0.004 });
    },
    select() {
      playTone({ freq: 600, freqEnd: 820, dur: 0.046, type: "sine", gain: 0.05, attack: 0.006 });
    },
    toggle(on) {
      if (on) {
        playTone({ freq: 420, freqEnd: 660, dur: 0.05, type: "sine", gain: 0.052 });
      } else {
        playTone({ freq: 540, freqEnd: 320, dur: 0.05, type: "sine", gain: 0.048 });
      }
    },
    fav(added) {
      if (added) {
        playTone({ freq: 880, dur: 0.09, type: "sine", gain: 0.062 });
        playTone({ freq: 1318.5, dur: 0.14, delay: 0.055, type: "sine", gain: 0.068 });
      } else {
        playTone({ freq: 587, freqEnd: 440, dur: 0.07, type: "triangle", gain: 0.042 });
      }
    },
    mode(mode) {
      if (mode === "mp3") {
        playTone({ freq: 440, dur: 0.11, type: "sine", gain: 0.055 });
        playTone({ freq: 659.25, dur: 0.14, delay: 0.04, type: "triangle", gain: 0.048 });
      } else {
        playTone({ freq: 523.25, dur: 0.09, type: "triangle", gain: 0.055 });
        playTone({ freq: 783.99, dur: 0.13, delay: 0.04, type: "sine", gain: 0.055 });
      }
    },
    analyze() {
      playTone({ freq: 340, freqEnd: 520, dur: 0.065, type: "sine", gain: 0.055 });
      playTone({ freq: 520, freqEnd: 780, dur: 0.08, delay: 0.045, type: "triangle", gain: 0.05 });
    },
    ready() {
      playTone({ freq: 659.25, dur: 0.09, type: "sine", gain: 0.055 });
      playTone({ freq: 987.77, dur: 0.15, delay: 0.065, type: "sine", gain: 0.06 });
    },
    complete() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        playTone({ freq: f, dur: idx === 3 ? 0.24 : 0.11, delay: idx * 0.07, type: "sine", gain: 0.068 });
      });
    },
    chameleon() {
      const notes = [698.46, 880, 1046.5, 1318.5];
      notes.forEach((f, idx) => {
        playTone({ freq: f, dur: 0.14, delay: idx * 0.048, type: "triangle", gain: 0.048 });
      });
    },
    mood() {
      playTone({ freq: 330, freqEnd: 460, dur: 0.055, delay: 0, type: "sine", gain: 0.045 });
      playTone({ freq: 430, freqEnd: 620, dur: 0.055, delay: 0.05, type: "sine", gain: 0.048 });
      playTone({ freq: 560, freqEnd: 790, dur: 0.065, delay: 0.1, type: "sine", gain: 0.045 });
    },
    error() {
      playTone({ freq: 220, freqEnd: 175, dur: 0.085, type: "triangle", gain: 0.065 });
      playTone({ freq: 175, freqEnd: 138, dur: 0.11, delay: 0.075, type: "triangle", gain: 0.06 });
    },
  };

  function playPopSound() {
    sfx.pop();
  }

  function syncSfxUI() {
    if (bubbleSoundToggle) bubbleSoundToggle.checked = bubbleSoundEnabled;
    if (settingsSoundToggle) settingsSoundToggle.checked = bubbleSoundEnabled;
    if (sfxMuteBtn) {
      sfxMuteBtn.classList.toggle("is-muted", !bubbleSoundEnabled);
      sfxMuteBtn.title = bubbleSoundEnabled
        ? "Silenciar efectos de sonido (SFX)"
        : "Activar efectos de sonido (SFX)";
    }
    if (settingsSfxVolWrap) settingsSfxVolWrap.classList.toggle("is-disabled", !bubbleSoundEnabled);
    if (settingsSfxVol) settingsSfxVol.value = String(Math.round(sfxVolume * 100));
    if (settingsSfxVolVal) settingsSfxVolVal.textContent = `${Math.round(sfxVolume * 100)}%`;
  }

  function initGlobalSfxDelegation() {
    document.addEventListener(
      "click",
      (e) => {
        if (!bubbleSoundEnabled) return;
        const target = e.target && e.target.closest
          ? e.target.closest(
              ".top-nav-btn, .side-btn, .plat-tag:not(.more-tag), .ghost-btn, .mini-action-btn:not(.fav-action-btn), .pl-mini-btn, .bg-preset-btn, .bg-pos-btn, .mood-chip, .tool-card, .vibe-card, .paste-btn, .filler-btn, #open-bg-modal-btn, #close-settings-btn, #close-bg-modal-btn, #bg-done-btn, #mood-pill-btn, #clear-btn"
            )
          : null;
        if (target && !target.disabled) {
          sfx.click();
        }
      },
      { passive: true }
    );
  }

  // Bubble Physics Engine
  const activeBubbles = [];
  let bubbleRafId = null;
  let lastBubbleFrame = 0;
  let refillTimerId = null;
  let pendingWaveTimeouts = [];

  function getTargetBubbleCount() {
    return window.innerWidth < 760 ? 6 : 11;
  }

  function syncPopCounters(bump = false) {
    if (bubblePopCountEl) bubblePopCountEl.textContent = String(poppedTotal);
    if (settingsPopTotal) settingsPopTotal.textContent = String(poppedTotal);
    if (bump && moodPillBtn) {
      moodPillBtn.classList.remove("pop-bump");
      void moodPillBtn.offsetWidth;
      moodPillBtn.classList.add("pop-bump");
    }
  }

  function pickBubbleLaneX(size) {
    const w = window.innerWidth;
    const minLeft = w > 760 ? 86 : 12;
    const maxRight = Math.max(minLeft + 40, w - size - 14);
    const span = maxRight - minLeft;
    // Favor left & right outer lanes (72% chance) so center input stays crisp, while 28% float playfully across
    const roll = Math.random();
    if (w > 900 && roll < 0.36) {
      return minLeft + Math.random() * (span * 0.24);
    }
    if (w > 900 && roll < 0.72) {
      return maxRight - Math.random() * (span * 0.24);
    }
    return minLeft + Math.random() * span;
  }

  function spawnPopBurst(cx, cy, color, emoji) {
    if (!bubbleLayer) return;
    const ring = document.createElement("span");
    ring.className = "pop-ring";
    ring.style.left = `${cx}px`;
    ring.style.top = `${cy}px`;
    ring.style.setProperty("--pop-color", color);
    bubbleLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 460);

    const sparkCount = 8;
    for (let i = 0; i < sparkCount; i++) {
      const spark = document.createElement("span");
      spark.className = "pop-spark";
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.35;
      const dist = 28 + Math.random() * 28;
      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
      spark.style.setProperty("--dy", `${(Math.sin(angle) * dist).toFixed(1)}px`);
      spark.style.setProperty("--pop-color", color);
      bubbleLayer.appendChild(spark);
      setTimeout(() => spark.remove(), 520);
    }

    const txt = document.createElement("span");
    txt.className = "pop-float-text";
    txt.textContent = `${emoji} +1`;
    txt.style.left = `${cx}px`;
    txt.style.top = `${cy}px`;
    txt.style.setProperty("--pop-color", color);
    bubbleLayer.appendChild(txt);
    setTimeout(() => txt.remove(), 620);
  }

  function getCurrentMoodProfile(moodKey = null) {
    const key = moodKey || activeMood || "default";
    if (key === "ai" && activeAiMoodProfile && Array.isArray(activeAiMoodProfile.emojis) && activeAiMoodProfile.emojis.length > 0) {
      return activeAiMoodProfile;
    }
    return MOOD_PROFILES[key] || MOOD_PROFILES.default;
  }

  function spawnSingleBubble(startAnywhere = false, forcedMood = null) {
    if (!bubbleLayer || !bubblesEnabled) return;
    const maxCap = getTargetBubbleCount() + 5;
    if (activeBubbles.length >= maxCap) return;

    const moodKey = forcedMood || activeMood || "default";
    const profile = getCurrentMoodProfile(moodKey);
    const emoji = profile.emojis[Math.floor(Math.random() * profile.emojis.length)];
    let bTint = profile.tint;
    let bTint2 = profile.tint2;
    if (moodKey === "default" && chameleonEnabled && chameleonPalette && heroBgPrefs.mode === "custom") {
      bTint = `hsl(${chameleonPalette.h1}, 86%, 64%)`;
      bTint2 = `hsl(${chameleonPalette.h2}, 86%, 66%)`;
    }
    const isMobile = window.innerWidth < 760;
    const size = Math.round((isMobile ? 44 : 50) + Math.random() * (isMobile ? 14 : 20));
    const baseX = pickBubbleLaneX(size);
    const startY = startAnywhere
      ? 90 + Math.random() * Math.max(180, window.innerHeight - 160)
      : window.innerHeight + size + Math.random() * 60;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-bubble";
    btn.tabIndex = -1;
    btn.setAttribute("aria-label", `Reventar burbuja ${emoji}`);
    btn.style.setProperty("--b-size", `${size}px`);
    btn.style.setProperty("--b-tint", bTint);
    btn.style.setProperty("--b-tint2", bTint2);
    btn.innerHTML = `<span class="emoji-bubble-glyph">${emoji}</span>`;

    const bObj = {
      el: btn,
      baseX,
      x: baseX,
      y: startY,
      size,
      vy: (32 + Math.random() * 28) * profile.speed,
      swayAmp: 12 + Math.random() * 20,
      swaySpeed: 0.7 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      tiltAmp: 6 + Math.random() * 8,
      emoji,
      tint: bTint,
      popped: false,
    };

    const popHandler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (bObj.popped) return;
      bObj.popped = true;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      btn.remove();
      const idx = activeBubbles.indexOf(bObj);
      if (idx >= 0) activeBubbles.splice(idx, 1);

      playPopSound();
      spawnPopBurst(cx, cy, bObj.tint, bObj.emoji);
      poppedTotal += 1;
      try { localStorage.setItem("omnidl-pops", String(poppedTotal)); } catch {}
      syncPopCounters(true);
      checkBubbleReplenish();
    };

    btn.addEventListener("pointerdown", popHandler);
    btn.style.transform = `translate3d(${baseX.toFixed(1)}px, ${startY.toFixed(1)}px, 0)`;
    bubbleLayer.appendChild(btn);
    activeBubbles.push(bObj);
  }

  function spawnBubbleWave(count = 6, spreadMs = 1300, startAnywhere = false) {
    if (!bubblesEnabled) return;
    for (let i = 0; i < count; i++) {
      const delay = Math.round((spreadMs / Math.max(1, count)) * i + Math.random() * 140);
      const tid = setTimeout(() => {
        spawnSingleBubble(startAnywhere);
      }, delay);
      pendingWaveTimeouts.push(tid);
    }
  }

  function checkBubbleReplenish() {
    if (!bubblesEnabled) return;
    const target = getTargetBubbleCount();
    const lowMark = Math.max(3, Math.floor(target * 0.38));
    if (activeBubbles.length <= lowMark) {
      const toSpawn = Math.max(4, target - activeBubbles.length);
      spawnBubbleWave(toSpawn, 1200, false);
    }
  }

  function clearAllBubbles() {
    for (const tid of pendingWaveTimeouts) clearTimeout(tid);
    pendingWaveTimeouts = [];
    for (const b of activeBubbles) b.el.remove();
    activeBubbles.length = 0;
  }

  function bubbleLoop(now) {
    if (!bubblesEnabled || document.hidden) {
      bubbleRafId = null;
      return;
    }
    const dt = lastBubbleFrame ? Math.min(0.05, (now - lastBubbleFrame) / 1000) : 0.016;
    lastBubbleFrame = now;
    const t = now / 1000;
    const maxW = window.innerWidth;

    for (let i = activeBubbles.length - 1; i >= 0; i--) {
      const b = activeBubbles[i];
      b.y -= b.vy * dt;
      const sway = Math.sin(t * b.swaySpeed + b.phase) * b.swayAmp;
      b.x = Math.max(6, Math.min(maxW - b.size - 6, b.baseX + sway));
      const tilt = Math.cos(t * b.swaySpeed + b.phase) * b.tiltAmp;

      // Soft fade-in at bottom & fade-out near very top
      let alpha = 1;
      if (b.y > window.innerHeight - 30) {
        alpha = Math.max(0.15, 1 - (b.y - (window.innerHeight - 30)) / (b.size + 50));
      } else if (b.y < 76) {
        alpha = Math.max(0, (b.y + b.size * 0.4) / (76 + b.size * 0.4));
      }

      if (b.y < -b.size - 16) {
        b.el.remove();
        activeBubbles.splice(i, 1);
        continue;
      }
      b.el.style.opacity = alpha.toFixed(2);
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
    }

    if (activeBubbles.length <= 2) checkBubbleReplenish();
    bubbleRafId = requestAnimationFrame(bubbleLoop);
  }

  function startBubbleEngine(initialSpread = false) {
    if (!bubblesEnabled) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    if (activeBubbles.length === 0) {
      spawnBubbleWave(getTargetBubbleCount(), initialSpread ? 900 : 1400, initialSpread);
    }
    if (bubbleRafId === null && !document.hidden) {
      lastBubbleFrame = 0;
      bubbleRafId = requestAnimationFrame(bubbleLoop);
    }
    if (!refillTimerId) {
      refillTimerId = setInterval(() => {
        if (!bubblesEnabled || document.hidden) return;
        const target = getTargetBubbleCount();
        if (activeBubbles.length < target) {
          spawnSingleBubble(false);
        }
      }, 1700);
    }
  }

  function stopBubbleEngine() {
    if (bubbleRafId !== null) {
      cancelAnimationFrame(bubbleRafId);
      bubbleRafId = null;
    }
    if (refillTimerId) {
      clearInterval(refillTimerId);
      refillTimerId = null;
    }
    clearAllBubbles();
  }

  function setBubblesEnabled(enabled) {
    bubblesEnabled = Boolean(enabled);
    if (bubblesQuickToggle) bubblesQuickToggle.checked = bubblesEnabled;
    if (settingsBubblesToggle) settingsBubblesToggle.checked = bubblesEnabled;
    try { localStorage.setItem("omnidl-bubbles", String(bubblesEnabled)); } catch {}
    sfx.toggle(bubblesEnabled);
    if (bubblesEnabled) startBubbleEngine(true);
    else stopBubbleEngine();
  }

  function setBubbleSoundEnabled(enabled) {
    bubbleSoundEnabled = Boolean(enabled);
    try { localStorage.setItem("omnidl-bubble-sound", String(bubbleSoundEnabled)); } catch {}
    syncSfxUI();
    if (bubbleSoundEnabled) sfx.toggle(true);
  }

  function setSfxVolume(pct) {
    const clamped = Math.max(15, Math.min(100, Number(pct) || 70));
    sfxVolume = clamped / 100;
    try { localStorage.setItem("omnidl-sfx-vol", String(clamped)); } catch {}
    syncSfxUI();
  }

  function setActiveMood(moodKey, { wave = true, force = false, customProfile = null } = {}) {
    if (!force && moodManualOverride !== "auto") return;

    let validKey = "default";
    let profile = MOOD_PROFILES.default;
    let changed = false;

    if (moodKey === "ai" && customProfile && Array.isArray(customProfile.emojis) && customProfile.emojis.length >= 4) {
      validKey = "ai";
      profile = customProfile;
      const prevKey = activeAiMoodProfile ? `${activeAiMoodProfile.label}|${activeAiMoodProfile.emojis.join("")}` : "";
      const nextKey = `${customProfile.label}|${customProfile.emojis.join("")}`;
      changed = activeMood !== "ai" || prevKey !== nextKey;
      activeAiMoodProfile = customProfile;
      activeMood = "ai";
      document.body.dataset.mood = "ai";
      document.body.style.setProperty("--mood-color", customProfile.tint || "#a855f7");
      document.body.style.setProperty("--mood-color-2", customProfile.tint2 || "#e879f9");
    } else {
      validKey = MOOD_PROFILES[moodKey] ? moodKey : "default";
      changed = activeMood !== validKey;
      activeMood = validKey;
      profile = MOOD_PROFILES[validKey];
      document.body.dataset.mood = validKey;
      document.body.style.removeProperty("--mood-color");
      document.body.style.removeProperty("--mood-color-2");
    }

    if (moodPillEmoji) moodPillEmoji.textContent = profile.badgeEmoji;
    if (moodPillLabel) moodPillLabel.textContent = profile.label;

    // Live-morph the 6 giant die-cut stage stickers & mascot to match the active song/video vibe!
    syncStageStickers(profile);
    if (validKey === "ai" || validKey !== "default") {
      setHeroMascot(profile.badgeEmoji, `Vibe: ${profile.label}`);
    } else if (!isLoading && getRunningTasks().length === 0) {
      setHeroMascot("😎", "MP3 · MP4 · Playlists ×3 · Gratis");
    }

    if (wave && bubblesEnabled && changed) {
      // Gently replace older bubbles on mood switch and release a fresh mood wave!
      while (activeBubbles.length > 3) {
        const old = activeBubbles.shift();
        if (old) old.el.remove();
      }
      spawnBubbleWave(Math.min(8, getTargetBubbleCount()), 950, false);
      sfx.mood();
    }
  }

  function syncAiMoodSettingsUI() {
    if (settingsAiMoodToggle) {
      settingsAiMoodToggle.checked = aiMoodEnabled && aiMoodAvailable;
      settingsAiMoodToggle.disabled = !aiMoodAvailable;
    }
    if (settingsAiStatus) {
      if (!aiMoodAvailable) {
        settingsAiStatus.textContent = "NO DISPONIBLE";
        settingsAiStatus.classList.add("is-off");
      } else if (!aiMoodEnabled) {
        settingsAiStatus.textContent = "PAUSADO";
        settingsAiStatus.classList.add("is-off");
      } else {
        settingsAiStatus.textContent = "ACTIVO";
        settingsAiStatus.classList.remove("is-off");
      }
    }
    if (settingsAiDesc) {
      settingsAiDesc.textContent = !aiMoodAvailable
        ? "Detección contextual desactivada en este servidor"
        : aiMoodEnabled
          ? "Detecta el ambiente de cada enlace y elige emojis a medida"
          : "Usando detección rápida básica por palabras clave";
    }
  }

  function samplePlaylistItems(items, maxCount = 18) {
    const list = Array.isArray(items) ? items : [];
    if (list.length === 0) return [];
    const picked = [];
    if (list.length <= maxCount) {
      for (const it of list) picked.push(it);
    } else {
      const seen = new Set();
      for (let i = 0; i < maxCount; i++) {
        const idx = Math.round((i * (list.length - 1)) / Math.max(1, maxCount - 1));
        if (!seen.has(idx)) {
          seen.add(idx);
          picked.push(list[idx]);
        }
      }
    }
    return picked
      .map((it) => {
        const title = String(it && it.title ? it.title : "").trim();
        if (!title) return "";
        const artist = String(it && it.uploader ? it.uploader : "")
          .replace(/\s*-\s*Topic$/i, "")
          .trim();
        if (artist && !title.toLowerCase().includes(artist.toLowerCase())) {
          return `${title} - ${artist}`;
        }
        return title;
      })
      .filter(Boolean);
  }

  function updatePlaylistMoodBadge(profile) {
    if (!plMoodPill) return;
    if (!profile) {
      plMoodPill.classList.add("hidden");
      return;
    }
    const tags = Array.isArray(profile.mixTags) ? profile.mixTags.filter(Boolean) : [];
    const tagSuffix = tags.length >= 2 ? ` · ${tags.slice(0, 3).join(" / ")}` : "";
    plMoodPill.textContent = `${profile.badgeEmoji} Vibe: ${profile.label}${tagSuffix}`;
    plMoodPill.title = tags.length ? `Mezcla detectada: ${tags.join(" · ")}` : `Vibe: ${profile.label}`;
    plMoodPill.classList.toggle("is-ai", activeMood === "ai");
    plMoodPill.classList.remove("hidden");
  }

  function pulsePlaylistTrackBubbles(task, statusMap) {
    if (!task || !statusMap || !task.payload || !Array.isArray(task.payload.items)) return;
    if (!task.seenActiveUrls) task.seenActiveUrls = new Set();
    const newlyActive = [];
    for (const [itemUrl, st] of Object.entries(statusMap)) {
      if (st === "active" && !task.seenActiveUrls.has(itemUrl)) {
        task.seenActiveUrls.add(itemUrl);
        newlyActive.push(itemUrl);
      }
    }
    if (!newlyActive.length || !bubblesEnabled || moodManualOverride !== "auto") return;
    const now = Date.now();
    if (now - lastTrackPulseAt < 4500) return;

    for (const itemUrl of newlyActive) {
      const found = task.payload.items.find((it) => it && it.url === itemUrl);
      if (!found) continue;
      const trackMood = detectMusicMood({ title: found.title || "", uploader: found.artist || "" });
      if (trackMood && trackMood !== "default") {
        lastTrackPulseAt = now;
        spawnSingleBubble(false, trackMood);
        const tid = setTimeout(() => spawnSingleBubble(false, trackMood), 340);
        pendingWaveTimeouts.push(tid);
        break;
      }
    }
  }

  function setAiMoodEnabled(enabled) {
    aiMoodEnabled = Boolean(enabled);
    try { localStorage.setItem("omnidl-ai-mood", String(aiMoodEnabled)); } catch {}
    sfx.toggle(aiMoodEnabled);
    syncAiMoodSettingsUI();
    if (!aiMoodEnabled) {
      aiMoodReqSeq += 1;
      if (activeMood === "ai" && moodManualOverride === "auto") {
        if (currentMedia) {
          updateMoodFromText({
            title: currentMedia.title,
            uploader: currentMedia.uploader,
            extra: [...(currentMedia.tags || []), ...(currentMedia.categories || []), currentMedia.description_snippet],
          });
        } else if (currentPlaylist) {
          const detPl = updateMoodFromText({
            title: currentPlaylist.title,
            uploader: currentPlaylist.uploader,
            extra: samplePlaylistItems(currentPlaylist.items, 18),
          });
          updatePlaylistMoodBadge(MOOD_PROFILES[detPl] || MOOD_PROFILES.default);
        } else {
          setActiveMood("default", { wave: true });
        }
      }
    } else if (aiMoodAvailable && moodManualOverride === "auto") {
      if (currentMedia) {
        requestAiMoodForContent({
          mediaType: "single",
          title: currentMedia.title,
          uploader: currentMedia.uploader,
          platform: currentMedia.platform,
          url: currentMedia.spotify_url || currentMedia.webpage_url || "",
          tags: currentMedia.tags || [],
          categories: currentMedia.categories || [],
          descriptionSnippet: currentMedia.description_snippet || "",
        });
      } else if (currentPlaylist) {
        requestAiMoodForContent({
          mediaType: "playlist",
          title: currentPlaylist.title,
          uploader: currentPlaylist.uploader,
          platform: currentPlaylist.platform,
          url: currentPlaylist.webpage_url || "",
          sampleTitles: samplePlaylistItems(currentPlaylist.items, 18),
          totalItems: (currentPlaylist.items || []).length,
        });
      }
    }
  }

  async function requestAiMoodForContent(info) {
    if (!aiMoodEnabled || !aiMoodAvailable || moodManualOverride !== "auto") return;
    if (!info || !info.title) return;

    const reqSeq = ++aiMoodReqSeq;
    const specBadge = info.mediaType === "single" ? mediaQuickSpecs.querySelector(".mood-spec") : plMoodPill;
    if (specBadge) specBadge.classList.add("is-ai-loading");

    try {
      const res = await fetch("/api/ai-mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: info.title,
          uploader: info.uploader || "",
          platform: info.platform || "",
          media_type: info.mediaType === "playlist" ? "playlist" : "single",
          url: info.url || "",
          tags: info.tags || [],
          categories: info.categories || [],
          description_snippet: info.descriptionSnippet || "",
          sample_titles: info.sampleTitles || [],
          total_items: Number(info.totalItems) || 0,
        }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (reqSeq !== aiMoodReqSeq || moodManualOverride !== "auto" || !aiMoodEnabled) return;

      const m = data && data.mood;
      if (!m || !Array.isArray(m.emojis) || m.emojis.length < 4) return;

      const aiProfile = {
        label: m.label || "Ambiente",
        badgeEmoji: m.badge_emoji || m.emojis[0],
        emojis: m.emojis,
        tint: m.tint || "#a855f7",
        tint2: m.tint2 || "#e879f9",
        speed: Number(m.speed) || 1.0,
        isMixed: Boolean(m.is_mixed),
        mixTags: Array.isArray(m.mix_tags) ? m.mix_tags : [],
      };

      setActiveMood("ai", { wave: true, customProfile: aiProfile });

      if (info.mediaType === "single" && currentMedia && currentMedia.title === info.title) {
        const liveSpec = mediaQuickSpecs.querySelector(".mood-spec");
        if (liveSpec) {
          liveSpec.textContent = `${aiProfile.badgeEmoji} Vibe: ${aiProfile.label}`;
          liveSpec.classList.add("is-ai");
        }
      } else if (info.mediaType === "playlist" && currentPlaylist && currentPlaylist.title === info.title) {
        updatePlaylistMoodBadge(aiProfile);
      }
    } catch {
      // Quietly keep local keyword-based fallback mood
    } finally {
      const liveSpec = info.mediaType === "single" ? mediaQuickSpecs.querySelector(".mood-spec") : plMoodPill;
      if (liveSpec) liveSpec.classList.remove("is-ai-loading");
    }
  }

  function updateMoodChipUI() {
    if (!moodSelectorGrid) return;
    for (const chip of moodSelectorGrid.querySelectorAll(".mood-chip")) {
      chip.classList.toggle("active", chip.dataset.moodPick === moodManualOverride);
    }
  }

  function updateMoodFromText(parts) {
    if (moodManualOverride !== "auto") return activeMood;
    const detected = detectMusicMood(parts);
    setActiveMood(detected, { wave: true });
    return detected;
  }

  function initBubblesAndMoodControls() {
    try {
      const savedPops = Number(localStorage.getItem("omnidl-pops") || 0);
      if (!Number.isNaN(savedPops) && savedPops >= 0) poppedTotal = savedPops;
      if (localStorage.getItem("omnidl-bubbles") === "false") bubblesEnabled = false;
      if (localStorage.getItem("omnidl-ai-mood") === "false") aiMoodEnabled = false;
      if (localStorage.getItem("omnidl-bubble-sound") === "false") bubbleSoundEnabled = false;
      const savedVol = Number(localStorage.getItem("omnidl-sfx-vol") || 70);
      if (!Number.isNaN(savedVol) && savedVol >= 15 && savedVol <= 100) sfxVolume = savedVol / 100;
    } catch {}

    syncPopCounters(false);
    if (bubblesQuickToggle) bubblesQuickToggle.checked = bubblesEnabled;
    if (settingsBubblesToggle) settingsBubblesToggle.checked = bubblesEnabled;
    syncAiMoodSettingsUI();
    syncSfxUI();

    if (sfxMuteBtn) {
      sfxMuteBtn.addEventListener("click", () => setBubbleSoundEnabled(!bubbleSoundEnabled));
    }
    if (settingsSfxVol) {
      settingsSfxVol.addEventListener("input", () => setSfxVolume(settingsSfxVol.value));
      settingsSfxVol.addEventListener("change", () => sfx.select());
    }
    if (settingsSfxTest) {
      settingsSfxTest.addEventListener("click", () => sfx.complete());
    }

    if (moodPillBtn && moodPopover) {
      moodPillBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = moodPopover.classList.toggle("hidden");
        moodPillBtn.setAttribute("aria-expanded", String(!isHidden));
      });
      document.addEventListener("click", (e) => {
        if (!moodPopover.classList.contains("hidden") && !moodPopover.contains(e.target) && !moodPillBtn.contains(e.target)) {
          moodPopover.classList.add("hidden");
          moodPillBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (bubblesQuickToggle) bubblesQuickToggle.addEventListener("change", () => setBubblesEnabled(bubblesQuickToggle.checked));
    if (settingsBubblesToggle) settingsBubblesToggle.addEventListener("change", () => setBubblesEnabled(settingsBubblesToggle.checked));
    if (settingsAiMoodToggle) settingsAiMoodToggle.addEventListener("change", () => setAiMoodEnabled(settingsAiMoodToggle.checked));
    if (bubbleSoundToggle) bubbleSoundToggle.addEventListener("change", () => setBubbleSoundEnabled(bubbleSoundToggle.checked));
    if (settingsSoundToggle) settingsSoundToggle.addEventListener("change", () => setBubbleSoundEnabled(settingsSoundToggle.checked));

    if (moodSelectorGrid) {
      for (const chip of moodSelectorGrid.querySelectorAll(".mood-chip")) {
        chip.addEventListener("click", () => {
          const pick = chip.dataset.moodPick || "auto";
          moodManualOverride = pick;
          updateMoodChipUI();
          if (pick === "auto") {
            if (currentMedia) {
              updateMoodFromText({
                title: currentMedia.title,
                uploader: currentMedia.uploader,
                extra: [...(currentMedia.tags || []), ...(currentMedia.categories || []), currentMedia.description_snippet],
              });
              requestAiMoodForContent({
                mediaType: "single",
                title: currentMedia.title,
                uploader: currentMedia.uploader,
                platform: currentMedia.platform,
                url: currentMedia.spotify_url || currentMedia.webpage_url || "",
                tags: currentMedia.tags || [],
                categories: currentMedia.categories || [],
                descriptionSnippet: currentMedia.description_snippet || "",
              });
            } else if (currentPlaylist) {
              const plSamples = samplePlaylistItems(currentPlaylist.items, 18);
              const detPl = updateMoodFromText({
                title: currentPlaylist.title,
                uploader: currentPlaylist.uploader,
                extra: plSamples,
              });
              updatePlaylistMoodBadge(MOOD_PROFILES[detPl] || MOOD_PROFILES.default);
              requestAiMoodForContent({
                mediaType: "playlist",
                title: currentPlaylist.title,
                uploader: currentPlaylist.uploader,
                platform: currentPlaylist.platform,
                url: currentPlaylist.webpage_url || "",
                sampleTitles: plSamples,
                totalItems: (currentPlaylist.items || []).length,
              });
            } else {
              setActiveMood("default", { wave: true, force: true });
            }
          } else {
            aiMoodReqSeq += 1;
            setActiveMood(pick, { wave: true, force: true });
          }
        });
      }
    }

    if (spawnWaveBtn) {
      spawnWaveBtn.addEventListener("click", () => {
        if (!bubblesEnabled) setBubblesEnabled(true);
        spawnBubbleWave(7, 900, false);
        sfx.mood();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (bubbleRafId !== null) {
          cancelAnimationFrame(bubbleRafId);
          bubbleRafId = null;
        }
      } else if (bubblesEnabled && bubbleRafId === null) {
        lastBubbleFrame = 0;
        bubbleRafId = requestAnimationFrame(bubbleLoop);
      }
    });

    if (bubblesEnabled) startBubbleEngine(true);
  }

  // =========================================================
  // App Shell Navigation, Format Banners, Vibe Explorer & Settings
  // =========================================================
  function syncPlatformVisuals(platformKey) {
    const next = platformKey || "default";
    if (document.body.dataset.platform !== next) {
      document.body.dataset.platform = next;
    }
    for (const btn of platformTagBtns) {
      btn.classList.toggle("active", btn.dataset.p === next);
    }
  }

  function syncBusyMotion() {
    const runningCount = getRunningTasks().length;
    const busy = Boolean(isLoading || runningCount > 0);
    document.body.classList.toggle("is-busy", busy);
    if (mediaSleeve) {
      const focusedTask = focusedSingleTaskId ? findDownloadTask(focusedSingleTaskId) : null;
      const focusedActive = Boolean(
        focusedTask &&
          (focusedTask.status === "starting" ||
            focusedTask.status === "downloading" ||
            focusedTask.status === "processing")
      );
      mediaSleeve.classList.toggle("vinyl-out", Boolean(currentMedia && currentMode === "mp3"));
      mediaSleeve.classList.toggle(
        "vinyl-spinning",
        Boolean((focusedActive || isPreviewPlaying) && currentMedia && currentMode === "mp3")
      );
    }
  }

  function setPreferredMode(mode) {
    preferredMode = mode === "mp3" || mode === "mp4" ? mode : null;
    if (quickMp3Banner) quickMp3Banner.classList.toggle("active-choice", preferredMode === "mp3");
    if (quickMp4Banner) quickMp4Banner.classList.toggle("active-choice", preferredMode === "mp4");

    if (preferredMode) {
      urlInput.placeholder =
        preferredMode === "mp3"
          ? "Modo MP3 activo · Pega un link o busca una canción..."
          : "Modo MP4 activo · Pega un link o busca un video en HD/4K...";
    } else {
      urlInput.placeholder = DEFAULT_PLACEHOLDER;
    }

    if (currentMedia && !resultCard.classList.contains("hidden") && preferredMode) {
      switchMode(preferredMode);
      scrollCardToCenter(resultCard);
    } else if (currentPlaylist && !playlistCard.classList.contains("hidden") && preferredMode) {
      switchPlaylistMode(preferredMode);
      scrollCardToCenter(playlistCard);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => urlInput.focus(), 220);
    }
  }

  function setActiveNav(navKey) {
    for (const btn of navButtons) {
      btn.classList.toggle("active", btn.dataset.nav === navKey);
    }
  }

  function handleNavigation(navKey) {
    if (navKey === "settings") {
      openSettingsModal();
      return;
    }
    setActiveNav(navKey);
    if (navKey === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (navKey === "mp3") {
      setPreferredMode("mp3");
    } else if (navKey === "mp4") {
      setPreferredMode("mp4");
    } else if (navKey === "playlists") {
      urlInput.placeholder = "Pega una playlist pública de YouTube o Spotify (descarga ×3 en ZIP)...";
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => urlInput.focus(), 220);
    } else if (navKey === "favorites") {
      favoritesSection.classList.remove("hidden");
      renderFavorites(true);
      favoritesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (navKey === "history") {
      historySection.classList.remove("hidden");
      renderHistory(true);
      historySection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initShellInteractions() {
    for (const btn of navButtons) {
      btn.addEventListener("click", () => handleNavigation(btn.dataset.nav));
    }

    if (quickMp3Banner) {
      quickMp3Banner.addEventListener("click", () => {
        sfx.mode("mp3");
        setActiveNav("mp3");
        setPreferredMode(preferredMode === "mp3" && !currentMedia && !currentPlaylist ? null : "mp3");
      });
    }
    if (quickMp4Banner) {
      quickMp4Banner.addEventListener("click", () => {
        sfx.mode("mp4");
        setActiveNav("mp4");
        setPreferredMode(preferredMode === "mp4" && !currentMedia && !currentPlaylist ? null : "mp4");
      });
    }

    for (const btn of platformTagBtns) {
      btn.addEventListener("click", () => {
        const pKey = btn.dataset.p || "default";
        const isSame = document.body.dataset.platform === pKey && !urlInput.value.trim();
        if (isSame) {
          syncPlatformVisuals("default");
          urlInput.placeholder = DEFAULT_PLACEHOLDER;
        } else {
          syncPlatformVisuals(pKey);
          urlInput.placeholder = btn.dataset.hint || DEFAULT_PLACEHOLDER;
        }
        urlInput.focus();
      });
    }

    for (const card of vibeCards) {
      card.addEventListener("click", () => {
        const mood = card.dataset.vibeMood || "default";
        const query = card.dataset.vibeQuery || "";
        moodManualOverride = "auto";
        updateMoodChipUI();
        setActiveMood(mood, { wave: true, force: true });
        if (query) {
          urlInput.value = query;
          syncInputState();
          runDirectSearch(query);
        }
      });
    }

    for (const tCard of toolCards) {
      tCard.addEventListener("click", () => {
        const action = tCard.dataset.toolAction;
        if (action === "playlist") {
          handleNavigation("playlists");
        } else if (action === "chameleon") {
          openBgModal();
        } else if (action === "trim") {
          if (currentMedia && !resultCard.classList.contains("hidden")) {
            if (!trimEnabled && trimToggleBtn) trimToggleBtn.click();
            scrollCardToCenter(resultCard);
          } else {
            urlInput.placeholder = "Pega un enlace para recortar un tramo exacto (Inicio → Fin) o bajar .SRT...";
            window.scrollTo({ top: 0, behavior: "smooth" });
            setTimeout(() => urlInput.focus(), 220);
          }
        }
      });
    }
  }

  function syncSettingsDataCounters() {
    const hCount = sessionHistory.length;
    const fCount = favoriteItems.length;
    if (settingsHistCount) settingsHistCount.textContent = String(hCount);
    if (settingsFavCount) settingsFavCount.textContent = String(fCount);
    if (settingsClearHistoryBtn) settingsClearHistoryBtn.disabled = hCount === 0;
    if (settingsClearFavsBtn) settingsClearFavsBtn.disabled = fCount === 0;
  }

  function syncSettingsPreferencePills() {
    const curTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    for (const btn of settingsThemeBtns) {
      btn.classList.toggle("active", btn.dataset.themePick === curTheme);
    }
    for (const btn of settingsDefModeBtns) {
      btn.classList.toggle("active", btn.dataset.defMode === defaultFormatPref);
    }
    for (const btn of settingsMp3PrefBtns) {
      btn.classList.toggle("active", btn.dataset.mp3Pref === preferredMp3Bitrate);
    }
  }

  // =========================================================
  // Emoji Pop Studio: Living Reaction Mascot & Orbiting Stickers
  // =========================================================
  const MASCOT_FUN_FACES = ["😎", "🤩", "🎧", "🔥", "🥳", "🫶", "⚡", "🎵"];
  let mascotFunIdx = 0;

  function setHeroMascot(emoji, statusMsg = null) {
    if (heroMascotGlyph && emoji) {
      heroMascotGlyph.textContent = emoji;
    }
    if (heroMoodMascot) {
      heroMoodMascot.classList.remove("is-reacting");
      void heroMoodMascot.offsetWidth;
      heroMoodMascot.classList.add("is-reacting");
    }
    if (heroStatusText && statusMsg) {
      heroStatusText.textContent = statusMsg;
    }
  }

  function syncStageStickers(profile) {
    if (!stageStickers.length || !profile || !Array.isArray(profile.emojis) || !profile.emojis.length) return;
    const pool = profile.emojis;
    const count = stageStickers.length;
    stageStickers.forEach((btn, idx) => {
      const pickIdx =
        pool.length > count && count > 1
          ? Math.round((idx * (pool.length - 1)) / (count - 1))
          : idx % pool.length;
      const nextGlyph = pool[pickIdx];
      setTimeout(() => {
        btn.textContent = nextGlyph;
        btn.classList.remove("is-popping");
        void btn.offsetWidth;
        btn.classList.add("is-popping");
      }, idx * 45);
    });
  }

  function initEmojiPopInteractions() {
    if (heroMoodMascot) {
      heroMoodMascot.addEventListener("click", () => {
        mascotFunIdx = (mascotFunIdx + 1) % MASCOT_FUN_FACES.length;
        const face = MASCOT_FUN_FACES[mascotFunIdx];
        const rect = heroMoodMascot.getBoundingClientRect();
        playPopSound();
        spawnPopBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, "var(--accent)", face);
        setHeroMascot(face);
      });
    }

    for (const sticker of stageStickers) {
      sticker.addEventListener("click", () => {
        const rect = sticker.getBoundingClientRect();
        const glyph = sticker.textContent || "✨";
        const prof = getCurrentMoodProfile();
        playPopSound();
        spawnPopBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, prof.tint || "#ff6b8b", glyph);
        poppedTotal += 1;
        try { localStorage.setItem("omnidl-pops", String(poppedTotal)); } catch {}
        syncPopCounters(true);
        // Swap to another emoji from active vibe with elastic bounce!
        const pool = prof.emojis || MASCOT_FUN_FACES;
        const next = pool[Math.floor(Math.random() * pool.length)];
        sticker.textContent = next;
        sticker.classList.remove("is-popping");
        void sticker.offsetWidth;
        sticker.classList.add("is-popping");
      });
    }
  }

  function openSettingsModal() {
    if (!settingsModal) return;
    if (settingsEmbedToggle) settingsEmbedToggle.checked = embedThumbToggle.checked;
    if (settingsSaveToggle && askSaveToggle) settingsSaveToggle.checked = askSaveToggle.checked;
    if (settingsSaveRow) settingsSaveRow.classList.toggle("hidden", !supportsSavePicker);
    syncPopCounters(false);
    syncSettingsPreferencePills();
    syncSettingsDataCounters();
    syncChameleonLabels();
    syncAiMoodSettingsUI();
    settingsModal.classList.remove("hidden");
  }

  function closeSettingsModal() {
    if (settingsModal) settingsModal.classList.add("hidden");
  }

  function initSettingsModal() {
    try {
      const savedFmt = localStorage.getItem("omnidl-default-format");
      if (savedFmt === "mp4" || savedFmt === "mp3" || savedFmt === "auto") defaultFormatPref = savedFmt;
      const savedMp3 = localStorage.getItem("omnidl-pref-mp3");
      if (savedMp3 === "192" || savedMp3 === "320" || savedMp3 === "auto") preferredMp3Bitrate = savedMp3;
    } catch {}
    syncSettingsPreferencePills();

    if (closeSettingsBtn) closeSettingsBtn.addEventListener("click", closeSettingsModal);
    if (settingsModal) {
      settingsModal.addEventListener("click", (e) => {
        if (e.target === settingsModal) closeSettingsModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSettingsModal();
        closeBgModal();
        if (moodPopover) moodPopover.classList.add("hidden");
      }
    });
    if (settingsOpenBgBtn) {
      settingsOpenBgBtn.addEventListener("click", () => {
        closeSettingsModal();
        openBgModal();
      });
    }
    if (settingsEmbedToggle) {
      try {
        if (localStorage.getItem("omnidl-embed-thumb") === "false") {
          embedThumbToggle.checked = false;
          plEmbedThumbToggle.checked = false;
          settingsEmbedToggle.checked = false;
        }
      } catch {}
      const syncEmbed = (val) => {
        embedThumbToggle.checked = val;
        plEmbedThumbToggle.checked = val;
        settingsEmbedToggle.checked = val;
        sfx.toggle(val);
        try { localStorage.setItem("omnidl-embed-thumb", String(val)); } catch {}
      };
      settingsEmbedToggle.addEventListener("change", () => syncEmbed(settingsEmbedToggle.checked));
      embedThumbToggle.addEventListener("change", () => syncEmbed(embedThumbToggle.checked));
      plEmbedThumbToggle.addEventListener("change", () => syncEmbed(plEmbedThumbToggle.checked));
    }
    if (settingsSaveToggle && supportsSavePicker) {
      settingsSaveToggle.addEventListener("change", () => {
        const val = settingsSaveToggle.checked;
        if (askSaveToggle) askSaveToggle.checked = val;
        if (plAskSaveToggle) plAskSaveToggle.checked = val;
        sfx.toggle(val);
        try { localStorage.setItem("omnidl-ask-save", String(val)); } catch {}
      });
    }
    for (const btn of settingsThemeBtns) {
      btn.addEventListener("click", () => {
        const pick = btn.dataset.themePick === "light" ? "light" : "dark";
        sfx.toggle(pick === "dark");
        applyTheme(pick);
      });
    }
    for (const btn of document.querySelectorAll("[data-design-pick]")) {
      btn.addEventListener("click", () => {
        const pick = btn.dataset.designPick || "papeldrop";
        if (pick === "emoji") return;
        sfx.mode("mp4");
        document.cookie = `omnidl_design_v3=${pick}; path=/; max-age=31536000; SameSite=Lax`;
        window.location.href = `/?design=${pick}`;
      });
    }
    for (const btn of settingsDefModeBtns) {
      btn.addEventListener("click", () => {
        const pick = btn.dataset.defMode || "auto";
        if (pick !== "auto" && pick !== "mp4" && pick !== "mp3") return;
        defaultFormatPref = pick;
        try { localStorage.setItem("omnidl-default-format", pick); } catch {}
        sfx.select();
        syncSettingsPreferencePills();
      });
    }
    for (const btn of settingsMp3PrefBtns) {
      btn.addEventListener("click", () => {
        const pick = btn.dataset.mp3Pref || "auto";
        if (pick !== "auto" && pick !== "192" && pick !== "320") return;
        preferredMp3Bitrate = pick;
        try { localStorage.setItem("omnidl-pref-mp3", pick); } catch {}
        sfx.select();
        syncSettingsPreferencePills();
        if (currentMedia && currentMode === "mp3") renderQualityOptions();
        if (currentPlaylist && plMode === "mp3") renderPlaylistPresets();
      });
    }
    if (settingsResetPops) {
      settingsResetPops.addEventListener("click", () => {
        poppedTotal = 0;
        try { localStorage.setItem("omnidl-pops", "0"); } catch {}
        sfx.click();
        syncPopCounters(false);
      });
    }
    if (settingsClearHistoryBtn) {
      settingsClearHistoryBtn.addEventListener("click", () => {
        if (sessionHistory.length === 0) return;
        sessionHistory = [];
        saveHistory();
        renderHistory(false);
        sfx.click();
        syncSettingsDataCounters();
      });
    }
    if (settingsClearFavsBtn) {
      settingsClearFavsBtn.addEventListener("click", () => {
        if (favoriteItems.length === 0) return;
        favoriteItems = [];
        saveFavorites();
        syncCurrentFavoriteButtons();
        renderFavorites(false);
        renderHistory(false);
        sfx.click();
        syncSettingsDataCounters();
      });
    }
  }

  // =========================================================
  // Custom Hero Background Studio + Auto Chameleon Palette Engine
  // =========================================================
  const DEFAULT_HERO_BG = "/static/assets/hero-banner.jpg";
  const BG_DB_NAME = "omnidl-media-db";
  const BG_STORE_NAME = "hero_bg";
  const CHAMELEON_CSS_VARS = [
    "--accent",
    "--accent-2",
    "--accent-3",
    "--accent-soft",
    "--accent-border",
    "--accent-glow",
    "--border",
    "--border-strong",
    "--bg",
    "--bg-2",
    "--surface",
    "--surface-solid",
    "--surface-2",
    "--surface-hover",
    "--chameleon-hue-shift",
  ];
  let activeBgObjectUrl = null;
  let heroBgPrefs = { dim: 50, blur: 0, pos: "center 22%", mode: "default" };
  let chameleonEnabled = true;
  let chameleonPalette = null; // { h1, h2 }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return [h, s, l];
  }

  function friendlyHueName(h) {
    const hue = ((h % 360) + 360) % 360;
    if (hue < 16 || hue >= 344) return "Rojo Carmesí";
    if (hue < 42) return "Naranja Fuego";
    if (hue < 68) return "Dorado Solar";
    if (hue < 150) return "Verde Neón";
    if (hue < 195) return "Cian Eléctrico";
    if (hue < 245) return "Azul Cobalto";
    if (hue < 292) return "Violeta Neón";
    if (hue < 326) return "Magenta Fucsia";
    return "Rosa Neón";
  }

  function sampleDominantHues(sourceEl) {
    try {
      const sw = 56;
      const sh = 56;
      const canvas = document.createElement("canvas");
      canvas.width = sw;
      canvas.height = sh;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(sourceEl, 0, 0, sw, sh);
      const data = ctx.getImageData(0, 0, sw, sh).data;

      const BINS = 24;
      const binWeight = new Float64Array(BINS);
      const binHueSum = new Float64Array(BINS);
      let totalWeight = 0;

      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 120) continue;
        const [h, s, l] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
        if (l < 0.11 || l > 0.92 || s < 0.14) continue;
        const lumScore = Math.max(0.18, 1 - Math.abs(l - 0.52) * 1.45);
        const w = (s * s + 0.08) * lumScore;
        const idx = Math.floor(((h % 360) / 360) * BINS) % BINS;
        binWeight[idx] += w;
        binHueSum[idx] += h * w;
        totalWeight += w;
      }

      if (totalWeight < 0.25) return null;

      let bestIdx = 0;
      for (let i = 1; i < BINS; i++) {
        if (binWeight[i] > binWeight[bestIdx]) bestIdx = i;
      }
      const h1 = Math.round(binHueSum[bestIdx] / (binWeight[bestIdx] || 1)) % 360;

      // Look for a strong secondary hue at least 35° away for rich dual-tone gradients
      let secondIdx = -1;
      let secondBest = 0;
      for (let i = 0; i < BINS; i++) {
        if (binWeight[i] <= 0) continue;
        const candH = binHueSum[i] / binWeight[i];
        const dist = Math.min(Math.abs(candH - h1), 360 - Math.abs(candH - h1));
        if (dist >= 35 && dist <= 155 && binWeight[i] > secondBest) {
          secondBest = binWeight[i];
          secondIdx = i;
        }
      }

      const h2 =
        secondIdx >= 0 && secondBest >= binWeight[bestIdx] * 0.24
          ? Math.round(binHueSum[secondIdx] / binWeight[secondIdx]) % 360
          : (h1 + 30) % 360;

      return { h1, h2 };
    } catch {
      return null;
    }
  }

  function syncChameleonLabels() {
    if (bgChameleonToggle) bgChameleonToggle.checked = chameleonEnabled;
    if (settingsChameleonToggle) settingsChameleonToggle.checked = chameleonEnabled;
    if (toolChameleonBadge) {
      toolChameleonBadge.textContent = chameleonEnabled
        ? (chameleonPalette ? friendlyHueName(chameleonPalette.h1).toUpperCase() : "ACTIVO")
        : "PAUSADO";
    }
    if (chameleonStatusLabel) {
      if (!chameleonEnabled) {
        chameleonStatusLabel.textContent = "Camaleón pausado · Paleta original";
      } else if (chameleonPalette) {
        chameleonStatusLabel.textContent = `Paleta activa: ${friendlyHueName(chameleonPalette.h1)} (${chameleonPalette.h1}°)`;
      } else {
        chameleonStatusLabel.textContent = "Paleta: Violeta original";
      }
    }
    if (settingsChameleonSub) {
      if (!chameleonEnabled) {
        settingsChameleonSub.textContent = "Pausado · Usando paleta violeta original";
      } else if (chameleonPalette) {
        settingsChameleonSub.textContent = `Activo · Paleta ${friendlyHueName(chameleonPalette.h1)} (${chameleonPalette.h1}°)`;
      } else {
        settingsChameleonSub.textContent = "Adapta colores y tarjetas MP3/MP4 a tu fondo";
      }
    }
  }

  function clearChameleonPalette(forgetExtracted = false) {
    if (forgetExtracted) chameleonPalette = null;
    const rootStyle = document.documentElement.style;
    for (const v of CHAMELEON_CSS_VARS) rootStyle.removeProperty(v);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (metaThemeColor) metaThemeColor.setAttribute("content", isLight ? "#f5f2fc" : "#07050f");
    syncChameleonLabels();
  }

  function applyChameleonPalette(palette) {
    if (!palette) {
      clearChameleonPalette(true);
      return;
    }
    const prevPalette = chameleonPalette;
    chameleonPalette = palette;
    if (!chameleonEnabled || heroBgPrefs.mode !== "custom") {
      clearChameleonPalette(false);
      return;
    }
    if (!prevPalette || prevPalette.h1 !== palette.h1) {
      sfx.chameleon();
    }

    const { h1, h2 } = palette;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const rootStyle = document.documentElement.style;

    // Native purple artwork in card-mp3.jpg & card-mp4.jpg sits around ~275deg
    const hueShift = Math.round(((h1 - 275 + 540) % 360) - 180);
    rootStyle.setProperty("--chameleon-hue-shift", `${hueShift}deg`);

    if (isLight) {
      rootStyle.setProperty("--bg", `hsl(${h1}, 42%, 96%)`);
      rootStyle.setProperty("--bg-2", `hsl(${h1}, 38%, 91%)`);
      rootStyle.setProperty("--surface", `rgba(255, 255, 255, 0.92)`);
      rootStyle.setProperty("--surface-solid", `#ffffff`);
      rootStyle.setProperty("--surface-2", `hsl(${h1}, 42%, 94%)`);
      rootStyle.setProperty("--surface-hover", `hsl(${h1}, 38%, 88%)`);
      rootStyle.setProperty("--border", `hsla(${h1}, 70%, 42%, 0.24)`);
      rootStyle.setProperty("--border-strong", `hsla(${h1}, 75%, 44%, 0.45)`);
      rootStyle.setProperty("--accent", `hsl(${h1}, 76%, 45%)`);
      rootStyle.setProperty("--accent-2", `hsl(${h1}, 82%, 52%)`);
      rootStyle.setProperty("--accent-3", `hsl(${h2}, 80%, 50%)`);
      rootStyle.setProperty("--accent-soft", `hsla(${h1}, 78%, 48%, 0.12)`);
      rootStyle.setProperty("--accent-border", `hsla(${h1}, 78%, 46%, 0.42)`);
      rootStyle.setProperty("--accent-glow", `hsla(${h1}, 82%, 50%, 0.28)`);
      if (metaThemeColor) metaThemeColor.setAttribute("content", `hsl(${h1}, 42%, 96%)`);
    } else {
      rootStyle.setProperty("--bg", `hsl(${h1}, 44%, 4.5%)`);
      rootStyle.setProperty("--bg-2", `hsl(${h1}, 38%, 8.5%)`);
      rootStyle.setProperty("--surface", `hsla(${h1}, 38%, 10%, 0.88)`);
      rootStyle.setProperty("--surface-solid", `hsl(${h1}, 36%, 10%)`);
      rootStyle.setProperty("--surface-2", `hsl(${h1}, 34%, 14.5%)`);
      rootStyle.setProperty("--surface-hover", `hsl(${h1}, 34%, 19%)`);
      rootStyle.setProperty("--border", `hsla(${h1}, 78%, 62%, 0.26)`);
      rootStyle.setProperty("--border-strong", `hsla(${h1}, 86%, 70%, 0.5)`);
      rootStyle.setProperty("--accent", `hsl(${h1}, 82%, 54%)`);
      rootStyle.setProperty("--accent-2", `hsl(${h1}, 88%, 70%)`);
      rootStyle.setProperty("--accent-3", `hsl(${h2}, 86%, 66%)`);
      rootStyle.setProperty("--accent-soft", `hsla(${h1}, 82%, 56%, 0.19)`);
      rootStyle.setProperty("--accent-border", `hsla(${h1}, 85%, 64%, 0.52)`);
      rootStyle.setProperty("--accent-glow", `hsla(${h1}, 86%, 60%, 0.48)`);
      if (metaThemeColor) metaThemeColor.setAttribute("content", `hsl(${h1}, 44%, 6%)`);
    }

    syncChameleonLabels();
  }

  function triggerChameleonFromImage(src, isObjectUrl) {
    if (heroBgPrefs.mode !== "custom") {
      clearChameleonPalette(true);
      return;
    }
    const sampleImg = (url, allowProxyFallback) => {
      const probe = new Image();
      if (!isObjectUrl && /^https?:\/\//i.test(url)) probe.crossOrigin = "anonymous";
      probe.onload = () => {
        const pal = sampleDominantHues(probe);
        if (pal) {
          applyChameleonPalette(pal);
        } else if (allowProxyFallback && /^https?:\/\//i.test(url)) {
          sampleImg(`/api/thumbnail?url=${encodeURIComponent(url)}`, false);
        }
      };
      probe.onerror = () => {
        if (allowProxyFallback && /^https?:\/\//i.test(url)) {
          sampleImg(`/api/thumbnail?url=${encodeURIComponent(url)}`, false);
        }
      };
      probe.src = url;
    };
    sampleImg(src, !isObjectUrl);
  }

  function triggerChameleonFromVideo(videoEl) {
    if (!videoEl || heroBgPrefs.mode !== "custom") return;
    let sampled = false;
    const trySample = () => {
      if (sampled || videoEl.readyState < 2 || videoEl.videoWidth <= 0) return;
      const pal = sampleDominantHues(videoEl);
      if (pal) {
        sampled = true;
        applyChameleonPalette(pal);
      }
    };
    videoEl.addEventListener("loadeddata", trySample, { once: true });
    videoEl.addEventListener("timeupdate", () => {
      if (!sampled && videoEl.currentTime >= 0.25) trySample();
    });
    if (videoEl.readyState >= 2) trySample();
  }

  function setChameleonEnabled(enabled) {
    chameleonEnabled = Boolean(enabled);
    try { localStorage.setItem("omnidl-chameleon", String(chameleonEnabled)); } catch {}
    sfx.toggle(chameleonEnabled);
    if (!chameleonEnabled) {
      clearChameleonPalette(false);
    } else if (heroBgPrefs.mode === "custom") {
      if (chameleonPalette) {
        applyChameleonPalette(chameleonPalette);
      } else if (heroBgVideo && !heroBgVideo.classList.contains("hidden")) {
        triggerChameleonFromVideo(heroBgVideo);
      } else if (heroBgImg && !heroBgImg.classList.contains("hidden") && heroBgImg.src) {
        triggerChameleonFromImage(heroBgImg.src, heroBgImg.src.startsWith("blob:"));
      }
    }
    syncChameleonLabels();
  }

  function openBgDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB no disponible"));
        return;
      }
      const req = indexedDB.open(BG_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(BG_STORE_NAME)) {
          db.createObjectStore(BG_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("Error abriendo IndexedDB"));
    });
  }

  async function idbGetHeroBg() {
    try {
      const db = await openBgDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(BG_STORE_NAME, "readonly");
        const req = tx.objectStore(BG_STORE_NAME).get("current");
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  async function idbSaveHeroBg(record) {
    try {
      const db = await openBgDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(BG_STORE_NAME, "readwrite");
        tx.objectStore(BG_STORE_NAME).put(record, "current");
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {}
  }

  async function idbDeleteHeroBg() {
    try {
      const db = await openBgDb();
      await new Promise((resolve) => {
        const tx = db.transaction(BG_STORE_NAME, "readwrite");
        tx.objectStore(BG_STORE_NAME).delete("current");
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {}
  }

  function isVideoTypeOrName(mime, nameOrUrl) {
    const m = String(mime || "").toLowerCase();
    if (m.startsWith("video/")) return true;
    const clean = String(nameOrUrl || "").split("?")[0].split("#")[0].toLowerCase();
    return /\.(mp4|webm|ogv|ogg|mov|m4v|mkv)$/.test(clean);
  }

  function isSupportedBgFile(file) {
    if (!file) return false;
    const m = String(file.type || "").toLowerCase();
    if (m.startsWith("image/") || m.startsWith("video/")) return true;
    return /\.(gif|svg|png|jpe?g|webp|avif|bmp|ico|mp4|webm|ogv|ogg|mov|m4v|mkv)$/i.test(file.name || "");
  }

  function showBgError(msg) {
    if (!bgModalError) return;
    if (!msg) {
      bgModalError.textContent = "";
      bgModalError.classList.add("hidden");
    } else {
      bgModalError.textContent = msg;
      bgModalError.classList.remove("hidden");
    }
  }

  function revokeBgObjectUrl() {
    if (activeBgObjectUrl) {
      try { URL.revokeObjectURL(activeBgObjectUrl); } catch {}
      activeBgObjectUrl = null;
    }
  }

  function saveBgPrefs() {
    try { localStorage.setItem("omnidl-hero-bg-prefs", JSON.stringify(heroBgPrefs)); } catch {}
  }

  function applyHeroBgTuning() {
    if (!heroStage) return;
    const dim = Math.max(0, Math.min(88, Number(heroBgPrefs.dim) || 0));
    const blur = Math.max(0, Math.min(16, Number(heroBgPrefs.blur) || 0));
    const pos = heroBgPrefs.pos || "center 22%";

    heroStage.style.setProperty("--hero-dim", (dim / 100).toFixed(2));
    heroStage.style.setProperty("--hero-blur", `${blur}px`);
    heroStage.style.setProperty("--hero-blur-scale", String(blur));
    heroStage.style.setProperty("--hero-pos", pos);

    if (bgDimRange) bgDimRange.value = String(dim);
    if (bgDimVal) bgDimVal.textContent = `${dim}%`;
    if (bgBlurRange) bgBlurRange.value = String(blur);
    if (bgBlurVal) bgBlurVal.textContent = `${blur}px`;

    for (const btn of bgPosBtns) {
      btn.classList.toggle("active", btn.dataset.bgPos === pos);
    }
    for (const btn of bgPresetBtns) {
      btn.classList.toggle("active", btn.dataset.bgPreset === heroBgPrefs.mode);
    }
  }

  function setHeroMediaElement(kind, src, statusText, isObjectUrl = false) {
    if (!heroBgImg || !heroBgVideo) return;
    if (!isObjectUrl) revokeBgObjectUrl();

    if (kind === "minimal" || !src) {
      if (heroStage) heroStage.classList.remove("has-custom-bg");
      heroBgImg.classList.add("hidden");
      heroBgImg.removeAttribute("src");
      heroBgVideo.pause();
      heroBgVideo.classList.add("hidden");
      heroBgVideo.removeAttribute("src");
      heroBgVideo.load();
      clearChameleonPalette(true);
    } else if (kind === "video") {
      if (heroStage) heroStage.classList.add("has-custom-bg");
      heroBgImg.classList.add("hidden");
      heroBgImg.removeAttribute("src");
      heroBgVideo.onerror = () => {
        showBgError("No se pudo reproducir ese video de fondo. Prueba MP4 o WebM.");
      };
      heroBgVideo.src = src;
      heroBgVideo.muted = true;
      heroBgVideo.loop = true;
      heroBgVideo.playsInline = true;
      heroBgVideo.classList.remove("hidden");
      heroBgVideo.load();
      heroBgVideo.play().catch(() => {});
      triggerChameleonFromVideo(heroBgVideo);
    } else {
      if (heroStage) heroStage.classList.add("has-custom-bg");
      heroBgVideo.pause();
      heroBgVideo.classList.add("hidden");
      heroBgVideo.removeAttribute("src");
      heroBgImg.onerror = () => {
        if (!isObjectUrl && /^https?:\/\//i.test(src)) {
          heroBgImg.onerror = null;
          setHeroMediaElement("video", src, statusText, false);
        } else {
          showBgError("No se pudo cargar esa imagen/GIF de fondo.");
        }
      };
      heroBgImg.src = src;
      heroBgImg.classList.remove("hidden");
      if (heroBgPrefs.mode === "custom") {
        triggerChameleonFromImage(src, isObjectUrl);
      } else {
        clearChameleonPalette(true);
      }
    }

    if (bgCurrentStatus && statusText) {
      bgCurrentStatus.textContent = statusText;
    }
    if (settingsBgSummary && statusText) {
      settingsBgSummary.textContent = statusText.replace(/^Fondo actual:\s*/i, "");
    }
  }

  function formatCompactFileSize(bytes) {
    if (!bytes || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  async function applyUploadedBgFile(file) {
    showBgError("");
    if (!isSupportedBgFile(file)) {
      showBgError("Formato no compatible. Usa GIF, MP4, WebM, SVG, JPG, PNG, WebP o AVIF.");
      return;
    }
    const kind = isVideoTypeOrName(file.type, file.name) ? "video" : "image";
    revokeBgObjectUrl();
    const objUrl = URL.createObjectURL(file);
    activeBgObjectUrl = objUrl;

    heroBgPrefs.mode = "custom";
    saveBgPrefs();
    applyHeroBgTuning();

    const kindTag = kind === "video" ? "Video" : /\.gif$/i.test(file.name) ? "GIF" : /\.svg$/i.test(file.name) ? "SVG" : "Imagen";
    const sizeStr = formatCompactFileSize(file.size);
    const label = `Fondo actual: ${kindTag} · ${file.name}${sizeStr ? ` (${sizeStr})` : ""}`;
    setHeroMediaElement(kind, objUrl, label, true);

    await idbSaveHeroBg({
      source: "file",
      kind,
      name: file.name,
      mime: file.type || "",
      size: file.size || 0,
      blob: file,
    });
  }

  async function applyRemoteBgUrl(rawUrl) {
    showBgError("");
    const cleaned = (rawUrl || "").trim();
    if (!cleaned || !/^https?:\/\//i.test(cleaned)) {
      showBgError("Pega una URL válida que empiece con https:// o http://");
      return;
    }
    const kind = isVideoTypeOrName("", cleaned) ? "video" : "image";
    heroBgPrefs.mode = "custom";
    saveBgPrefs();
    applyHeroBgTuning();

    const shortHost = cleaned.replace(/^https?:\/\//i, "").slice(0, 48);
    setHeroMediaElement(kind, cleaned, `Fondo actual: URL · ${shortHost}`, false);
    await idbSaveHeroBg({
      source: "url",
      kind,
      url: cleaned,
    });
  }

  async function applyBgPreset(preset) {
    showBgError("");
    await idbDeleteHeroBg();
    if (preset === "minimal") {
      heroBgPrefs.mode = "minimal";
      saveBgPrefs();
      applyHeroBgTuning();
      setHeroMediaElement("minimal", "", "Fondo actual: Limpio Minimal", false);
    } else {
      heroBgPrefs = { dim: 50, blur: 0, pos: "center 22%", mode: "default" };
      saveBgPrefs();
      applyHeroBgTuning();
      setHeroMediaElement("minimal", "", "Fondo actual: Emoji Pop (Original)", false);
    }
    if (bgUrlInput) bgUrlInput.value = "";
    if (bgFileInput) bgFileInput.value = "";
  }

  function openBgModal() {
    if (!bgModal) return;
    showBgError("");
    applyHeroBgTuning();
    bgModal.classList.remove("hidden");
  }

  function closeBgModal() {
    if (bgModal) bgModal.classList.add("hidden");
  }

  async function initHeroBackgroundStudio() {
    try {
      if (localStorage.getItem("omnidl-chameleon") === "false") chameleonEnabled = false;
      const savedPrefs = localStorage.getItem("omnidl-hero-bg-prefs");
      if (savedPrefs) {
        const parsed = JSON.parse(savedPrefs);
        if (parsed && typeof parsed === "object") {
          heroBgPrefs = { ...heroBgPrefs, ...parsed };
        }
      }
    } catch {}
    syncChameleonLabels();
    applyHeroBgTuning();

    // Restore persisted custom background (minimal, file blob in IndexedDB, or remote URL)
    if (heroBgPrefs.mode === "minimal") {
      setHeroMediaElement("minimal", "", "Fondo actual: Solo degradado oscuro", false);
    } else {
      const savedMedia = await idbGetHeroBg();
      if (savedMedia && savedMedia.source === "file" && savedMedia.blob) {
        const objUrl = URL.createObjectURL(savedMedia.blob);
        activeBgObjectUrl = objUrl;
        const sizeStr = formatCompactFileSize(savedMedia.size || savedMedia.blob.size);
        const kindTag = savedMedia.kind === "video" ? "Video" : /\.gif$/i.test(savedMedia.name || "") ? "GIF" : /\.svg$/i.test(savedMedia.name || "") ? "SVG" : "Imagen";
        setHeroMediaElement(
          savedMedia.kind || "image",
          objUrl,
          `Fondo actual: ${kindTag} · ${savedMedia.name || "Personalizado"}${sizeStr ? ` (${sizeStr})` : ""}`,
          true
        );
      } else if (savedMedia && savedMedia.source === "url" && savedMedia.url) {
        const shortHost = savedMedia.url.replace(/^https?:\/\//i, "").slice(0, 48);
        setHeroMediaElement(savedMedia.kind || "image", savedMedia.url, `Fondo actual: URL · ${shortHost}`, false);
        if (bgUrlInput) bgUrlInput.value = savedMedia.url;
      }
    }

    if (openBgModalBtn) openBgModalBtn.addEventListener("click", openBgModal);
    if (closeBgModalBtn) closeBgModalBtn.addEventListener("click", closeBgModal);
    if (bgDoneBtn) bgDoneBtn.addEventListener("click", closeBgModal);
    if (bgModal) {
      bgModal.addEventListener("click", (e) => {
        if (e.target === bgModal) closeBgModal();
      });
    }

    if (bgFileInput) {
      bgFileInput.addEventListener("change", () => {
        const file = bgFileInput.files && bgFileInput.files[0];
        if (file) applyUploadedBgFile(file);
      });
    }

    if (bgDropzone) {
      ["dragenter", "dragover"].forEach((ev) => {
        bgDropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          bgDropzone.classList.add("drag-over");
        });
      });
      ["dragleave", "drop"].forEach((ev) => {
        bgDropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          bgDropzone.classList.remove("drag-over");
        });
      });
      bgDropzone.addEventListener("drop", (e) => {
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) applyUploadedBgFile(file);
      });
    }

    if (bgUrlForm) {
      bgUrlForm.addEventListener("submit", (e) => {
        e.preventDefault();
        applyRemoteBgUrl(bgUrlInput ? bgUrlInput.value : "");
      });
    }

    for (const btn of bgPresetBtns) {
      btn.addEventListener("click", () => applyBgPreset(btn.dataset.bgPreset || "default"));
    }

    if (bgDimRange) {
      bgDimRange.addEventListener("input", () => {
        heroBgPrefs.dim = Number(bgDimRange.value);
        saveBgPrefs();
        applyHeroBgTuning();
      });
    }
    if (bgBlurRange) {
      bgBlurRange.addEventListener("input", () => {
        heroBgPrefs.blur = Number(bgBlurRange.value);
        saveBgPrefs();
        applyHeroBgTuning();
      });
    }
    for (const btn of bgPosBtns) {
      btn.addEventListener("click", () => {
        heroBgPrefs.pos = btn.dataset.bgPos || "center 22%";
        saveBgPrefs();
        applyHeroBgTuning();
      });
    }
    if (bgChameleonToggle) {
      bgChameleonToggle.addEventListener("change", () => setChameleonEnabled(bgChameleonToggle.checked));
    }
    if (settingsChameleonToggle) {
      settingsChameleonToggle.addEventListener("change", () => setChameleonEnabled(settingsChameleonToggle.checked));
    }
    if (bgResetBtn) {
      bgResetBtn.addEventListener("click", () => applyBgPreset("default"));
    }

    document.addEventListener("visibilitychange", () => {
      if (!heroBgVideo || heroBgVideo.classList.contains("hidden")) return;
      if (document.hidden) heroBgVideo.pause();
      else heroBgVideo.play().catch(() => {});
    });
  }

  // =========================================================
  // Utilities
  // =========================================================
  function looksLikeUrl(text) {
    const val = (text || "").trim();
    if (!val || /\s/.test(val)) return false;
    if (/^https?:\/\//i.test(val)) return true;
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(val);
  }

  function detectInputModeAndTheme(text) {
    const val = (text || "").trim();
    if (!val) {
      syncPlatformVisuals("default");
      urlInput.placeholder = DEFAULT_PLACEHOLDER;
      detectedPlatformIcon.innerHTML = LINK_SVG;
      detectedPlatformIcon.classList.remove("branded", "searching");
      analyzeLabel.textContent = "Analizar";
      return "empty";
    }

    if (looksLikeUrl(val)) {
      analyzeLabel.textContent = "Analizar";
      for (const p of PLATFORM_SIGNATURES) {
        if (p.test.test(val)) {
          syncPlatformVisuals(p.key);
          detectedPlatformIcon.innerHTML = p.svg;
          detectedPlatformIcon.classList.remove("searching");
          detectedPlatformIcon.classList.add("branded");
          detectedPlatformIcon.title = `Plataforma: ${p.label}`;
          return "url";
        }
      }
      syncPlatformVisuals("default");
      detectedPlatformIcon.innerHTML = LINK_SVG;
      detectedPlatformIcon.classList.remove("branded", "searching");
      return "url";
    }

    // Plain text search query
    syncPlatformVisuals("default");
    detectedPlatformIcon.innerHTML = SEARCH_SVG;
    detectedPlatformIcon.classList.remove("branded");
    detectedPlatformIcon.classList.add("searching");
    detectedPlatformIcon.title = "Modo búsqueda directa";
    analyzeLabel.textContent = "Buscar";
    return "search";
  }

  function setPlatformThemeOnly(text) {
    const val = (text || "").trim();
    for (const p of PLATFORM_SIGNATURES) {
      if (p.test.test(val)) {
        syncPlatformVisuals(p.key);
        return;
      }
    }
    syncPlatformVisuals("default");
  }

  function parseTimeString(str) {
    const clean = (str || "").trim();
    if (!clean) return null;
    if (/^\d+(\.\d+)?$/.test(clean)) return parseFloat(clean);
    const parts = clean.split(":").map((x) => Number(x));
    if (parts.some((n) => Number.isNaN(n) || n < 0)) return NaN;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return NaN;
  }

  function formatDurationClient(sec) {
    if (sec == null || Number.isNaN(sec) || sec < 0) return "";
    const total = Math.round(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
      : `${m}:${String(s).padStart(2, "0")}`;
  }

  function showError(msg) {
    errorText.textContent = msg;
    errorBox.classList.remove("hidden");
    setHeroMascot("😵‍💫", "Ups, revisa ese enlace");
    sfx.error();
  }

  function hideError() {
    errorBox.classList.add("hidden");
  }

  function setLoading(loading, caption = "Analizando enlace y leyendo calidades reales...") {
    isLoading = loading;
    syncBusyMotion();
    analyzeBtn.disabled = loading;
    if (analyzeBolt) analyzeBolt.classList.toggle("hidden", loading);
    analyzeSpinner.classList.toggle("hidden", !loading);
    loadingCaptionText.textContent = caption;
    loadingCard.classList.toggle("hidden", !loading);
    if (loading) {
      setHeroMascot("🔮", "Analizando enlace...");
      stopPreview();
      resultCard.classList.add("hidden");
      playlistCard.classList.add("hidden");
      searchCard.classList.add("hidden");
    }
  }

  function scrollCardToCenter(el) {
    if (!el) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const topbar = document.querySelector(".app-topbar") || document.querySelector(".ep-topbar-wrap");
        const topOffset = (topbar ? topbar.offsetHeight : 76) + 16;
        const usableHeight = window.innerHeight - topOffset;
        const targetY =
          rect.height <= usableHeight
            ? window.scrollY + rect.top - (topOffset + (usableHeight - rect.height) / 2)
            : window.scrollY + rect.top - topOffset;
        window.scrollTo({ top: Math.max(0, Math.round(targetY)), behavior: "smooth" });
      });
    });
  }

  function scheduleBrowserDownload(url, filename) {
    autoDownloadQueue.push({ url, filename });
    if (autoDownloadFlushing) return;
    autoDownloadFlushing = true;
    const flushNext = () => {
      const next = autoDownloadQueue.shift();
      if (!next) {
        autoDownloadFlushing = false;
        return;
      }
      triggerBrowserDownload(next.url, next.filename);
      setTimeout(flushNext, 360);
    };
    flushNext();
  }

  function resolveFastThumbUrl(rawUrl) {
    if (!rawUrl) return PLACEHOLDER_THUMB;
    if (/^https?:\/\/(i\.ytimg\.com|img\.youtube\.com|yt3\.ggpht\.com|i\.scdn\.co|image-cdn-[a-z0-9-]+\.spotifycdn\.com)\//i.test(rawUrl)) {
      return rawUrl;
    }
    return `/api/thumbnail?url=${encodeURIComponent(rawUrl)}`;
  }

  // =========================================================
  // File System Access API ("Guardar como...")
  // =========================================================
  function initSavePickerPreference() {
    if (!supportsSavePicker) {
      if (askSaveWrap) askSaveWrap.classList.add("hidden");
      if (plAskSaveWrap) plAskSaveWrap.classList.add("hidden");
      return;
    }
    let savedPref = true;
    try {
      if (localStorage.getItem("omnidl-ask-save") === "false") savedPref = false;
    } catch {}
    if (askSaveToggle) askSaveToggle.checked = savedPref;
    if (plAskSaveToggle) plAskSaveToggle.checked = savedPref;

    const syncPref = (val) => {
      if (askSaveToggle) askSaveToggle.checked = val;
      if (plAskSaveToggle) plAskSaveToggle.checked = val;
      try { localStorage.setItem("omnidl-ask-save", String(val)); } catch {}
    };
    if (askSaveToggle) askSaveToggle.addEventListener("change", () => syncPref(askSaveToggle.checked));
    if (plAskSaveToggle) plAskSaveToggle.addEventListener("change", () => syncPref(plAskSaveToggle.checked));
  }

  function sanitizeSuggestedName(base, ext) {
    let clean = String(base || "descarga")
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, "_")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^\.+|\.+$/g, "");
    if (!clean) clean = "descarga";
    if (clean.length > 105) clean = clean.slice(0, 105).trim();
    const dotExt = ext.startsWith(".") ? ext : `.${ext}`;
    if (!clean.toLowerCase().endsWith(dotExt.toLowerCase())) clean += dotExt;
    return clean;
  }

  async function pickSaveFileHandle(suggestedName, kind) {
    if (!supportsSavePicker) return null;
    const typeMap = {
      mp3: [{ description: "Audio MP3", accept: { "audio/mpeg": [".mp3"] } }],
      mp4: [{ description: "Video MP4", accept: { "video/mp4": [".mp4"] } }],
      zip: [{ description: "Playlist ZIP", accept: { "application/zip": [".zip"] } }],
      jpg: [{ description: "Imagen JPG", accept: { "image/jpeg": [".jpg", ".jpeg", ".webp", ".png"] } }],
      srt: [{ description: "Subtítulos SRT", accept: { "text/plain": [".srt"] } }],
    };
    try {
      return await window.showSaveFilePicker({
        suggestedName,
        types: typeMap[kind] || typeMap.mp4,
      });
    } catch (err) {
      if (err && err.name === "AbortError") return "cancelled";
      return null;
    }
  }

  async function cleanupUnusedSaveHandle(handle) {
    if (!handle) return;
    try {
      if (typeof handle.remove === "function") await handle.remove();
    } catch {}
  }

  async function streamUrlToHandle(fileUrl, handle) {
    const resp = await fetch(fileUrl);
    if (!resp.ok) throw new Error("No se pudo obtener el archivo desde el servidor.");
    const writable = await handle.createWritable();
    try {
      if (resp.body && typeof resp.body.pipeTo === "function") {
        await resp.body.pipeTo(writable);
      } else {
        await writable.write(await resp.blob());
        await writable.close();
      }
    } catch (err) {
      try { await writable.abort(); } catch {}
      throw err;
    }
  }

  async function saveBlobWithPrompt(blob, filename, kind) {
    if (supportsSavePicker && askSaveToggle && askSaveToggle.checked) {
      const ext = `.${kind}`;
      const handle = await pickSaveFileHandle(sanitizeSuggestedName(filename, ext), kind);
      if (handle === "cancelled") return;
      if (handle) {
        const w = await handle.createWritable();
        await w.write(blob);
        await w.close();
        return;
      }
    }
    const objUrl = URL.createObjectURL(blob);
    triggerBrowserDownload(objUrl, filename);
    setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
  }

  async function saveFileWithPrompt(fileUrl, filename, kind) {
    if (!supportsSavePicker) {
      triggerBrowserDownload(fileUrl, filename);
      return;
    }
    const ext = kind === "zip" ? ".zip" : kind === "mp3" ? ".mp3" : ".mp4";
    const handle = await pickSaveFileHandle(sanitizeSuggestedName(filename || "descarga", ext), kind);
    if (handle === "cancelled") return;
    if (!handle) {
      triggerBrowserDownload(fileUrl, filename);
      return;
    }
    try {
      await streamUrlToHandle(fileUrl, handle);
    } catch (err) {
      showError(err.message || "No se pudo guardar el archivo en la ubicación elegida.");
    }
  }

  function triggerBrowserDownload(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    if (filename) a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // =========================================================
  // Health & PWA Registration
  // =========================================================
  async function checkHealth() {
    try {
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("offline");
      const data = await res.json();
      playlistConcurrency = data.playlist_concurrency || 3;
      maxConcurrentJobs = Math.max(1, Number(data.max_concurrent_jobs) || 3);
      aiMoodAvailable = Boolean(data.ai_mood_available);
      syncAiMoodSettingsUI();
      if (plParallelPill) plParallelPill.textContent = `Paralelo ×${playlistConcurrency}`;
      if (dlTrayMaxSlots) dlTrayMaxSlots.textContent = String(maxConcurrentJobs);

      if (engineStatus) {
        engineStatus.classList.remove("ok", "warn", "err");
        if (data.ffmpeg_available) {
          engineStatus.classList.add("ok", "hidden");
        } else {
          engineStatus.classList.remove("hidden");
          engineStatus.classList.add("warn");
          if (engineStatusText) engineStatusText.textContent = "Audio limitado";
        }
      }
    } catch {
      if (engineStatus) {
        engineStatus.classList.remove("ok", "warn", "hidden");
        engineStatus.classList.add("err");
      }
      if (engineStatusText) engineStatusText.textContent = "Sin conexión";
    }
  }

  function initPWA() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPwaPrompt = e;
      installPwaBtn.classList.remove("hidden");
    });
    window.addEventListener("appinstalled", () => {
      deferredPwaPrompt = null;
      installPwaBtn.classList.add("hidden");
    });
    installPwaBtn.addEventListener("click", async () => {
      if (!deferredPwaPrompt) return;
      deferredPwaPrompt.prompt();
      await deferredPwaPrompt.userChoice;
      deferredPwaPrompt = null;
      installPwaBtn.classList.add("hidden");
    });
  }

  // =========================================================
  // Omnibar Interactions (Auto URL vs Search)
  // =========================================================
  function syncInputState() {
    const val = urlInput.value.trim();
    clearBtn.classList.toggle("hidden", !val);
    detectInputModeAndTheme(val);
  }

  urlInput.addEventListener("input", () => {
    syncInputState();
  });

  clearBtn.addEventListener("click", () => {
    urlInput.value = "";
    syncInputState();
    urlInput.focus();
  });

  pasteBtn.addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        urlInput.value = text.trim();
        syncInputState();
        submitOmnibar(urlInput.value);
      }
    } catch {
      urlInput.focus();
      showError("Tu navegador bloqueó el portapapeles. Pega con Ctrl+V.");
    }
  });

  errorClose.addEventListener("click", hideError);
  searchCloseBtn.addEventListener("click", () => searchCard.classList.add("hidden"));

  analyzeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = urlInput.value.trim();
    if (!raw) return;
    submitOmnibar(raw);
  });

  function submitOmnibar(raw) {
    sfx.analyze();
    if (looksLikeUrl(raw)) {
      analyzeUrl(raw);
    } else {
      runDirectSearch(raw);
    }
  }

  // =========================================================
  // Direct Integrated Search (No Link Needed)
  // =========================================================
  async function runDirectSearch(query) {
    hideError();
    updateMoodFromText([query]);
    setLoading(true, `Buscando "${query}" en YouTube / YouTube Music...`);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, limit: 8 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "No se pudo realizar la búsqueda.");

      renderSearchResults(data);
    } catch (err) {
      showError(err.message || "Error al buscar.");
    } finally {
      setLoading(false);
    }
  }

  function renderSearchResults(data) {
    const items = data.results || [];
    searchHeading.textContent = `Resultados para "${data.query}" (${items.length})`;
    searchResultsGrid.innerHTML = "";

    if (items.length === 0) {
      searchResultsGrid.innerHTML = `<p class="micro-hint">No se encontraron resultados. Intenta con otras palabras.</p>`;
    } else {
      for (const item of items) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-item";
        const meta = [item.uploader, item.views_text].filter(Boolean).join(" · ");
        btn.innerHTML = `
          <div class="search-thumb-wrap">
            <img src="${escapeAttr(resolveFastThumbUrl(item.thumbnail))}" alt="" loading="lazy" referrerpolicy="no-referrer" />
            <span class="search-hover-pill">Cargar →</span>
            ${item.duration_text ? `<span class="search-dur mono">${escapeHtml(item.duration_text)}</span>` : ""}
          </div>
          <div class="search-info">
            <div class="search-title">${escapeHtml(item.title)}</div>
            <div class="search-meta">${escapeHtml(meta || "YouTube")}</div>
          </div>
        `;
        btn.addEventListener("click", () => {
          urlInput.value = item.url;
          syncInputState();
          analyzeUrl(item.url);
        });
        searchResultsGrid.appendChild(btn);
      }
    }

    searchCard.classList.remove("hidden");
    sfx.ready();
    scrollCardToCenter(searchCard);
  }

  // =========================================================
  // URL Analysis (Single OR Playlist)
  // =========================================================
  loadLinkedPlaylistBtn.addEventListener("click", () => {
    if (!currentMedia || !currentMedia.linked_playlist_url) return;
    urlInput.value = currentMedia.linked_playlist_url;
    syncInputState();
    analyzeUrl(currentMedia.linked_playlist_url, true);
  });

  async function analyzeUrl(url, forcePlaylist = false) {
    hideError();

    setPlatformThemeOnly(url);
    setLoading(
      true,
      forcePlaylist
        ? "Cargando lista completa de la playlist..."
        : "Analizando enlace y leyendo calidades reales..."
    );
    resetProgressPanel();
    resetPlaylistProgressPanel();

    try {
      const res = await fetch("/api/info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, force_playlist: forcePlaylist }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "No se pudo analizar el enlace.");

      if (data.media_type === "playlist") {
        currentMedia = null;
        currentPlaylist = data;
        renderPlaylistCard(data);
      } else {
        currentPlaylist = null;
        currentMedia = data;
        renderMediaCard(data);
      }
    } catch (err) {
      showError(err.message || "Error de conexión al analizar el enlace.");
    } finally {
      setLoading(false);
    }
  }

  // =========================================================
  // Inline Pre-Download Video / Audio / Embed Preview Player
  // =========================================================
  function stopPreview() {
    isPreviewPlaying = false;
    syncBusyMotion();
    if (mediaThumbBox) mediaThumbBox.classList.remove("is-previewing");
    if (previewPlayerWrap) {
      previewPlayerWrap.classList.add("hidden");
      previewPlayerWrap.classList.remove("audio-mode");
    }
    if (previewLoadingBadge) previewLoadingBadge.classList.add("hidden");
    if (previewVideo) {
      previewVideo.onloadeddata = null;
      previewVideo.onloadedmetadata = null;
      previewVideo.onerror = null;
      previewVideo.pause();
      previewVideo.removeAttribute("src");
      previewVideo.load();
      previewVideo.classList.add("hidden");
    }
    if (previewAudio) {
      previewAudio.onloadeddata = null;
      previewAudio.onloadedmetadata = null;
      previewAudio.onerror = null;
      previewAudio.pause();
      previewAudio.removeAttribute("src");
      previewAudio.load();
    }
    if (previewAudioBar) previewAudioBar.classList.add("hidden");
    if (previewIframe) {
      previewIframe.src = "";
      previewIframe.classList.add("hidden");
    }
    if (trimLiveStamps) trimLiveStamps.classList.add("hidden");
  }

  function launchEmbedPreview(embedUrl) {
    if (!embedUrl || !previewIframe || !previewPlayerWrap) return false;
    const trim = getValidatedTrim();
    let finalUrl = embedUrl;
    if (trim.active && !trim.error && trim.start > 0 && finalUrl.includes("youtube")) {
      finalUrl += (finalUrl.includes("?") ? "&" : "?") + `start=${Math.floor(trim.start)}`;
    }
    if (previewVideo) {
      previewVideo.pause();
      previewVideo.removeAttribute("src");
      previewVideo.classList.add("hidden");
    }
    if (previewAudioBar) previewAudioBar.classList.add("hidden");
    if (previewLoadingBadge) previewLoadingBadge.classList.add("hidden");
    if (trimLiveStamps) trimLiveStamps.classList.add("hidden");
    previewPlayerWrap.classList.remove("audio-mode", "hidden");
    previewIframe.src = finalUrl;
    previewIframe.classList.remove("hidden");
    if (mediaThumbBox) mediaThumbBox.classList.add("is-previewing");
    isPreviewPlaying = true;
    syncBusyMotion();
    return true;
  }

  function startPreview() {
    if (!currentMedia || !previewPlayerWrap) return;
    const pUrl = currentMedia.preview_url || "";
    const pKind = currentMedia.preview_kind || "";
    const embedUrl = currentMedia.embed_url || "";
    if (!pUrl && !embedUrl) return;

    stopPreview();
    sfx.mode(pKind === "audio" || currentMode === "mp3" ? "mp3" : "mp4");
    if (mediaThumbBox) mediaThumbBox.classList.add("is-previewing");
    previewPlayerWrap.classList.remove("hidden");

    const trim = getValidatedTrim();
    const initialSeek = trim.active && !trim.error && trim.start > 0 ? trim.start : 0;

    if (pUrl && pKind === "audio" && previewAudio && previewAudioBar) {
      previewPlayerWrap.classList.add("audio-mode");
      previewAudioBar.classList.remove("hidden");
      if (previewLoadingBadge) previewLoadingBadge.classList.remove("hidden");
      previewAudio.onloadedmetadata = () => {
        if (initialSeek > 0 && Number.isFinite(previewAudio.duration) && initialSeek < previewAudio.duration) {
          try { previewAudio.currentTime = initialSeek; } catch {}
        }
      };
      previewAudio.onloadeddata = () => {
        if (previewLoadingBadge) previewLoadingBadge.classList.add("hidden");
      };
      previewAudio.onplay = () => { isPreviewPlaying = true; syncBusyMotion(); };
      previewAudio.onpause = () => { isPreviewPlaying = false; syncBusyMotion(); };
      previewAudio.onended = () => { isPreviewPlaying = false; syncBusyMotion(); };
      previewAudio.onerror = () => {
        if (embedUrl) {
          launchEmbedPreview(embedUrl);
        } else {
          stopPreview();
          showError("No se pudo reproducir la vista previa de este enlace.");
        }
      };
      previewAudio.src = pUrl;
      previewAudio.play().catch(() => {
        if (previewLoadingBadge) previewLoadingBadge.classList.add("hidden");
      });
      if (trimLiveStamps) trimLiveStamps.classList.remove("hidden");
      return;
    }

    if (pUrl && previewVideo) {
      previewVideo.classList.remove("hidden");
      if (previewLoadingBadge) previewLoadingBadge.classList.remove("hidden");
      previewVideo.onloadedmetadata = () => {
        if (initialSeek > 0 && Number.isFinite(previewVideo.duration) && initialSeek < previewVideo.duration) {
          try { previewVideo.currentTime = initialSeek; } catch {}
        }
      };
      previewVideo.onloadeddata = () => {
        if (previewLoadingBadge) previewLoadingBadge.classList.add("hidden");
      };
      previewVideo.onplay = () => { isPreviewPlaying = true; syncBusyMotion(); };
      previewVideo.onpause = () => { isPreviewPlaying = false; syncBusyMotion(); };
      previewVideo.onended = () => { isPreviewPlaying = false; syncBusyMotion(); };
      previewVideo.onerror = () => {
        if (embedUrl) {
          launchEmbedPreview(embedUrl);
        } else {
          stopPreview();
          showError("No se pudo reproducir la vista previa de este video.");
        }
      };
      previewVideo.src = pUrl;
      previewVideo.play().catch(() => {
        if (previewLoadingBadge) previewLoadingBadge.classList.add("hidden");
      });
      if (trimLiveStamps) trimLiveStamps.classList.remove("hidden");
      return;
    }

    if (embedUrl) {
      launchEmbedPreview(embedUrl);
    }
  }

  function getActivePreviewTime() {
    if (previewVideo && !previewVideo.classList.contains("hidden") && Number.isFinite(previewVideo.currentTime)) {
      return previewVideo.currentTime;
    }
    if (previewAudio && previewAudioBar && !previewAudioBar.classList.contains("hidden") && Number.isFinite(previewAudio.currentTime)) {
      return previewAudio.currentTime;
    }
    return null;
  }

  if (previewPlayBtn) previewPlayBtn.addEventListener("click", startPreview);
  if (previewCloseBtn) {
    previewCloseBtn.addEventListener("click", () => {
      sfx.click();
      stopPreview();
    });
  }
  if (trimMarkStartBtn) {
    trimMarkStartBtn.addEventListener("click", () => {
      const t = getActivePreviewTime();
      if (t === null) return;
      trimStartInput.value = formatDurationClient(t);
      sfx.select();
      updateTrimPreview();
      updateDownloadButton();
    });
  }
  if (trimMarkEndBtn) {
    trimMarkEndBtn.addEventListener("click", () => {
      const t = getActivePreviewTime();
      if (t === null) return;
      trimEndInput.value = formatDurationClient(t);
      sfx.select();
      updateTrimPreview();
      updateDownloadButton();
    });
  }

  // =========================================================
  // Single Media Workbench Rendering + Trim + HD Thumb + SRT
  // =========================================================
  function renderMediaCard(media) {
    stopPreview();
    setPlatformThemeOnly(media.spotify_url || media.platform || media.webpage_url || urlInput.value);

    const canPreview = Boolean(media.preview_url || media.embed_url);
    if (previewPlayBtn) previewPlayBtn.classList.toggle("hidden", !canPreview);

    mediaTitle.textContent = media.title || "Archivo multimedia";
    mediaPlatform.textContent = media.platform || "Web";
    mediaUploader.textContent = media.uploader || "";
    mediaSourceLink.href = media.spotify_url || media.webpage_url || urlInput.value.trim();

    if (media.duration_text) {
      mediaDuration.textContent = media.duration_text;
      mediaDuration.classList.remove("hidden");
    } else {
      mediaDuration.classList.add("hidden");
    }

    if (media.playlist_notice) {
      playlistNotice.textContent = media.playlist_notice;
      playlistNotice.classList.remove("hidden");
    } else {
      playlistNotice.classList.add("hidden");
    }

    linkedPlaylistBanner.classList.toggle("hidden", !media.linked_playlist_url);

    // Thumbnail + Ambient Cover Wash + Vinyl Center Label + HD download availability
    const clearAuxCovers = () => {
      if (ambientThumb) {
        ambientThumb.removeAttribute("src");
        ambientThumb.classList.add("hidden");
      }
      if (vinylCenterImg) {
        vinylCenterImg.removeAttribute("src");
        vinylCenterImg.classList.add("hidden");
      }
    };
    if (media.thumbnail) {
      const src = resolveFastThumbUrl(media.thumbnail);
      mediaThumb.src = src;
      if (ambientThumb) {
        ambientThumb.src = src;
        ambientThumb.classList.remove("hidden");
      }
      if (vinylCenterImg) {
        vinylCenterImg.src = src;
        vinylCenterImg.classList.remove("hidden");
      }
      mediaThumb.onerror = () => {
        mediaThumb.onerror = null;
        mediaThumb.src = PLACEHOLDER_THUMB;
        clearAuxCovers();
      };
      downloadThumbBtn.disabled = false;
    } else {
      mediaThumb.src = PLACEHOLDER_THUMB;
      clearAuxCovers();
      downloadThumbBtn.disabled = true;
    }

    // Detect musical vibe & update floating emoji bubbles!
    const detectedMood = updateMoodFromText({
      title: media.title,
      uploader: media.uploader,
      extra: [...(media.tags || []), ...(media.categories || []), media.description_snippet],
    });
    const moodProfile = MOOD_PROFILES[detectedMood] || MOOD_PROFILES.default;

    // Spec chips
    const vCount = (media.video_options || []).length;
    const aCount = (media.audio_options || []).length;
    const specs = [];
    if (vCount > 0) {
      specs.push(`Máx. ${media.video_options[0].label}`);
      if (media.video_options[0].is_vertical) specs.push("9:16 Vertical");
    } else {
      specs.push("Solo Audio");
    }
    if (media.detected_audio_streams && media.detected_audio_streams.length > 0) {
      specs.push(`Audio ~${media.detected_audio_streams[0].bitrate}k`);
    }
    mediaQuickSpecs.innerHTML =
      `<span class="spec-tag mood-spec">${moodProfile.badgeEmoji} Vibe: ${escapeHtml(moodProfile.label)}</span>` +
      specs.map((s) => `<span class="spec-tag mono">${escapeHtml(s)}</span>`).join("");

    // Fire asynchronous Gemini AI vibe analysis (upgrades bubbles & badge without blocking!)
    requestAiMoodForContent({
      mediaType: "single",
      title: media.title,
      uploader: media.uploader,
      platform: media.platform,
      url: media.spotify_url || media.webpage_url || "",
      tags: media.tags || [],
      categories: media.categories || [],
      descriptionSnippet: media.description_snippet || "",
    });

    syncCurrentFavoriteButtons();

    // Subtitles bar
    const subs = media.subtitles || [];
    if (subs.length > 0) {
      subtitleLangSelect.innerHTML = subs
        .map(
          (s, i) =>
            `<option value="${i}">${escapeHtml(s.label)}</option>`
        )
        .join("");
      subtitlesBox.classList.remove("hidden");
    } else {
      subtitlesBox.classList.add("hidden");
    }

    // Reset Trim panel
    trimEnabled = false;
    trimToggleBtn.classList.remove("active");
    trimToggleBtn.setAttribute("aria-expanded", "false");
    trimPanel.classList.add("hidden");
    trimStartInput.value = "0:00";
    trimEndInput.value = media.duration_text || "";
    updateTrimPreview();

    countMp4.textContent = vCount;
    countMp3.textContent = aCount;
    tabMp4.disabled = vCount === 0;

    let defaultMode =
      preferredMode ||
      (defaultFormatPref !== "auto" ? defaultFormatPref : null) ||
      media.default_mode ||
      (media.is_audio_only || vCount === 0 ? "mp3" : "mp4");
    if (defaultMode === "mp4" && vCount === 0) defaultMode = "mp3";
    switchMode(defaultMode);

    playlistCard.classList.add("hidden");
    searchCard.classList.add("hidden");
    resultCard.classList.remove("hidden");
    sfx.ready();
    scrollCardToCenter(resultCard);
  }

  // HD Thumbnail Download
  downloadThumbBtn.addEventListener("click", async () => {
    if (!currentMedia || !currentMedia.thumbnail) return;
    downloadThumbBtn.disabled = true;
    try {
      const name = currentMedia.title || "miniatura";
      const url = `/api/thumbnail?url=${encodeURIComponent(currentMedia.thumbnail)}&download=1&name=${encodeURIComponent(name)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("No se pudo descargar la miniatura.");
      const blob = await res.blob();
      await saveBlobWithPrompt(blob, `${name}.jpg`, "jpg");
    } catch (err) {
      showError(err.message || "Error descargando la miniatura.");
    } finally {
      downloadThumbBtn.disabled = false;
    }
  });

  // Subtitles .SRT Download
  downloadSubBtn.addEventListener("click", async () => {
    if (!currentMedia || !currentMedia.subtitles || currentMedia.subtitles.length === 0) return;
    const idx = Number(subtitleLangSelect.value) || 0;
    const chosen = currentMedia.subtitles[idx];
    if (!chosen) return;

    downloadSubBtn.disabled = true;
    downloadSubBtn.textContent = "Bajando...";
    try {
      const res = await fetch("/api/subtitle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: currentMedia.webpage_url || urlInput.value.trim(),
          lang: chosen.lang,
          auto: Boolean(chosen.auto),
          title: currentMedia.title || "subtitulos",
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "No se pudo descargar el subtítulo.");
      }
      const blob = await res.blob();
      const fname = `${currentMedia.title || "subtitulos"}.${chosen.lang}.srt`;
      await saveBlobWithPrompt(blob, fname, "srt");
    } catch (err) {
      showError(err.message || "Error descargando los subtítulos.");
    } finally {
      downloadSubBtn.disabled = false;
      downloadSubBtn.textContent = "↓ .SRT";
    }
  });

  // Trim Controls
  trimToggleBtn.addEventListener("click", () => {
    trimEnabled = !trimEnabled;
    sfx.toggle(trimEnabled);
    trimToggleBtn.classList.toggle("active", trimEnabled);
    trimToggleBtn.setAttribute("aria-expanded", String(trimEnabled));
    trimPanel.classList.toggle("hidden", !trimEnabled);
    updateTrimPreview();
    updateDownloadButton();
  });

  trimStartInput.addEventListener("input", () => { updateTrimPreview(); updateDownloadButton(); });
  trimEndInput.addEventListener("input", () => { updateTrimPreview(); updateDownloadButton(); });

  function getValidatedTrim() {
    if (!trimEnabled) return { active: false, start: null, end: null, error: null };
    const s = parseTimeString(trimStartInput.value);
    const e = parseTimeString(trimEndInput.value);
    if (Number.isNaN(s)) return { active: true, start: null, end: null, error: "Inicio inválido (usa mm:ss)" };
    if (Number.isNaN(e)) return { active: true, start: null, end: null, error: "Fin inválido (usa mm:ss)" };
    const startVal = s !== null ? s : 0;
    const endVal = e !== null ? e : null;
    if (endVal !== null && endVal <= startVal) {
      return { active: true, start: startVal, end: endVal, error: "El fin debe ser mayor al inicio" };
    }
    return { active: true, start: startVal, end: endVal, error: null };
  }

  function updateTrimPreview() {
    const t = getValidatedTrim();
    if (!t.active) {
      trimDurationBadge.textContent = "Clip completo";
      return;
    }
    if (t.error) {
      trimDurationBadge.textContent = t.error;
      return;
    }
    const maxDur = currentMedia && currentMedia.duration ? Number(currentMedia.duration) : null;
    const effEnd = t.end !== null ? t.end : maxDur;
    if (effEnd !== null && effEnd > t.start) {
      trimDurationBadge.textContent = `Clip: ${formatDurationClient(effEnd - t.start)}`;
    } else {
      trimDurationBadge.textContent = `Desde ${formatDurationClient(t.start)}`;
    }
  }

  function switchMode(mode) {
    if (!currentMedia) return;
    if (mode === "mp4" && (!currentMedia.video_options || currentMedia.video_options.length === 0)) {
      mode = "mp3";
    }
    currentMode = mode;

    segmented.classList.toggle("is-mp3", mode === "mp3");
    tabMp4.classList.toggle("active", mode === "mp4");
    tabMp4.setAttribute("aria-selected", String(mode === "mp4"));
    tabMp3.classList.toggle("active", mode === "mp3");
    tabMp3.setAttribute("aria-selected", String(mode === "mp3"));
    syncBusyMotion();

    qualityHeading.textContent = mode === "mp4" ? "RESOLUCIONES DETECTADAS" : "CALIDAD DE AUDIO MP3";
    qualityHint.textContent = mode === "mp4" ? "Video + audio en MP4" : "Audio MP3 limpio en alta calidad";

    const streams = currentMedia.detected_audio_streams || [];
    if (mode === "mp3" && streams.length > 0) {
      const list = streams
        .slice(0, 3)
        .map((s) => `${s.bitrate} kbps${s.codec ? ` ${s.codec}` : ""}`)
        .join(" · ");
      sourceAudioStrip.innerHTML = `Audio nativo del enlace: <strong>${escapeHtml(list)}</strong>`;
      sourceAudioStrip.classList.remove("hidden");
    } else {
      sourceAudioStrip.classList.add("hidden");
    }

    renderQualityOptions();
  }

  tabMp4.addEventListener("click", () => { sfx.mode("mp4"); switchMode("mp4"); });
  tabMp3.addEventListener("click", () => { sfx.mode("mp3"); switchMode("mp3"); });

  function renderQualityOptions() {
    qualityGrid.innerHTML = "";
    const options =
      currentMode === "mp4" ? currentMedia.video_options || [] : currentMedia.audio_options || [];

    if (options.length === 0) {
      selectedOption = null;
      qualityGrid.innerHTML = `<p class="q-desc">Sin opciones disponibles para este formato.</p>`;
      updateDownloadButton();
      return;
    }

    if (currentMode === "mp4") {
      selectedOption =
        options.find((o) => o.quality_p === 1080) ||
        options.find((o) => o.quality_p === 720) ||
        options[0];
    } else {
      const prefRate = Number(preferredMp3Bitrate) || 0;
      selectedOption =
        (prefRate ? options.find((o) => Number(o.bitrate) === prefRate) : null) ||
        options.find((o) => o.recommended) ||
        options[0];
    }

    for (const opt of options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-card" + (opt.id === selectedOption.id ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(opt.id === selectedOption.id));

      if (currentMode === "mp4") {
        let badgeClass = "";
        if (opt.badge === "4K") badgeClass = "badge-4k";
        else if (opt.badge === "2K") badgeClass = "badge-2k";
        else if (opt.badge === "Full HD" || opt.badge === "HD") badgeClass = "badge-hd";
        const meta = [opt.dimensions ? opt.dimensions + (opt.is_vertical ? " · 9:16" : "") : "", opt.codec]
          .filter(Boolean)
          .join(" · ");
        btn.innerHTML = `
          <div class="q-top">
            <span class="q-label">${escapeHtml(opt.label)}</span>
            <span class="q-badge ${badgeClass}">${escapeHtml(opt.badge)}</span>
          </div>
          <div class="q-meta">${escapeHtml(meta || "MP4")}</div>
          <div class="q-footer">
            <span>${opt.needs_merge ? "MP4 + Audio" : "Directo"}</span>
            <span class="q-size">${escapeHtml(opt.filesize_text)}</span>
          </div>
        `;
      } else {
        const badgeClass = opt.recommended ? "badge-rec" : "";
        btn.innerHTML = `
          <div class="q-top">
            <span class="q-label">${escapeHtml(opt.label)}</span>
            <span class="q-badge ${badgeClass}">${escapeHtml(opt.badge)}</span>
          </div>
          <div class="q-desc">${escapeHtml(opt.description)}</div>
          <div class="q-footer">
            <span>MP3</span>
            <span class="q-size">${escapeHtml(opt.filesize_text)}</span>
          </div>
        `;
      }

      btn.addEventListener("click", () => {
        sfx.select();
        selectedOption = opt;
        for (const card of qualityGrid.querySelectorAll(".q-card")) {
          card.classList.remove("selected");
          card.setAttribute("aria-checked", "false");
        }
        btn.classList.add("selected");
        btn.setAttribute("aria-checked", "true");
        updateDownloadButton();
      });

      qualityGrid.appendChild(btn);
    }

    updateDownloadButton();
  }

  function updateSingleEstimate() {
    if (!currentMedia || !selectedOption) {
      singleEstimateStrip.classList.add("hidden");
      return;
    }
    const trim = getValidatedTrim();
    let bytes = Number(selectedOption.filesize) || 0;
    const totalDur = Number(currentMedia.duration) || 0;

    if (trim.active && !trim.error && totalDur > 0) {
      const clipEnd = trim.end !== null ? Math.min(trim.end, totalDur) : totalDur;
      const ratio = Math.max(0.05, Math.min(1, (clipEnd - trim.start) / totalDur));
      bytes = bytes * ratio;
    }

    if (bytes > 0) {
      // Conservative estimate assuming ~2.8 MB/s average + FFmpeg merge/convert overhead
      const overhead = currentMode === "mp3" ? 3.5 : selectedOption.needs_merge ? 3.0 : 1.5;
      const estSec = bytes / (2.8 * 1024 * 1024) + overhead;
      singleEstimateText.textContent = `Tiempo estimado: ${formatApproxSeconds(estSec)} aprox. · Peso aprox.: ${formatApproxBytes(bytes)}`;
      singleEstimateStrip.classList.remove("hidden");
    } else {
      singleEstimateStrip.classList.add("hidden");
    }
  }

  function updateDownloadButton() {
    syncBusyMotion();
    if (!selectedOption) {
      downloadBtn.disabled = true;
      downloadBtnText.textContent = "Selecciona una calidad";
      updateSingleEstimate();
      return;
    }
    const trim = getValidatedTrim();
    downloadBtn.disabled = Boolean(trim.error);
    if (!singleBtnFlashTimer) {
      const ext = currentMode.toUpperCase();
      const trimSuffix = trim.active && !trim.error ? " (Recorte)" : "";
      downloadBtnText.textContent = `Descargar ${ext} · ${selectedOption.label}${trimSuffix}`;
    }
    updateSingleEstimate();
  }

  function flashSingleDownloadBtn(label) {
    if (singleBtnFlashTimer) clearTimeout(singleBtnFlashTimer);
    downloadBtnText.textContent = label;
    singleBtnFlashTimer = setTimeout(() => {
      singleBtnFlashTimer = null;
      updateDownloadButton();
    }, 1250);
  }

  function setPhaseStep(container, status) {
    const steps = container.querySelectorAll(".phase-step");
    steps.forEach((el) => el.classList.remove("active", "done"));
    const dlEl = container.querySelector('[data-step="download"]');
    const procEl = container.querySelector('[data-step="process"]');
    const readyEl = container.querySelector('[data-step="ready"]');
    if (status === "queued" || status === "starting" || status === "downloading") dlEl.classList.add("active");
    else if (status === "processing") { dlEl.classList.add("done"); procEl.classList.add("active"); }
    else if (status === "ready") { dlEl.classList.add("done"); procEl.classList.add("done"); readyEl.classList.add("done"); }
  }

  function resetProgressPanel() {
    focusedSingleTaskId = null;
    progressPanel.classList.add("hidden");
    progressPanel.classList.remove("ready", "error");
    progressFill.classList.remove("processing");
    progressFill.style.width = "0%";
    progressPercent.textContent = "0%";
    progressStage.textContent = "Preparando...";
    progressStats.textContent = "";
    cancelBtn.classList.add("hidden");
    manualDownloadLink.classList.add("hidden");
    setPhaseStep(phaseSteps, "queued");
  }

  // =========================================================
  // Multi-Download Parallel Queue & Floating Tray Engine
  // =========================================================
  const TRAY_SAVE_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`;
  const TRAY_CANCEL_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
  const TRAY_RETRY_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>`;

  function findDownloadTask(taskId) {
    return downloadTasks.find((t) => t.id === taskId) || null;
  }

  function isTaskRunning(task) {
    return task.status === "starting" || task.status === "downloading" || task.status === "processing";
  }

  function isTaskFinished(task) {
    return task.status === "ready" || task.status === "error" || task.status === "cancelled";
  }

  function getRunningTasks() {
    return downloadTasks.filter(isTaskRunning);
  }

  function getQueuedTasks() {
    return downloadTasks
      .filter((t) => t.status === "queued")
      .sort((a, b) => a.createdAt - b.createdAt);
  }

  function hasActiveDownloads() {
    return downloadTasks.some((t) => !isTaskFinished(t));
  }

  function syncBeforeUnloadGuard() {
    if (hasActiveDownloads()) {
      window.onbeforeunload = (e) => {
        e.preventDefault();
        e.returnValue = "";
        return "";
      };
    } else {
      window.onbeforeunload = null;
    }
  }

  function getSortedTasksForTray() {
    const running = downloadTasks.filter(isTaskRunning).sort((a, b) => a.createdAt - b.createdAt);
    const queued = getQueuedTasks();
    const finished = downloadTasks.filter(isTaskFinished).sort((a, b) => (b.finishedAt || b.createdAt) - (a.finishedAt || a.createdAt));
    return [...running, ...queued, ...finished];
  }

  function getTaskPercentLabel(task) {
    if (task.status === "queued") return task.queuePos ? `Cola #${task.queuePos}` : "En cola";
    if (task.status === "ready") return "Listo ✓";
    if (task.status === "error") return "Error";
    if (task.status === "cancelled") return "Cancelada";
    if (task.status === "starting") return "...";
    const p = Math.max(0, Math.min(100, Number(task.percent || 0)));
    return `${p.toFixed(0)}%`;
  }

  function getTaskMetaLine(task) {
    const qual = task.kind === "playlist"
      ? `${task.itemCount} ${task.itemCount === 1 ? "ítem" : "ítems"} · ${task.qualityLabel}`
      : task.qualityLabel;
    if (task.status === "queued") {
      return `${qual} · ${task.stage || "Esperando turno..."}`;
    }
    if (task.status === "ready") {
      return task.statsText || `${qual}${task.filesizeText ? ` · ${task.filesizeText}` : ""}`;
    }
    if (task.status === "error") {
      return task.error || "Error durante la descarga";
    }
    if (task.status === "cancelled") {
      return `${qual} · Cancelada`;
    }
    const parts = [task.stage, task.statsText].filter(Boolean);
    return parts.join(" · ") || qual;
  }

  function syncTrayChrome() {
    const total = downloadTasks.length;
    const running = getRunningTasks();
    const queued = getQueuedTasks();
    const finished = downloadTasks.filter(isTaskFinished);
    const readyCount = downloadTasks.filter((t) => t.status === "ready").length;
    const activeTotal = running.length + queued.length;

    syncBeforeUnloadGuard();
    syncBusyMotion();

    if (queuePillBtn && queuePillLabel) {
      queuePillBtn.classList.toggle("hidden", total === 0);
      queuePillBtn.classList.toggle("is-active", activeTotal > 0);
      queuePillBtn.classList.toggle("is-done", activeTotal === 0 && readyCount > 0);
      queuePillBtn.setAttribute("aria-expanded", String(!trayDismissed && !trayCollapsed && total > 0));
      if (running.length > 0 && queued.length > 0) {
        queuePillLabel.textContent = `${running.length}/${maxConcurrentJobs} · +${queued.length}`;
      } else if (running.length > 0) {
        queuePillLabel.textContent = `${running.length}/${maxConcurrentJobs}`;
      } else if (queued.length > 0) {
        queuePillLabel.textContent = `${queued.length} en cola`;
      } else if (readyCount > 0) {
        queuePillLabel.textContent = `✓ ${readyCount}`;
      } else {
        queuePillLabel.textContent = `${total}`;
      }
    }

    if (!dlTray) return;
    if (total === 0 || trayDismissed) {
      dlTray.classList.add("hidden");
      return;
    }
    dlTray.classList.remove("hidden");
    dlTray.classList.toggle("is-collapsed", trayCollapsed);
    if (dlTrayToggleBtn) dlTrayToggleBtn.setAttribute("aria-expanded", String(!trayCollapsed));

    if (dlTrayPulse) {
      dlTrayPulse.classList.toggle("is-busy", running.length > 0);
      dlTrayPulse.classList.toggle("is-done", activeTotal === 0 && readyCount > 0);
    }

    if (dlTraySummary) {
      const bits = [];
      if (running.length > 0) bits.push(`${running.length}/${maxConcurrentJobs} bajando`);
      if (queued.length > 0) bits.push(`${queued.length} en cola`);
      if (activeTotal === 0) {
        if (readyCount > 0) bits.push(`${readyCount} ${readyCount === 1 ? "lista" : "listas"}`);
        else bits.push(`${total} finalizadas`);
      } else if (readyCount > 0) {
        bits.push(`${readyCount} ✓`);
      }
      dlTraySummary.textContent = bits.join(" · ");
    }

    if (dlTrayMiniFill) {
      if (running.length > 0) {
        const avg = running.reduce((acc, t) => acc + Math.max(0, Math.min(100, Number(t.percent || 0))), 0) / running.length;
        dlTrayMiniFill.style.width = `${avg.toFixed(1)}%`;
      } else if (readyCount > 0) {
        dlTrayMiniFill.style.width = "100%";
      } else {
        dlTrayMiniFill.style.width = "0%";
      }
    }

    if (dlTrayClearBtn) dlTrayClearBtn.classList.toggle("hidden", finished.length === 0);
    if (dlTrayCloseBtn) dlTrayCloseBtn.classList.toggle("hidden", activeTotal > 0);
  }

  function buildTaskActionButtons(task) {
    if (task.status === "ready") {
      return `
        <button type="button" class="dl-task-btn btn-save" data-task-action="save" title="${supportsSavePicker ? "Guardar como..." : "Descargar archivo"}" aria-label="Guardar archivo">${TRAY_SAVE_SVG}</button>
        <button type="button" class="dl-task-btn" data-task-action="remove" title="Quitar de la bandeja" aria-label="Quitar">${TRAY_CANCEL_SVG}</button>
      `;
    }
    if (task.status === "error" || task.status === "cancelled") {
      return `
        <button type="button" class="dl-task-btn btn-retry" data-task-action="retry" title="Reintentar descarga" aria-label="Reintentar">${TRAY_RETRY_SVG}</button>
        <button type="button" class="dl-task-btn" data-task-action="remove" title="Quitar de la bandeja" aria-label="Quitar">${TRAY_CANCEL_SVG}</button>
      `;
    }
    return `
      <button type="button" class="dl-task-btn btn-cancel" data-task-action="cancel" title="Cancelar descarga" aria-label="Cancelar">${TRAY_CANCEL_SVG}</button>
    `;
  }

  function patchTaskCard(task) {
    if (!dlTrayList) return;
    const card = dlTrayList.querySelector(`.dl-task-card[data-task-id="${task.id}"]`);
    if (!card) {
      renderDownloadTray(true);
      return;
    }
    card.className = `dl-task-card state-${task.status}`;
    const pctEl = card.querySelector(".dl-task-pct");
    const fillEl = card.querySelector(".dl-task-fill");
    const metaEl = card.querySelector(".dl-task-meta");
    if (pctEl) pctEl.textContent = getTaskPercentLabel(task);
    if (fillEl) {
      const w = task.status === "ready" ? 100 : Math.max(0, Math.min(100, Number(task.percent || 0)));
      fillEl.style.width = `${w}%`;
    }
    if (metaEl) metaEl.textContent = getTaskMetaLine(task);

    if (card.dataset.renderedState !== task.status) {
      card.dataset.renderedState = task.status;
      const actionsEl = card.querySelector(".dl-task-actions");
      if (actionsEl) actionsEl.innerHTML = buildTaskActionButtons(task);
    }
  }

  function renderDownloadTray(reorder = false) {
    syncTrayChrome();
    if (!dlTrayList) return;

    const sorted = getSortedTasksForTray();
    const aliveIds = new Set(sorted.map((t) => t.id));
    for (const node of Array.from(dlTrayList.children)) {
      if (!aliveIds.has(node.dataset.taskId)) node.remove();
    }

    for (const task of sorted) {
      let card = dlTrayList.querySelector(`.dl-task-card[data-task-id="${task.id}"]`);
      if (!card) {
        card = document.createElement("div");
        card.className = `dl-task-card state-${task.status}`;
        card.setAttribute("role", "listitem");
        card.dataset.taskId = task.id;
        card.dataset.renderedState = task.status;
        const fmtTag = task.saveKind === "zip" ? "ZIP" : task.mode.toUpperCase();
        card.innerHTML = `
          <div class="dl-task-thumb-wrap">
            <img src="${escapeAttr(task.thumb || PLACEHOLDER_THUMB)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
            <span class="dl-task-fmt mono">${escapeHtml(fmtTag)}</span>
          </div>
          <div class="dl-task-main">
            <div class="dl-task-top">
              <div class="dl-task-title" title="${escapeAttr(task.title)}">${escapeHtml(task.title)}</div>
              <span class="dl-task-pct mono">${escapeHtml(getTaskPercentLabel(task))}</span>
            </div>
            <div class="dl-task-bar"><div class="dl-task-fill" style="width:${task.status === "ready" ? 100 : Math.max(0, Math.min(100, Number(task.percent || 0)))}%"></div></div>
            <div class="dl-task-meta">${escapeHtml(getTaskMetaLine(task))}</div>
          </div>
          <div class="dl-task-actions">${buildTaskActionButtons(task)}</div>
        `;
        dlTrayList.appendChild(card);
      } else {
        patchTaskCard(task);
        if (reorder) dlTrayList.appendChild(card);
      }
    }
  }

  function mirrorTaskToInlinePanel(task) {
    if (!task) return;
    if (task.kind === "single" && focusedSingleTaskId === task.id) {
      progressPanel.classList.remove("hidden");
      progressPanel.classList.toggle("ready", task.status === "ready");
      progressPanel.classList.toggle("error", task.status === "error");
      const pct = task.status === "ready" ? 100 : Math.max(0, Math.min(100, Number(task.percent || 0)));
      progressStage.textContent = task.stage || "Procesando...";
      progressPercent.textContent = `${pct.toFixed(pct === 100 || pct === 0 ? 0 : 1)}%`;
      progressFill.style.width = `${pct}%`;
      progressFill.classList.toggle("processing", task.status === "processing" || task.status === "starting");
      progressStats.textContent = task.status === "error" ? (task.error || task.statsText) : task.statsText;
      setPhaseStep(phaseSteps, task.status);
      cancelBtn.classList.toggle("hidden", isTaskFinished(task));
      if (task.status === "ready" && task.fileUrl) {
        manualDownloadLink.href = task.fileUrl;
        manualDownloadLink.dataset.filename = task.filename;
        manualDownloadLink.dataset.kind = task.saveKind;
        manualDownloadLink.classList.remove("hidden");
      } else {
        manualDownloadLink.classList.add("hidden");
      }
    } else if (task.kind === "playlist" && focusedPlaylistTaskId === task.id) {
      plProgressPanel.classList.remove("hidden");
      plProgressPanel.classList.toggle("ready", task.status === "ready");
      plProgressPanel.classList.toggle("error", task.status === "error");
      const pct = task.status === "ready" ? 100 : Math.max(0, Math.min(100, Number(task.percent || 0)));
      plProgressStage.textContent = task.stage || "Procesando lote...";
      plProgressPercent.textContent = `${pct.toFixed(pct === 100 || pct === 0 ? 0 : 1)}%`;
      plProgressFill.style.width = `${pct}%`;
      plProgressFill.classList.toggle("processing", task.status === "processing" || task.status === "starting");
      plProgressStats.textContent = task.status === "error" ? (task.error || task.statsText) : task.statsText;
      setPhaseStep(plPhaseSteps, task.status);
      if (task.itemStatuses && Object.keys(task.itemStatuses).length > 0) {
        syncRowLiveStatuses(task.itemStatuses);
      }
      if (task.failedDetails) renderFailedDetails(task.failedDetails);
      plCancelBtn.classList.toggle("hidden", isTaskFinished(task));
      if (task.status === "ready" && task.fileUrl) {
        plManualDownloadLink.href = task.fileUrl;
        plManualDownloadLink.dataset.filename = task.filename;
        plManualDownloadLink.dataset.kind = task.saveKind;
        plManualDownloadLink.classList.remove("hidden");
      } else {
        plManualDownloadLink.classList.add("hidden");
      }
    }
  }

  function closeTaskEventSource(task) {
    if (task && task.es) {
      try { task.es.close(); } catch {}
      task.es = null;
    }
  }

  function dispatchDownloadQueue() {
    let runningCount = getRunningTasks().length;
    const queued = getQueuedTasks();
    let idx = 0;

    while (runningCount < maxConcurrentJobs && idx < queued.length) {
      const nextTask = queued[idx++];
      nextTask.queuePos = 0;
      runningCount += 1;
      launchDownloadTask(nextTask);
    }

    let pos = 1;
    while (idx < queued.length) {
      const qTask = queued[idx++];
      qTask.queuePos = pos;
      qTask.stage = `En cola #${pos} · esperando espacio`;
      pos += 1;
      mirrorTaskToInlinePanel(qTask);
    }

    renderDownloadTray(true);
  }

  function enqueueDownloadTask(cfg) {
    const task = {
      id: `dl-${nextTaskSeq++}`,
      jobId: null,
      kind: cfg.kind,
      endpoint: cfg.endpoint,
      payload: cfg.payload,
      mode: cfg.mode,
      saveKind: cfg.saveKind,
      qualityLabel: cfg.qualityLabel,
      title: cfg.title || "Descarga",
      platform: cfg.platform || "Web",
      durationText: cfg.durationText || "",
      thumb: cfg.thumb || PLACEHOLDER_THUMB,
      sourceUrl: cfg.sourceUrl || "",
      itemCount: cfg.itemCount || 1,
      status: "queued",
      queuePos: 0,
      percent: 0,
      stage: cfg.saveHandle ? `En cola (destino: "${cfg.saveHandle.name}")` : "En cola...",
      statsText: "",
      fileUrl: "",
      filename: "",
      filesizeText: "",
      error: "",
      saveHandle: cfg.saveHandle || null,
      es: null,
      itemStatuses: {},
      failedDetails: [],
      completedItems: 0,
      totalItems: cfg.itemCount || 1,
      createdAt: Date.now(),
      finishedAt: null,
    };

    downloadTasks.push(task);
    trayDismissed = false;
    trayCollapsed = false;

    if (task.kind === "single") focusedSingleTaskId = task.id;
    else focusedPlaylistTaskId = task.id;

    dispatchDownloadQueue();
    mirrorTaskToInlinePanel(task);
    setHeroMascot("🚀", `Descargando (${getRunningTasks().length}/${maxConcurrentJobs})`);
    return task;
  }

  async function launchDownloadTask(task) {
    task.status = "starting";
    task.percent = 0;
    task.error = "";
    task.statsText = "";
    task.stage = task.saveHandle
      ? `Iniciando (destino: "${task.saveHandle.name}")...`
      : task.kind === "playlist"
        ? `Iniciando lote de ${task.itemCount} elementos...`
        : "Iniciando descarga...";
    renderDownloadTray(true);
    mirrorTaskToInlinePanel(task);

    try {
      const res = await fetch(task.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task.payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "No se pudo iniciar la descarga.");

      // Handle cancellation triggered while POST was still in flight
      if (task.status === "cancelled") {
        fetch(`/api/cancel/${data.job_id}`, { method: "POST" }).catch(() => {});
        await cleanupUnusedSaveHandle(task.saveHandle);
        task.saveHandle = null;
        return;
      }

      task.jobId = data.job_id;
      attachTaskEventSource(task);
    } catch (err) {
      await cleanupUnusedSaveHandle(task.saveHandle);
      task.saveHandle = null;
      task.status = "error";
      task.finishedAt = Date.now();
      task.error = err.message || "Error al iniciar la descarga.";
      task.stage = task.error;
      showError(task.error);
      mirrorTaskToInlinePanel(task);
      dispatchDownloadQueue();
    }
  }

  function attachTaskEventSource(task) {
    closeTaskEventSource(task);
    const es = new EventSource(`/api/progress/${task.jobId}`);
    task.es = es;

    es.onmessage = async (event) => {
      let data;
      try { data = JSON.parse(event.data); } catch { return; }

      const pct = Math.max(0, Math.min(100, Number(data.percent || 0)));
      task.percent = pct;
      task.stage = data.stage_label || (task.kind === "playlist" ? "Procesando lote..." : "Procesando...");

      const statParts = [];
      if (task.kind === "playlist") {
        if (data.item_statuses) {
          task.itemStatuses = data.item_statuses;
          pulsePlaylistTrackBubbles(task, data.item_statuses);
        }
        if (data.failed_details) task.failedDetails = data.failed_details;
        if (data.total_items > 0) {
          task.completedItems = data.completed_items || 0;
          task.totalItems = data.total_items;
          statParts.push(`${task.completedItems}/${task.totalItems}`);
          if (data.failed_items > 0) statParts.push(`Omitidos: ${data.failed_items}`);
        }
        if (data.batch_eta) statParts.push(`Restante: ${data.batch_eta}`);
        if (data.speed) statParts.push(data.speed);
      } else {
        if (data.downloaded_text && data.total_text) statParts.push(`${data.downloaded_text} / ${data.total_text}`);
        else if (data.downloaded_text) statParts.push(data.downloaded_text);
        if (data.speed) statParts.push(data.speed);
        if (data.eta) statParts.push(`Restante: ${data.eta}`);
      }
      task.statsText = statParts.join(" · ");

      if (data.status === "ready") {
        closeTaskEventSource(task);
        const fileUrl = `/api/file/${task.jobId}`;
        const defaultName = task.kind === "playlist" ? `playlist.${task.saveKind}` : `descarga.${task.mode}`;
        const finalName = data.filename || defaultName;
        task.fileUrl = fileUrl;
        task.filename = finalName;
        task.filesizeText = data.filesize_text || "";

        let savedText = `${finalName}${task.filesizeText ? ` · ${task.filesizeText}` : ""}`;
        const handle = task.saveHandle;
        task.saveHandle = null;

        if (handle) {
          task.status = "processing";
          task.stage = `Guardando en "${handle.name}"...`;
          patchTaskCard(task);
          mirrorTaskToInlinePanel(task);
          try {
            await streamUrlToHandle(fileUrl, handle);
            task.stage = "¡Guardado con éxito!";
            savedText = `Guardado como "${handle.name}"${task.filesizeText ? ` · ${task.filesizeText}` : ""}`;
          } catch {
            showError("No se pudo escribir en la ubicación elegida. Usa el botón de guardar en la bandeja.");
            savedText = `${finalName} · Pulsa guardar`;
          }
        } else {
          task.stage = "¡Descarga lista!";
          scheduleBrowserDownload(fileUrl, finalName);
        }

        task.status = "ready";
        task.percent = 100;
        task.finishedAt = Date.now();
        task.statsText = savedText;
        setHeroMascot("🥳", "¡Descarga completada!");
        sfx.complete();

        addHistoryItem({
          jobId: task.jobId,
          title:
            task.kind === "playlist"
              ? `${task.title} (${data.completed_items || task.itemCount} ítems)`
              : task.title,
          platform: task.platform,
          durationText: task.durationText,
          thumb: task.thumb,
          sourceUrl: task.sourceUrl,
          mode: task.mode.toUpperCase() + (task.saveKind === "zip" ? " ZIP" : ""),
          quality: task.qualityLabel,
          filesizeText: task.filesizeText,
          fileUrl,
          filename: finalName,
          saveKind: task.saveKind,
        });

        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      } else if (data.status === "error") {
        closeTaskEventSource(task);
        await cleanupUnusedSaveHandle(task.saveHandle);
        task.saveHandle = null;
        task.status = "error";
        task.finishedAt = Date.now();
        task.error = data.error || "Error durante la descarga.";
        task.statsText = task.error;
        showError(task.error);
        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      } else if (data.status === "cancelled") {
        closeTaskEventSource(task);
        await cleanupUnusedSaveHandle(task.saveHandle);
        task.saveHandle = null;
        task.status = "cancelled";
        task.finishedAt = Date.now();
        task.stage = "Descarga cancelada";
        task.statsText = "Operación cancelada.";
        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      } else {
        task.status = data.status === "processing" ? "processing" : "downloading";
        patchTaskCard(task);
        syncTrayChrome();
        mirrorTaskToInlinePanel(task);
      }
    };

    es.onerror = async () => {
      if (isTaskFinished(task)) return;
      closeTaskEventSource(task);
      await cleanupUnusedSaveHandle(task.saveHandle);
      task.saveHandle = null;
      task.status = "error";
      task.finishedAt = Date.now();
      task.error = "Se perdió la conexión con el servidor.";
      task.stage = task.error;
      mirrorTaskToInlinePanel(task);
      dispatchDownloadQueue();
    };
  }

  async function cancelDownloadTask(taskId) {
    const task = findDownloadTask(taskId);
    if (!task || isTaskFinished(task)) return;
    sfx.click();

    if (task.status === "queued" || (task.status === "starting" && !task.jobId)) {
      task.status = "cancelled";
      task.finishedAt = Date.now();
      task.stage = "Descarga cancelada";
      task.statsText = "Cancelada antes de iniciar.";
      await cleanupUnusedSaveHandle(task.saveHandle);
      task.saveHandle = null;
      mirrorTaskToInlinePanel(task);
      dispatchDownloadQueue();
      return;
    }

    task.stage = "Cancelando...";
    patchTaskCard(task);
    mirrorTaskToInlinePanel(task);

    const jobIdToCancel = task.jobId;
    try {
      await fetch(`/api/cancel/${jobIdToCancel}`, { method: "POST" });
    } catch {}

    // Fallback in case SSE already disconnected before emitting cancelled
    setTimeout(async () => {
      if (!isTaskFinished(task)) {
        closeTaskEventSource(task);
        await cleanupUnusedSaveHandle(task.saveHandle);
        task.saveHandle = null;
        task.status = "cancelled";
        task.finishedAt = Date.now();
        task.stage = "Descarga cancelada";
        task.statsText = "Operación cancelada.";
        mirrorTaskToInlinePanel(task);
        dispatchDownloadQueue();
      }
    }, 1500);
  }

  function retryDownloadTask(taskId) {
    const task = findDownloadTask(taskId);
    if (!task || !isTaskFinished(task)) return;
    sfx.analyze();
    task.jobId = null;
    task.status = "queued";
    task.percent = 0;
    task.error = "";
    task.statsText = "";
    task.stage = "En cola...";
    task.fileUrl = "";
    task.filename = "";
    task.filesizeText = "";
    task.itemStatuses = {};
    task.failedDetails = [];
    task.createdAt = Date.now();
    task.finishedAt = null;
    trayDismissed = false;
    trayCollapsed = false;
    dispatchDownloadQueue();
    mirrorTaskToInlinePanel(task);
  }

  function removeDownloadTask(taskId) {
    const idx = downloadTasks.findIndex((t) => t.id === taskId);
    if (idx < 0) return;
    const task = downloadTasks[idx];
    if (!isTaskFinished(task)) return;
    closeTaskEventSource(task);
    downloadTasks.splice(idx, 1);
    if (focusedSingleTaskId === taskId) focusedSingleTaskId = null;
    if (focusedPlaylistTaskId === taskId) focusedPlaylistTaskId = null;
    sfx.click();
    renderDownloadTray(true);
  }

  function clearFinishedTasks() {
    downloadTasks = downloadTasks.filter((t) => !isTaskFinished(t));
    sfx.click();
    renderDownloadTray(true);
  }

  function initDownloadTray() {
    if (dlTrayMaxSlots) dlTrayMaxSlots.textContent = String(maxConcurrentJobs);

    if (queuePillBtn) {
      queuePillBtn.addEventListener("click", () => {
        if (downloadTasks.length === 0) return;
        sfx.click();
        if (trayDismissed) {
          trayDismissed = false;
          trayCollapsed = false;
        } else {
          trayCollapsed = !trayCollapsed;
        }
        syncTrayChrome();
      });
    }

    if (dlTrayHead) {
      dlTrayHead.addEventListener("click", () => {
        trayCollapsed = !trayCollapsed;
        sfx.click();
        syncTrayChrome();
      });
    }

    if (dlTrayToggleBtn) {
      dlTrayToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        trayCollapsed = !trayCollapsed;
        sfx.click();
        syncTrayChrome();
      });
    }

    if (dlTrayClearBtn) {
      dlTrayClearBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        clearFinishedTasks();
      });
    }

    if (dlTrayCloseBtn) {
      dlTrayCloseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (hasActiveDownloads()) return;
        trayDismissed = true;
        sfx.click();
        syncTrayChrome();
      });
    }

    if (dlTrayList) {
      dlTrayList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-task-action]");
        if (!btn) return;
        const card = btn.closest(".dl-task-card");
        const taskId = card && card.dataset.taskId;
        if (!taskId) return;
        const action = btn.dataset.taskAction;
        if (action === "cancel") {
          cancelDownloadTask(taskId);
        } else if (action === "retry") {
          retryDownloadTask(taskId);
        } else if (action === "remove") {
          removeDownloadTask(taskId);
        } else if (action === "save") {
          const task = findDownloadTask(taskId);
          if (task && task.fileUrl) {
            sfx.click();
            saveFileWithPrompt(task.fileUrl, task.filename || `descarga.${task.saveKind}`, task.saveKind);
          }
        }
      });
    }
  }

  // Start Single Download (Non-Blocking Multi-Download Queue)
  downloadBtn.addEventListener("click", startDownload);

  async function startDownload() {
    if (!currentMedia || !selectedOption) return;
    hideError();

    const trim = getValidatedTrim();
    if (trim.error) {
      showError(trim.error);
      return;
    }

    const chosenLabel = selectedOption.label;
    const chosenMode = currentMode;
    let saveHandle = null;

    if (supportsSavePicker && askSaveToggle && askSaveToggle.checked) {
      const base = trim.active
        ? `${currentMedia.title || "clip"} [clip]`
        : currentMedia.title || "descarga";
      const picked = await pickSaveFileHandle(sanitizeSuggestedName(base, `.${chosenMode}`), chosenMode);
      if (picked === "cancelled") return;
      saveHandle = picked;
    }

    stopPreview();
    sfx.analyze();

    const task = enqueueDownloadTask({
      kind: "single",
      endpoint: "/api/download",
      payload: {
        url: currentMedia.webpage_url || urlInput.value.trim(),
        mode: chosenMode,
        format_selector: selectedOption.format_selector,
        audio_bitrate: chosenMode === "mp3" ? selectedOption.bitrate : 192,
        title: currentMedia.title || "",
        embed_thumbnail: embedThumbToggle.checked,
        custom_artist: currentMedia.spotify_artist || "",
        custom_cover_url: currentMedia.custom_cover_url || "",
        start_time: trim.active ? trim.start : null,
        end_time: trim.active ? trim.end : null,
      },
      mode: chosenMode,
      saveKind: chosenMode,
      qualityLabel: trim.active ? `${chosenLabel} (Recorte)` : chosenLabel,
      title: currentMedia.title || "Archivo multimedia",
      platform: currentMedia.platform || "Web",
      durationText: currentMedia.duration_text || "",
      thumb: mediaThumb.src || PLACEHOLDER_THUMB,
      sourceUrl: currentMedia.spotify_url || currentMedia.webpage_url || urlInput.value.trim(),
      itemCount: 1,
      saveHandle,
    });

    flashSingleDownloadBtn(
      task.status === "queued"
        ? `✓ En cola #${task.queuePos || 1} (puedes agregar más)`
        : "✓ Bajando en bandeja (puedes seguir buscando)"
    );
  }

  cancelBtn.addEventListener("click", () => {
    if (focusedSingleTaskId) cancelDownloadTask(focusedSingleTaskId);
  });

  manualDownloadLink.addEventListener("click", (e) => {
    if (!supportsSavePicker) return;
    e.preventDefault();
    saveFileWithPrompt(
      manualDownloadLink.href,
      manualDownloadLink.dataset.filename || "descarga.mp4",
      manualDownloadLink.dataset.kind || "mp4"
    );
  });

  // =========================================================
  // Playlist Workbench (Parallel ×3 + Individual Spotify Covers)
  // =========================================================
  function renderPlaylistCard(pl) {
    stopPreview();
    setPlatformThemeOnly(pl.webpage_url || pl.platform || urlInput.value);

    plTitle.textContent = pl.title || "Playlist";
    plPlatform.textContent = pl.platform || "Web";
    plUploader.textContent = pl.uploader || "";
    plSourceLink.href = pl.webpage_url || urlInput.value.trim();
    plCountPill.textContent = `${pl.item_count} ${pl.item_count === 1 ? "elemento" : "elementos"}`;
    plParallelPill.textContent = `Paralelo ×${playlistConcurrency}`;

    if (pl.total_duration_text) {
      plDuration.textContent = pl.total_duration_text;
      plDuration.classList.remove("hidden");
    } else {
      plDuration.classList.add("hidden");
    }

    if (pl.truncated) {
      plNotice.textContent = `Mostrando los primeros ${pl.max_items} elementos de la playlist`;
      plNotice.classList.remove("hidden");
    } else {
      plNotice.classList.add("hidden");
    }

    const unavail = pl.unavailable_items || [];
    if (unavail.length > 0) {
      plUnavailSummary.textContent = `${unavail.length} ${
        unavail.length === 1 ? "elemento no disponible omitido" : "elementos no disponibles omitidos"
      }`;
      plUnavailList.innerHTML = unavail
        .map(
          (u) => `
            <div class="pl-unavail-row">
              <span><strong>#${escapeHtml(u.position)}</strong> · ${escapeHtml(u.reason)}</span>
              ${u.url ? `<a href="${escapeAttr(u.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>` : ""}
            </div>
          `
        )
        .join("");
      plUnavailList.classList.add("hidden");
      plUnavailToggle.setAttribute("aria-expanded", "false");
      plUnavailableWrap.classList.remove("hidden");
    } else {
      plUnavailableWrap.classList.add("hidden");
    }

    if (pl.thumbnail) {
      const plSrc = resolveFastThumbUrl(pl.thumbnail);
      plThumb.src = plSrc;
      if (plAmbientThumb) {
        plAmbientThumb.src = plSrc;
        plAmbientThumb.classList.remove("hidden");
      }
      plThumb.onerror = () => {
        plThumb.onerror = null;
        plThumb.src = PLACEHOLDER_THUMB;
        if (plAmbientThumb) {
          plAmbientThumb.removeAttribute("src");
          plAmbientThumb.classList.add("hidden");
        }
      };
    } else {
      plThumb.src = PLACEHOLDER_THUMB;
      if (plAmbientThumb) {
        plAmbientThumb.removeAttribute("src");
        plAmbientThumb.classList.add("hidden");
      }
    }

    plSelectedIds = new Set((pl.items || []).map((it) => String(it.index)));
    plItemStatuses = {};
    plFilterQuery = "";
    plFilterInput.value = "";

    const sampleTitles = samplePlaylistItems(pl.items, 18);
    const detPlMood = updateMoodFromText({
      title: pl.title,
      uploader: pl.uploader,
      extra: sampleTitles,
    });
    updatePlaylistMoodBadge(MOOD_PROFILES[detPlMood] || MOOD_PROFILES.default);
    requestAiMoodForContent({
      mediaType: "playlist",
      title: pl.title,
      uploader: pl.uploader,
      platform: pl.platform,
      url: pl.webpage_url || "",
      sampleTitles,
      totalItems: (pl.items || []).length,
    });
    syncCurrentFavoriteButtons();

    const defaultPlMode =
      preferredMode ||
      (defaultFormatPref !== "auto" ? defaultFormatPref : null) ||
      pl.default_mode ||
      ((pl.platform || "").toLowerCase().includes("soundcloud") ? "mp3" : "mp4");
    switchPlaylistMode(defaultPlMode);
    renderPlaylistItems();

    resultCard.classList.add("hidden");
    searchCard.classList.add("hidden");
    playlistCard.classList.remove("hidden");
    sfx.ready();
    scrollCardToCenter(playlistCard);
  }

  plUnavailToggle.addEventListener("click", () => {
    const isHidden = plUnavailList.classList.toggle("hidden");
    plUnavailToggle.setAttribute("aria-expanded", String(!isHidden));
  });

  function switchPlaylistMode(mode) {
    if (!currentPlaylist) return;
    plMode = mode === "mp3" ? "mp3" : "mp4";
    plSegmented.classList.toggle("is-mp3", plMode === "mp3");
    plTabMp4.classList.toggle("active", plMode === "mp4");
    plTabMp4.setAttribute("aria-selected", String(plMode === "mp4"));
    plTabMp3.classList.toggle("active", plMode === "mp3");
    plTabMp3.setAttribute("aria-selected", String(plMode === "mp3"));
    plPresetHeading.textContent = plMode === "mp4" ? "RESOLUCIÓN MP4 PARA EL LOTE" : "CALIDAD MP3 PARA EL LOTE";
    renderPlaylistPresets();
  }

  plTabMp4.addEventListener("click", () => { sfx.mode("mp4"); switchPlaylistMode("mp4"); });
  plTabMp3.addEventListener("click", () => { sfx.mode("mp3"); switchPlaylistMode("mp3"); });

  function renderPlaylistPresets() {
    plPresetGrid.innerHTML = "";
    const presets = plMode === "mp4" ? currentPlaylist.video_presets || [] : currentPlaylist.audio_presets || [];
    const prefRate = Number(preferredMp3Bitrate) || 0;
    plSelectedPreset =
      plMode === "mp4"
        ? presets.find((p) => p.id === "1080") || presets[0] || null
        : (prefRate ? presets.find((p) => Number(p.bitrate) === prefRate) : null) ||
          presets.find((p) => p.recommended) ||
          presets[0] ||
          null;

    for (const p of presets) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-card" + (plSelectedPreset && p.id === plSelectedPreset.id ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(plSelectedPreset && p.id === plSelectedPreset.id));

      let badgeClass = "";
      if (p.recommended) badgeClass = "badge-rec";
      else if (p.badge === "Full HD" || p.badge === "HD" || p.badge === "Auto") badgeClass = "badge-hd";

      btn.innerHTML = `
        <div class="q-top">
          <span class="q-label">${escapeHtml(p.label)}</span>
          <span class="q-badge ${badgeClass}">${escapeHtml(p.badge)}</span>
        </div>
        <div class="q-desc">${escapeHtml(p.description)}</div>
      `;

      btn.addEventListener("click", () => {
        sfx.select();
        plSelectedPreset = p;
        for (const card of plPresetGrid.querySelectorAll(".q-card")) {
          card.classList.remove("selected");
          card.setAttribute("aria-checked", "false");
        }
        btn.classList.add("selected");
        btn.setAttribute("aria-checked", "true");
        updatePlaylistDownloadBtn();
        updatePlaylistEstimate();
      });

      plPresetGrid.appendChild(btn);
    }

    updatePlaylistDownloadBtn();
    updatePlaylistEstimate();
  }

  function formatApproxBytes(bytes) {
    if (!bytes || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1024 ? `~${(mb / 1024).toFixed(1)} GB` : `~${Math.max(1, Math.round(mb))} MB`;
  }

  function formatApproxSeconds(sec) {
    if (!sec || sec <= 0) return "";
    const total = Math.max(4, Math.round(sec));
    if (total < 60) return `~${total}s`;
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `~${h}h ${String(m).padStart(2, "0")}m`;
    return s >= 10 && m < 10 ? `~${m}m ${String(s).padStart(2, "0")}s` : `~${m}m`;
  }

  function updatePlaylistEstimate() {
    if (!currentPlaylist || !plSelectedPreset || plSelectedIds.size === 0) {
      plEstimateStrip.classList.add("hidden");
      return;
    }
    const selItems = (currentPlaylist.items || []).filter((it) => plSelectedIds.has(String(it.index)));
    const count = selItems.length;
    const totalSec = selItems.reduce((acc, it) => acc + (Number(it.duration) || 210), 0);
    const workers = Math.min(playlistConcurrency, count);

    let estBytes = 0;
    let serialSec = 0;
    if (plMode === "mp3") {
      const kbps = plSelectedPreset.bitrate || 192;
      estBytes = (totalSec * kbps * 1000) / 8;
      serialSec = estBytes / (2.2 * 1024 * 1024) + count * 3.0;
    } else {
      const kbpsMap = { 0: 5500, 1080: 3200, 720: 1600, 480: 850, 360: 450 };
      const kbps = kbpsMap[plSelectedPreset.max_height] || 2200;
      estBytes = (totalSec * kbps * 1000) / 8;
      serialSec = estBytes / (2.8 * 1024 * 1024) + count * 3.2;
    }
    const parallelSec = serialSec / Math.max(1, workers * 0.85);
    plEstimateText.textContent = `Estimado (×${workers} en paralelo): ${formatApproxSeconds(parallelSec)} aprox. · Peso aprox.: ${formatApproxBytes(estBytes)}`;
    plEstimateStrip.classList.remove("hidden");
  }

  function renderPlaylistItems() {
    if (!currentPlaylist) return;
    plItemsList.innerHTML = "";
    const allItems = currentPlaylist.items || [];
    const q = plFilterQuery.trim().toLowerCase();
    const filtered = q
      ? allItems.filter(
          (it) => (it.title || "").toLowerCase().includes(q) || (it.uploader || "").toLowerCase().includes(q)
        )
      : allItems;

    if (filtered.length === 0) {
      plItemsList.innerHTML = `<div class="pl-empty-filter">Ningún elemento coincide con "${escapeHtml(plFilterQuery)}".</div>`;
      updatePlaylistSelectionUI();
      return;
    }

    const padLen = Math.max(2, String(allItems.length).length);
    const frag = document.createDocumentFragment();

    for (const item of filtered) {
      const key = String(item.index);
      const isChecked = plSelectedIds.has(key);
      const row = document.createElement("div");
      row.className = "pl-item-row" + (isChecked ? " checked" : "");
      row.setAttribute("role", "listitem");
      row.dataset.itemKey = key;
      row.dataset.itemUrl = item.url || "";

      const st = plItemStatuses[item.url];
      const stateHtml =
        st === "active"
          ? `<span class="pl-row-state state-active">Bajando...</span>`
          : st === "done"
            ? `<span class="pl-row-state state-done">Listo ✓</span>`
            : st === "error"
              ? `<span class="pl-row-state state-error">Falló !</span>`
              : "";

      const origPos = Number(item.playlist_pos) || Number(item.index) || 0;
      const posNote = origPos && origPos !== Number(item.index) ? `Pos. original #${origPos}` : "";
      const subParts = [item.uploader, posNote].filter(Boolean);

      row.innerHTML = `
        <span class="pl-check" aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
        <span class="pl-idx mono" title="${escapeAttr(posNote || `#${item.index}`)}">${String(item.index).padStart(padLen, "0")}</span>
        <img class="pl-row-thumb" src="${escapeAttr(resolveFastThumbUrl(item.thumbnail))}" alt="" loading="lazy" referrerpolicy="no-referrer" />
        <div class="pl-row-info">
          <div class="pl-row-title">${escapeHtml(item.title)}</div>
          ${subParts.length ? `<div class="pl-row-sub">${escapeHtml(subParts.join(" · "))}</div>` : ""}
        </div>
        ${stateHtml}
        ${item.duration_text ? `<span class="pl-row-dur mono">${escapeHtml(item.duration_text)}</span>` : ""}
        ${
          item.url
            ? `<a class="pl-row-link" href="${escapeAttr(item.url)}" target="_blank" rel="noopener noreferrer" title="Abrir enlace original" aria-label="Abrir enlace original">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>`
            : ""
        }
      `;

      const extLink = row.querySelector(".pl-row-link");
      if (extLink) extLink.addEventListener("click", (e) => e.stopPropagation());

      row.addEventListener("click", () => {
        sfx.select();
        if (plSelectedIds.has(key)) {
          plSelectedIds.delete(key);
          row.classList.remove("checked");
        } else {
          plSelectedIds.add(key);
          row.classList.add("checked");
        }
        updatePlaylistSelectionUI();
      });

      frag.appendChild(row);
    }

    plItemsList.appendChild(frag);
    updatePlaylistSelectionUI();
  }

  function syncRowLiveStatuses(statusMap) {
    if (!statusMap) return;
    plItemStatuses = statusMap;
    for (const row of plItemsList.querySelectorAll(".pl-item-row")) {
      const st = statusMap[row.dataset.itemUrl];
      let badge = row.querySelector(".pl-row-state");
      if (!st) { if (badge) badge.remove(); continue; }
      if (!badge) {
        badge = document.createElement("span");
        const anchor = row.querySelector(".pl-row-dur") || row.querySelector(".pl-row-link");
        row.insertBefore(badge, anchor || null);
      }
      badge.className = `pl-row-state state-${st}`;
      badge.textContent = st === "active" ? "Bajando..." : st === "done" ? "Listo ✓" : "Falló !";
    }
  }

  function renderFailedDetails(failedDetails) {
    if (!failedDetails || failedDetails.length === 0) {
      plFailedBox.classList.add("hidden");
      return;
    }
    plFailedHead.textContent = `${failedDetails.length} ${
      failedDetails.length === 1 ? "elemento omitido por error:" : "elementos omitidos por error:"
    }`;
    plFailedList.innerHTML = failedDetails
      .map(
        (f) => `
          <div class="pl-failed-row">
            <div class="pl-failed-info">
              <div class="pl-failed-title">#${escapeHtml(f.index)} · ${escapeHtml(f.title)}</div>
              <div class="pl-failed-reason">${escapeHtml(f.reason)}</div>
            </div>
            ${f.url ? `<a class="pl-failed-link" href="${escapeAttr(f.url)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>` : ""}
          </div>
        `
      )
      .join("");
    plFailedBox.classList.remove("hidden");
  }

  function updatePlaylistSelectionUI() {
    if (!currentPlaylist) return;
    const total = (currentPlaylist.items || []).length;
    const unavailCount = (currentPlaylist.unavailable_items || []).length;
    plSelectedCount.textContent =
      unavailCount > 0
        ? `${plSelectedIds.size} de ${total} disponibles (${unavailCount} omitidos)`
        : `${plSelectedIds.size} de ${total} seleccionados`;
    updatePlaylistDownloadBtn();
    updatePlaylistEstimate();
  }

  function updatePlaylistDownloadBtn() {
    syncBusyMotion();
    if (!currentPlaylist || !plSelectedPreset) { plDownloadBtn.disabled = true; return; }
    const sel = plSelectedIds.size;
    plDownloadBtn.disabled = sel === 0;
    if (plBtnFlashTimer) return;
    if (sel === 0) { plDownloadBtnText.textContent = "Selecciona al menos 1 elemento"; return; }
    const ext = plMode.toUpperCase();
    const noun = plMode === "mp3" ? (sel === 1 ? "audio" : "audios") : (sel === 1 ? "video" : "videos");
    plDownloadBtnText.textContent = `Descargar ${sel} ${noun} en ${ext}${sel > 1 ? " (ZIP)" : ""} · ${plSelectedPreset.label}`;
  }

  function flashPlaylistDownloadBtn(label) {
    if (plBtnFlashTimer) clearTimeout(plBtnFlashTimer);
    plDownloadBtnText.textContent = label;
    plBtnFlashTimer = setTimeout(() => {
      plBtnFlashTimer = null;
      updatePlaylistDownloadBtn();
    }, 1350);
  }

  plSelectAllBtn.addEventListener("click", () => {
    if (!currentPlaylist) return;
    const q = plFilterQuery.trim().toLowerCase();
    for (const it of currentPlaylist.items || []) {
      if (!q || (it.title || "").toLowerCase().includes(q) || (it.uploader || "").toLowerCase().includes(q)) {
        plSelectedIds.add(String(it.index));
      }
    }
    renderPlaylistItems();
  });

  plSelectNoneBtn.addEventListener("click", () => {
    if (!currentPlaylist) return;
    const q = plFilterQuery.trim().toLowerCase();
    if (!q) plSelectedIds.clear();
    else {
      for (const it of currentPlaylist.items || []) {
        if ((it.title || "").toLowerCase().includes(q) || (it.uploader || "").toLowerCase().includes(q)) {
          plSelectedIds.delete(String(it.index));
        }
      }
    }
    renderPlaylistItems();
  });

  plFilterInput.addEventListener("input", () => {
    plFilterQuery = plFilterInput.value;
    renderPlaylistItems();
  });

  function resetPlaylistProgressPanel() {
    focusedPlaylistTaskId = null;
    plItemStatuses = {};
    syncRowLiveStatuses({});
    plProgressPanel.classList.add("hidden");
    plProgressPanel.classList.remove("ready", "error");
    plProgressFill.classList.remove("processing");
    plProgressFill.style.width = "0%";
    plProgressPercent.textContent = "0%";
    plProgressStage.textContent = "Preparando lote...";
    plProgressStats.textContent = "";
    plCancelBtn.classList.add("hidden");
    plManualDownloadLink.classList.add("hidden");
    plFailedBox.classList.add("hidden");
    plFailedList.innerHTML = "";
    setPhaseStep(plPhaseSteps, "queued");
  }

  plDownloadBtn.addEventListener("click", startPlaylistDownload);

  async function startPlaylistDownload() {
    if (!currentPlaylist || !plSelectedPreset || plSelectedIds.size === 0) return;
    hideError();

    const selectedItems = (currentPlaylist.items || [])
      .filter((it) => plSelectedIds.has(String(it.index)))
      .map((it) => ({
        url: it.url,
        title: it.title,
        artist: it.uploader || "",
        duration: it.duration || null,
        cover_url: it.thumbnail || currentPlaylist.thumbnail || "",
      }));

    if (selectedItems.length === 0) return;

    const chosenMode = plMode;
    const isZip = selectedItems.length > 1;
    const saveKind = isZip ? "zip" : chosenMode;
    let saveHandle = null;

    if (supportsSavePicker && plAskSaveToggle && plAskSaveToggle.checked) {
      const baseName = isZip
        ? `${currentPlaylist.title || "Playlist"} (${chosenMode.toUpperCase()})`
        : selectedItems[0].title || currentPlaylist.title || "descarga";
      const picked = await pickSaveFileHandle(sanitizeSuggestedName(baseName, `.${saveKind}`), saveKind);
      if (picked === "cancelled") return;
      saveHandle = picked;
    }

    sfx.analyze();
    resetPlaylistProgressPanel();

    const task = enqueueDownloadTask({
      kind: "playlist",
      endpoint: "/api/download-playlist",
      payload: {
        playlist_title: currentPlaylist.title || "Playlist",
        mode: chosenMode,
        max_height: chosenMode === "mp4" ? plSelectedPreset.max_height : 0,
        audio_bitrate: chosenMode === "mp3" ? plSelectedPreset.bitrate : 192,
        embed_thumbnail: plEmbedThumbToggle.checked,
        items: selectedItems,
      },
      mode: chosenMode,
      saveKind,
      qualityLabel: plSelectedPreset.label,
      title: currentPlaylist.title || "Playlist",
      platform: currentPlaylist.platform || "Web",
      durationText: currentPlaylist.total_duration_text || "",
      thumb: plThumb.src || PLACEHOLDER_THUMB,
      sourceUrl: currentPlaylist.webpage_url || urlInput.value.trim(),
      itemCount: selectedItems.length,
      saveHandle,
    });

    flashPlaylistDownloadBtn(
      task.status === "queued"
        ? `✓ Lote en cola #${task.queuePos || 1}`
        : "✓ Lote en bandeja · puedes seguir descargando"
    );
  }

  plCancelBtn.addEventListener("click", () => {
    if (focusedPlaylistTaskId) cancelDownloadTask(focusedPlaylistTaskId);
  });

  plManualDownloadLink.addEventListener("click", (e) => {
    if (!supportsSavePicker) return;
    e.preventDefault();
    saveFileWithPrompt(
      plManualDownloadLink.href,
      plManualDownloadLink.dataset.filename || "playlist.zip",
      plManualDownloadLink.dataset.kind || "zip"
    );
  });

  // =========================================================
  // Persistent Favorites & Visual Poster History (localStorage)
  // =========================================================
  const HEART_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  const DL_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`;

  function isFavoritedUrl(url) {
    if (!url) return false;
    return favoriteItems.some((f) => f.sourceUrl === url);
  }

  function loadFavorites() {
    try {
      const raw = localStorage.getItem("omnidl-favorites");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) favoriteItems = parsed.slice(0, 24);
      }
    } catch {}
    renderFavorites(false);
  }

  function saveFavorites() {
    try { localStorage.setItem("omnidl-favorites", JSON.stringify(favoriteItems.slice(0, 24))); } catch {}
  }

  function toggleFavorite(item) {
    if (!item || !item.sourceUrl) return;
    const idx = favoriteItems.findIndex((f) => f.sourceUrl === item.sourceUrl);
    if (idx >= 0) {
      favoriteItems.splice(idx, 1);
      sfx.fav(false);
    } else {
      sfx.fav(true);
      favoriteItems.unshift({
        title: item.title || "Guardado",
        platform: item.platform || "Web",
        thumb: item.thumb || PLACEHOLDER_THUMB,
        durationText: item.durationText || "",
        metaText: item.metaText || item.platform || "Favorito",
        sourceUrl: item.sourceUrl,
      });
      favoriteItems = favoriteItems.slice(0, 24);
    }
    saveFavorites();
    syncCurrentFavoriteButtons();
    renderFavorites(false);
    renderHistory(false);
  }

  function syncCurrentFavoriteButtons() {
    if (favoriteMediaBtn && currentMedia) {
      const url = currentMedia.spotify_url || currentMedia.webpage_url || urlInput.value.trim();
      const fav = isFavoritedUrl(url);
      favoriteMediaBtn.classList.toggle("is-fav", fav);
      if (favoriteMediaLabel) favoriteMediaLabel.textContent = fav ? "Guardado" : "Favorito";
    }
    if (favoritePlBtn && currentPlaylist) {
      const url = currentPlaylist.webpage_url || urlInput.value.trim();
      const fav = isFavoritedUrl(url);
      favoritePlBtn.classList.toggle("is-fav", fav);
      if (favoritePlLabel) favoritePlLabel.textContent = fav ? "Guardado" : "Favorito";
    }
  }

  if (favoriteMediaBtn) {
    favoriteMediaBtn.addEventListener("click", () => {
      if (!currentMedia) return;
      toggleFavorite({
        title: currentMedia.title,
        platform: currentMedia.platform,
        thumb: mediaThumb.src || PLACEHOLDER_THUMB,
        durationText: currentMedia.duration_text || "",
        metaText: currentMedia.uploader || currentMedia.platform,
        sourceUrl: currentMedia.spotify_url || currentMedia.webpage_url || urlInput.value.trim(),
      });
    });
  }

  if (favoritePlBtn) {
    favoritePlBtn.addEventListener("click", () => {
      if (!currentPlaylist) return;
      toggleFavorite({
        title: currentPlaylist.title,
        platform: currentPlaylist.platform,
        thumb: plThumb.src || PLACEHOLDER_THUMB,
        durationText: currentPlaylist.total_duration_text || `${currentPlaylist.item_count} ítems`,
        metaText: `Playlist · ${currentPlaylist.item_count} ítems`,
        sourceUrl: currentPlaylist.webpage_url || urlInput.value.trim(),
      });
    });
  }

  function renderFavorites(forceShow = false) {
    const count = favoriteItems.length;
    syncSettingsDataCounters();
    if (favBadgeCount) {
      favBadgeCount.textContent = count;
      favBadgeCount.classList.toggle("hidden", count === 0);
    }
    if (count === 0) {
      if (!forceShow) {
        favoritesSection.classList.add("hidden");
        return;
      }
      favoritesSection.classList.remove("hidden");
      favoritesList.innerHTML = `<div class="empty-strip-card">Aún no tienes favoritos. Pulsa <strong>♥ Favorito</strong> en cualquier video, canción o playlist para guardarlo aquí.</div>`;
      return;
    }
    favoritesSection.classList.remove("hidden");
    favoritesList.innerHTML = "";
    for (const item of favoriteItems) {
      const card = document.createElement("div");
      card.className = "poster-card";
      card.innerHTML = `
        <div class="poster-thumb-wrap">
          <img src="${escapeAttr(item.thumb || PLACEHOLDER_THUMB)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
          ${item.durationText ? `<span class="poster-dur mono">${escapeHtml(item.durationText)}</span>` : ""}
        </div>
        <div class="poster-body">
          <div class="poster-text">
            <div class="poster-title" title="${escapeAttr(item.title)}">${escapeHtml(item.title)}</div>
            <div class="poster-meta">★ ${escapeHtml(item.metaText || item.platform)}</div>
          </div>
          <div class="poster-actions">
            <button type="button" class="poster-icon-btn is-fav fav-rm-btn" title="Quitar de favoritos" aria-label="Quitar de favoritos">${HEART_SVG}</button>
            <button type="button" class="poster-icon-btn primary-dl-icon open-fav-btn" title="Cargar enlace" aria-label="Cargar enlace">${DL_SVG}</button>
          </div>
        </div>
      `;
      const openFn = () => {
        urlInput.value = item.sourceUrl;
        syncInputState();
        analyzeUrl(item.sourceUrl);
      };
      card.querySelector(".poster-thumb-wrap").addEventListener("click", openFn);
      card.querySelector(".open-fav-btn").addEventListener("click", openFn);
      card.querySelector(".fav-rm-btn").addEventListener("click", () => toggleFavorite(item));
      favoritesList.appendChild(card);
    }

    // Smart Bento Filler when 1–3 items exist so the 4-col row never looks half-empty
    if (count > 0 && count < 4) {
      const remaining = 4 - count;
      const filler = document.createElement("div");
      filler.className = `poster-filler-card span-${remaining}`;
      filler.innerHTML = `
        <div class="filler-top">
          <span class="filler-kicker mono">COLECCIÓN · ${count} ${count === 1 ? "GUARDADO" : "GUARDADOS"}</span>
          <span class="filler-eq-mini" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div>
          <h4 class="filler-title">Tus links favoritos siempre a mano</h4>
          <p class="filler-sub">Guarda videos, canciones o playlists completas con ♥ para recargarlos en 1 clic cuando vuelvas.</p>
        </div>
        <div class="filler-actions">
          <button type="button" class="filler-btn primary-filler inline-icon-btn" data-filler-go="vibes">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="14" r="5"></circle><circle cx="17.5" cy="7.5" r="3.5"></circle><circle cx="18" cy="16.5" r="2"></circle></svg>
            <span>Explorar por Vibe</span>
          </button>
          <button type="button" class="filler-btn inline-icon-btn" data-filler-go="new">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            <span>Pegar nuevo link</span>
          </button>
        </div>
      `;
      filler.querySelector('[data-filler-go="vibes"]').addEventListener("click", () => {
        const el = $("vibe-explorer-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      filler.querySelector('[data-filler-go="new"]').addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => urlInput.focus(), 220);
      });
      favoritesList.appendChild(filler);
    }
  }

  if (clearFavoritesBtn) {
    clearFavoritesBtn.addEventListener("click", () => {
      favoriteItems = [];
      saveFavorites();
      syncCurrentFavoriteButtons();
      renderFavorites(false);
      renderHistory(false);
    });
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem("omnidl-history");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          sessionHistory = parsed.slice(0, 12).map((it) => ({ ...it, liveInSession: false }));
        }
      }
    } catch {}
    renderHistory(false);
  }

  function saveHistory() {
    try {
      const compact = sessionHistory.slice(0, 12).map(({ liveInSession, ...rest }) => rest);
      localStorage.setItem("omnidl-history", JSON.stringify(compact));
    } catch {}
  }

  function addHistoryItem(item) {
    sessionHistory.unshift({ ...item, liveInSession: true });
    sessionHistory = sessionHistory.slice(0, 12);
    saveHistory();
    renderHistory(false);
  }

  function renderHistory(forceShow = false) {
    const count = sessionHistory.length;
    syncSettingsDataCounters();
    if (historyBadgeCount) {
      historyBadgeCount.textContent = count;
      historyBadgeCount.classList.toggle("hidden", count === 0);
    }

    if (count === 0) {
      if (!forceShow) {
        historySection.classList.add("hidden");
        return;
      }
      historySection.classList.remove("hidden");
      historyList.innerHTML = `<div class="empty-strip-card">Todavía no has descargado nada en este navegador. Tus MP3, MP4 y ZIP aparecerán aquí con portada.</div>`;
      return;
    }

    historySection.classList.remove("hidden");
    historyList.innerHTML = "";
    for (const item of sessionHistory) {
      const card = document.createElement("div");
      card.className = "poster-card";
      const isFav = isFavoritedUrl(item.sourceUrl);
      const modeIcon = String(item.mode || "").includes("MP3") ? "♫" : "▶";
      const dlTitle = item.liveInSession
        ? (supportsSavePicker ? "Guardar archivo como..." : "Descargar archivo")
        : "Volver a cargar enlace";

      card.innerHTML = `
        <div class="poster-thumb-wrap">
          <img src="${escapeAttr(item.thumb || PLACEHOLDER_THUMB)}" alt="" loading="lazy" referrerpolicy="no-referrer" />
          ${item.durationText ? `<span class="poster-dur mono">${escapeHtml(item.durationText)}</span>` : ""}
        </div>
        <div class="poster-body">
          <div class="poster-text">
            <div class="poster-title" title="${escapeAttr(item.title)}">${escapeHtml(item.title)}</div>
            <div class="poster-meta">${modeIcon} ${escapeHtml(item.mode)} · ${escapeHtml(item.quality)}</div>
          </div>
          <div class="poster-actions">
            <button type="button" class="poster-icon-btn ${isFav ? "is-fav" : ""} hist-fav-btn" title="${isFav ? "En favoritos" : "Guardar en favoritos"}" aria-label="Favorito">${HEART_SVG}</button>
            <button type="button" class="poster-icon-btn primary-dl-icon hist-dl-btn" title="${escapeAttr(dlTitle)}" aria-label="${escapeAttr(dlTitle)}">${DL_SVG}</button>
          </div>
        </div>
      `;

      const runAction = () => {
        if (item.liveInSession && item.fileUrl) {
          saveFileWithPrompt(item.fileUrl, item.filename || item.title, item.saveKind || "mp4");
        } else if (item.sourceUrl) {
          urlInput.value = item.sourceUrl;
          syncInputState();
          analyzeUrl(item.sourceUrl);
        }
      };

      card.querySelector(".poster-thumb-wrap").addEventListener("click", () => {
        if (item.sourceUrl) {
          urlInput.value = item.sourceUrl;
          syncInputState();
          analyzeUrl(item.sourceUrl);
        } else {
          runAction();
        }
      });
      card.querySelector(".hist-dl-btn").addEventListener("click", runAction);
      card.querySelector(".hist-fav-btn").addEventListener("click", () => {
        toggleFavorite({
          title: item.title,
          platform: item.platform,
          thumb: item.thumb,
          durationText: item.durationText || "",
          metaText: `${item.platform} · ${item.mode}`,
          sourceUrl: item.sourceUrl,
        });
      });
      historyList.appendChild(card);
    }

    // Smart Bento Filler when 1–3 items exist so the 4-col row never leaves an empty void on the right!
    if (count > 0 && count < 4) {
      const remaining = 4 - count;
      const filler = document.createElement("div");
      filler.className = `poster-filler-card span-${remaining}`;
      filler.innerHTML = `
        <div class="filler-top">
          <span class="filler-kicker mono">MODO RÁPIDO · HASTA ${maxConcurrentJobs} A LA VEZ</span>
          <span class="filler-eq-mini" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div>
          <h4 class="filler-title">¿Qué bajamos ahora?</h4>
          <p class="filler-sub">Baja playlists enteras de YouTube o Spotify en ZIP, recorta fragmentos exactos o dale tu propio estilo con Modo Camaleón.</p>
        </div>
        <div class="filler-actions">
          <button type="button" class="filler-btn primary-filler inline-icon-btn" data-filler-go="playlist">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            <span>Cargar playlist ×3</span>
          </button>
          <button type="button" class="filler-btn inline-icon-btn" data-filler-go="bg">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>
            <span>Fondo &amp; Camaleón</span>
          </button>
        </div>
      `;
      filler.querySelector('[data-filler-go="playlist"]').addEventListener("click", () => handleNavigation("playlists"));
      filler.querySelector('[data-filler-go="bg"]').addEventListener("click", () => openBgModal());
      historyList.appendChild(filler);
    }
  }

  clearHistoryBtn.addEventListener("click", () => {
    sessionHistory = [];
    saveHistory();
    renderHistory(false);
  });

  // =========================================================
  // Theme Switcher
  // =========================================================
  function applyTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", normalized === "light" ? "#faf6ef" : "#0d0c16");
    }
    if (themeToggle) {
      const nextLabel = normalized === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro";
      themeToggle.title = nextLabel;
      themeToggle.setAttribute("aria-label", nextLabel);
    }
    try { localStorage.setItem("omnidl-theme", normalized); } catch {}
    syncSettingsPreferencePills();
    if (chameleonEnabled && chameleonPalette && heroBgPrefs.mode === "custom") {
      applyChameleonPalette(chameleonPalette);
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = cur === "light" ? "dark" : "light";
      sfx.toggle(next === "dark");
      applyTheme(next);
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // Init
  initGlobalSfxDelegation();
  initShellInteractions();
  initEmojiPopInteractions();
  initSavePickerPreference();
  initDownloadTray();
  initSettingsModal();
  initHeroBackgroundStudio();
  initPWA();
  if (supportsSavePicker) {
    manualDownloadLink.textContent = "Guardar como...";
    plManualDownloadLink.textContent = "Guardar como...";
  }
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  loadFavorites();
  loadHistory();
  initBubblesAndMoodControls();
  checkHealth();
})();
